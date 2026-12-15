"""
SaloneSupply - ML Supplier Reliability Scoring
=================================================
Author : Keita Edward Sandie (MCA, Amity University Online)

What this script does
---------------------
1. Loads the public Olist marketplace dataset (real orders, sellers, reviews).
2. Builds a label for every order:  ON_TIME = 1 if delivered by the promised date, else 0 (late).
3. Builds supplier-history features using ONLY orders placed before each order
   (no "peeking into the future"), Bayesian smoothing for new suppliers, plus
   order details known at checkout (promised days, freight share, value, items).
4. Trains and compares 3 supervised ML models + a simple "past on-time %" baseline:
      - Logistic Regression
      - Random Forest
      - Histogram Gradient Boosting
5. Saves metrics, charts and the best model, then scores the SaloneSupply
   demo suppliers and writes web/js/ml-scores.js for the web app.

Run:  python train_reliability_model.py
"""
import json, os, re, time
import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import joblib
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, HistGradientBoostingClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.inspection import permutation_importance
from sklearn.metrics import (accuracy_score, precision_score, recall_score, f1_score,
                             roc_auc_score, roc_curve, average_precision_score,
                             confusion_matrix, brier_score_loss)

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")
OUT = os.path.join(HERE, "outputs")
os.makedirs(OUT, exist_ok=True)
RNG = 42
SMOOTH_M = 5            # Bayesian smoothing strength (pseudo-orders)
SPLIT_DATE = "2018-04-01"  # train on orders before this date, test on orders after
FEATURES = ["log_prior_orders", "prior_on_time_rate", "recent_late_share", "prior_avg_review",
            "prior_avg_lead_days", "same_region", "promised_days", "freight_share", "log_order_value", "n_items"]
TARGET = "on_time"
NICE = {"log_prior_orders": "Order history (log count)", "prior_on_time_rate": "On-time delivery rate",
        "prior_avg_review": "Average review score", "prior_avg_lead_days": "Average lead time (days)",
        "same_region": "Same region as buyer", "recent_late_share": "Late share, last 10 orders",
        "promised_days": "Promised delivery window (days)", "freight_share": "Freight share of order cost",
        "log_order_value": "Order value (log)", "n_items": "Items in order"}

# ------------------------------------------------------------------ 1. LOAD
t0 = time.time()
def csv(name):
    """Data files are stored gzip-compressed (.csv.gz) to fit GitHub's upload limit; plain .csv also works."""
    plain = f"{DATA}/{name}.csv"
    return plain if os.path.exists(plain) else plain + ".gz"

orders = pd.read_csv(csv("olist_orders_dataset"), parse_dates=[
    "order_purchase_timestamp", "order_delivered_customer_date", "order_estimated_delivery_date"])
items = pd.read_csv(csv("olist_order_items_dataset"))
reviews = pd.read_csv(csv("olist_order_reviews_dataset"))
sellers = pd.read_csv(csv("olist_sellers_dataset"))
customers = pd.read_csv(csv("olist_customers_dataset"))
raw_counts = {"orders": len(orders), "order_items": len(items), "reviews": len(reviews), "sellers": len(sellers)}

# ------------------------------------------------------------------ 2. CLEAN + LABEL
orders = orders[orders.order_status == "delivered"].dropna(subset=["order_delivered_customer_date"])
# keep orders served by exactly ONE seller so the outcome belongs to one supplier
seller_per_order = items.groupby("order_id").seller_id.nunique()
single = seller_per_order[seller_per_order == 1].index
first_item = items.groupby("order_id").agg(seller_id=("seller_id", "first"), n_items=("order_item_id", "count"),
                                           price=("price", "sum"), freight=("freight_value", "sum")).reset_index()
rev = reviews.sort_values("review_answer_timestamp").drop_duplicates("order_id", keep="last")[["order_id", "review_score"]]

df = (orders[orders.order_id.isin(single)]
      .merge(first_item, on="order_id")
      .merge(rev, on="order_id")
      .merge(sellers[["seller_id", "seller_state"]], on="seller_id")
      .merge(customers[["customer_id", "customer_state"]], on="customer_id"))
df["lead_days"] = (df.order_delivered_customer_date - df.order_purchase_timestamp).dt.total_seconds() / 86400
df = df[(df.lead_days >= 0) & (df.lead_days <= 120)]
df["on_time"] = (df.order_delivered_customer_date <= df.order_estimated_delivery_date).astype(int)
df["good_review"] = (df.review_score >= 4).astype(int)
df["success"] = (df.on_time & df.good_review).astype(int)
df["same_region"] = (df.seller_state == df.customer_state).astype(int)
df["promised_days"] = (df.order_estimated_delivery_date - df.order_purchase_timestamp).dt.total_seconds() / 86400
df["freight_share"] = df.freight / (df.price + df.freight)
df["log_order_value"] = np.log1p(df.price)
df = df.sort_values("order_purchase_timestamp").reset_index(drop=True)

# ------------------------------------------------------------------ 3. HISTORY FEATURES (no leakage)
# Outcomes of an order only become known after delivery; using every PREVIOUS order
# of the seller (cumulative sum shifted by one) is a simple, leakage-safe approximation.
g = df.groupby("seller_id")
df["prior_n"] = g.cumcount()
for col, src in [("cum_on_time", "on_time"), ("cum_review", "review_score"), ("cum_lead", "lead_days")]:
    df[col] = g[src].cumsum() - df[src]

train_mask = df.order_purchase_timestamp < SPLIT_DATE
glob = {  # global averages from TRAINING data only, used as the smoothing prior
    "on_time": df.loc[train_mask, "on_time"].mean(),
    "review": df.loc[train_mask, "review_score"].mean(),
    "lead": df.loc[train_mask, "lead_days"].mean()}
n, m = df.prior_n, SMOOTH_M
df["prior_on_time_rate"] = (df.cum_on_time + m * glob["on_time"]) / (n + m)
df["prior_avg_review"] = (df.cum_review + m * glob["review"]) / (n + m)
df["prior_avg_lead_days"] = (df.cum_lead + m * glob["lead"]) / (n + m)
df["log_prior_orders"] = np.log1p(df.prior_n)
df["late"] = 1 - df.on_time
df["recent_late_share"] = g["late"].transform(lambda x: x.shift().rolling(10, min_periods=1).mean()).fillna(1 - glob["on_time"])

train, test = df[train_mask], df[~train_mask]
Xtr, ytr, Xte, yte = train[FEATURES], train[TARGET], test[FEATURES], test[TARGET]

# ------------------------------------------------------------------ 4. EDA CHART
fig, ax = plt.subplots(1, 2, figsize=(10, 3.6))
counts = df[TARGET].value_counts().sort_index()
ax[0].bar(["Late", "On time"], counts.values, color=["#c0504d", "#4f81bd"])
for i, v in enumerate(counts.values):
    ax[0].text(i, v, f"{v:,}\n({v/len(df):.0%})", ha="center", va="bottom", fontsize=9)
ax[0].set_title("Target classes (all usable orders)"); ax[0].set_ylim(0, counts.max() * 1.25)
bins = pd.cut(df.prior_on_time_rate, [0, .8, .85, .9, .95, 1.0])
rate = df.groupby(bins, observed=True)[TARGET].mean()
ax[1].bar([str(b) for b in rate.index], rate.values, color="#4f81bd")
ax[1].set_title("On-time rate by supplier's past on-time rate"); ax[1].set_ylim(0.6, 1)
ax[1].tick_params(axis="x", labelsize=8)
plt.tight_layout(); plt.savefig(f"{OUT}/fig1_eda.png", dpi=150); plt.close()

# ------------------------------------------------------------------ 5. MODELS
models = {
    "Logistic Regression": make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced", max_iter=1000)),
    "Random Forest": RandomForestClassifier(n_estimators=300, min_samples_leaf=50, class_weight="balanced",
                                            n_jobs=-1, random_state=RNG),
    "Gradient Boosting": HistGradientBoostingClassifier(max_iter=300, learning_rate=0.05, max_leaf_nodes=31,
                                                        class_weight="balanced", random_state=RNG),
}

def evaluate(name, proba, pred):
    return {"Model": name, "Accuracy": accuracy_score(yte, pred),
            "Precision (late)": precision_score(yte, pred, pos_label=0, zero_division=0),
            "Recall (late)": recall_score(yte, pred, pos_label=0), "F1 (late)": f1_score(yte, pred, pos_label=0),
            "ROC-AUC": roc_auc_score(yte, proba), "PR-AUC (late)": average_precision_score(1 - yte, 1 - proba)}

results, probas, fitted = [], {}, {}
# Baseline = what a buyer does by hand: trust the supplier's past on-time percentage
BASE = "Baseline (past on-time %)"
base_score = Xte.prior_on_time_rate
base_pred = (base_score >= ytr.mean()).astype(int)
results.append(evaluate(BASE, base_score, base_pred)); probas[BASE] = base_score
for name, mdl in models.items():
    s = time.time(); mdl.fit(Xtr, ytr)
    p = mdl.predict_proba(Xte)[:, 1]
    results.append(evaluate(name, p, (p >= 0.5).astype(int)) | {"Train time (s)": round(time.time() - s, 2)})
    probas[name], fitted[name] = p, mdl

res = pd.DataFrame(results).round(3)
res.to_csv(f"{OUT}/model_comparison.csv", index=False)
best_name = res[res.Model != BASE].sort_values("ROC-AUC", ascending=False).iloc[0].Model
best = fitted[best_name]
joblib.dump(best, f"{OUT}/best_model.joblib")

# ------------------------------------------------------------------ 6. RESULT CHARTS
plt.figure(figsize=(5.6, 4.6))
for name, p in probas.items():
    fpr, tpr, _ = roc_curve(yte, p)
    plt.plot(fpr, tpr, label=f"{name} (AUC={roc_auc_score(yte, p):.3f})", lw=2 if name == best_name else 1.2,
             ls="--" if name.startswith("Baseline") else "-")
plt.plot([0, 1], [0, 1], color="grey", lw=.8, ls=":")
plt.xlabel("False positive rate"); plt.ylabel("True positive rate"); plt.title("ROC curves on the test set")
plt.legend(fontsize=8, loc="lower right"); plt.tight_layout(); plt.savefig(f"{OUT}/fig2_roc.png", dpi=150); plt.close()

metrics = ["Accuracy", "Recall (late)", "F1 (late)", "ROC-AUC"]
x = np.arange(len(metrics)); w = 0.2
plt.figure(figsize=(8, 3.8))
for i, r in res.iterrows():
    plt.bar(x + (i - 1.5) * w, r[metrics].values.astype(float), w, label=r.Model)
plt.xticks(x, metrics); plt.ylim(0, 1); plt.ylabel("Score"); plt.title("Model comparison (test set)")
plt.legend(fontsize=8, ncol=2); plt.tight_layout(); plt.savefig(f"{OUT}/fig3_comparison.png", dpi=150); plt.close()

pi = permutation_importance(best, Xte, yte, scoring="roc_auc", n_repeats=5, random_state=RNG, n_jobs=-1)
imp = pd.Series(pi.importances_mean, index=[NICE[f] for f in FEATURES]).sort_values()
plt.figure(figsize=(6.4, 3.4)); imp.plot.barh(color="#4f81bd")
plt.xlabel("Drop in ROC-AUC when feature is shuffled"); plt.title(f"Feature importance ({best_name})")
plt.tight_layout(); plt.savefig(f"{OUT}/fig4_importance.png", dpi=150); plt.close()

cm = confusion_matrix(yte, (probas[best_name] >= 0.5).astype(int))
plt.figure(figsize=(4, 3.6)); plt.imshow(cm, cmap="Blues")
for (i, j), v in np.ndenumerate(cm):
    plt.text(j, i, f"{v:,}", ha="center", va="center", color="white" if v > cm.max() / 2 else "black")
plt.xticks([0, 1], ["Pred. late", "Pred. on time"]); plt.yticks([0, 1], ["Actual late", "Actual on time"])
plt.title(f"Confusion matrix ({best_name})"); plt.tight_layout(); plt.savefig(f"{OUT}/fig5_confusion.png", dpi=150); plt.close()

# ------------------------------------------------------------------ 7. SCORE SALONESUPPLY SUPPLIERS
src = open(os.path.join(HERE, "..", "web", "js", "data.js"), encoding="utf-8").read()
sup_block = src[src.index("suppliers: ["):src.index("],", src.index("suppliers: ["))]
offers_block = src[src.index("products: ["):] if "products: [" in src else ""
rows = []
for line in sup_block.splitlines():
    if 'id: "s' not in line: continue
    get = lambda k: re.search(rf'{k}:\s*"?([^",}}]+)"?', line).group(1)
    sid = get("id")
    leads = [float(v) for v in re.findall(rf'supplierId:\s*"{sid}"[^}}]*?lead:\s*(\d+(?:\.\d+)?)', offers_block)]
    rows.append({"id": sid, "name": get("name"), "region": get("region"), "rating": float(get("rating")),
                 "reviews": int(get("reviews")), "onTime": float(get("onTime")),
                 "lead": float(np.mean(leads)) if leads else glob["lead"]})
sup = pd.DataFrame(rows)
typical = train[FEATURES].median()  # "typical order" values for order-level inputs
ml_scores = {}
for buyer in ["Freetown", "Bo", "Kenema", "Makeni", "Port Loko", "Kono"]:
    n_ = sup.reviews
    X = pd.DataFrame({
        "log_prior_orders": np.log1p(n_),
        "prior_on_time_rate": (sup.onTime / 100 * n_ + m * glob["on_time"]) / (n_ + m),
        "recent_late_share": 1 - sup.onTime / 100,
        "prior_avg_review": (sup.rating * n_ + m * glob["review"]) / (n_ + m),
        # demo lead times are in a different unit range from the training data, so a typical value is used
        "prior_avg_lead_days": typical["prior_avg_lead_days"],
        "same_region": (sup.region == buyer).astype(int),
        "promised_days": typical["promised_days"], "freight_share": typical["freight_share"],
        "log_order_value": typical["log_order_value"], "n_items": typical["n_items"]})[FEATURES]
    ml_scores[buyer] = dict(zip(sup.id, np.round(best.predict_proba(X)[:, 1] * 100, 1)))
with open(os.path.join(HERE, "..", "web", "js", "ml-scores.js"), "w", encoding="utf-8") as f:
    f.write("/* AUTO-GENERATED by ml/train_reliability_model.py - do not edit by hand.\n"
            f"   Model: {best_name}  |  Test ROC-AUC: {res.set_index('Model').loc[best_name,'ROC-AUC']}\n"
            "   Value = predicted probability (%) that a typical order from this supplier arrives\n"
            "   ON TIME (by the promised date), for a buyer located in the given region. */\n"
            f"window.WM = window.WM || {{}};\nWM.ML = {json.dumps({'model': best_name, 'auc': float(res.set_index('Model').loc[best_name,'ROC-AUC']), 'scores': ml_scores}, indent=1)};\n")

summary = {"raw_counts": raw_counts, "usable_orders": len(df), "train_orders": len(train), "test_orders": len(test),
           "sellers_used": int(df.seller_id.nunique()), "on_time_rate": round(df.on_time.mean(), 3),
           "train_on_time_rate": round(ytr.mean(), 3), "test_on_time_rate": round(yte.mean(), 3),
           "good_review_rate": round(df.good_review.mean(), 3), "split_date": SPLIT_DATE,
           "global_prior": {k: round(v, 3) for k, v in glob.items()}, "best_model": best_name,
           "feature_importance": imp.round(4).to_dict(), "confusion_matrix": cm.tolist(),
           "brier_best": round(brier_score_loss(yte, probas[best_name]), 4),
           "supplier_scores_freetown": ml_scores["Freetown"], "runtime_s": round(time.time() - t0, 1)}
json.dump(summary, open(f"{OUT}/summary.json", "w"), indent=1, default=str)
print(res.to_string(index=False)); print(json.dumps(summary, indent=1, default=str))
