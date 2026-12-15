/* =====================================================================
   SaloneSupply – CUSTOMER (SME BUYER) PAGES
   Home · Marketplace · Supplier profile · Product · RFQ · Compare (DSS)
   Cart · Checkout · Payment · Orders · Messages · Reports · Profile
   ===================================================================== */
(function (WM) {
  const I = WM.icon, D = WM.DATA, esc = WM.esc, money = WM.money;
  const S = () => WM.S();
  const C = () => D.demoUsers.customer;
  const visible = () => S().products.filter(p => !p.hidden);
  const typeName = (type) => (S().products.find(p => p.type === type) || {}).name || type;
  const offersOf = (type) => visible().filter(p => p.type === type);
  const delivFee = (supRegion, region) => supRegion === region ? 500 : Math.round(WM.dist(supRegion, region) * 8 / 100) * 100;

  /* ======================== HOME ======================== */
  WM.route('/c/home', 'customer', () => {
    const st = S(), banners = st.banners.filter(b => b.active);
    const openRfq = st.rfqs.filter(r => r.mine && (r.status === 'Open' || r.status === 'Quoted')).length;
    const quotes = st.rfqs.filter(r => r.mine && r.status !== 'Accepted').reduce((n, r) => n + r.quotes.filter(q => q.status === 'Submitted').length, 0);
    const active = st.orders.filter(o => o.mine && !['Delivered', 'Cancelled'].includes(o.status)).length;
    const feat = st.suppliers.filter(s => s.verified).sort((a, b) => b.rating - a.rating).slice(0, 4);
    const near = st.suppliers.filter(s => s.region === st.buyerRegion);
    const popular = ['p1', 'p8', 'p31', 'p12', 'p27', 'p40', 'p19', 'p34'].map(WM.prod).filter(p => p && !p.hidden);
    const cats = D.categories.concat(st.extraCategories);
    return { nav: 'home', title: 'Home', html: `
      ${st.guest ? `<div class="info-box mb16">${I('info')}<span>You are browsing as a guest. <a href="#/register?role=customer"><b>Create a free buyer account</b></a> to request quotations and place orders.</span></div>` : `<div class="row between wrap mb16"><div><h1 style="margin:0">Good day, ${C().name.split(' ')[0]} 👋</h1><p class="muted" style="margin:0">${C().business} · delivering to <b>${st.buyerRegion}</b></p></div>
        <div class="row"><a class="btn btn-outline-p" href="#/c/rfq/new">${I('file', 'sm')}New quotation request</a><a class="btn btn-primary" href="#/c/browse">${I('search', 'sm')}Find suppliers</a></div></div>`}
      <div id="banners">${banners.map((b, i) => `<div class="banner ${i ? 'hide' : ''}" data-b="${i}" style="background:linear-gradient(120deg,${b.from},${b.to})"><div><span class="pill" style="background:rgba(255,255,255,.18);color:#fff">Featured</span><h2 class="mt8">${esc(b.title)}</h2><p>${esc(b.text)}</p><a class="btn btn-white" href="${b.link}">${esc(b.cta)} ${I('right', 'sm')}</a></div><div class="art">${WM.img(b.img, '', 'style="border-radius:14px"')}</div></div>`).join('')}
        ${banners.length > 1 ? `<div class="banner-dots">${banners.map((b, i) => `<button data-dot="${i}" class="${i ? '' : 'on'}"></button>`).join('')}</div>` : ''}</div>
      ${st.guest ? '' : `<div class="grid g4 mt24">
        ${[['file', openRfq, 'Open quotation requests', '#/c/rfqs', ''], ['msg', quotes, 'Quotes waiting for you', '#/c/rfqs', 'o'], ['truck', active, 'Active orders', '#/c/orders', 'b'], ['heart', st.favourites.length, 'Saved suppliers', '#/c/saved', 'g']].map(k => `<a class="card kpi ${k[4]}" href="${k[3]}" style="text-decoration:none"><div class="ic">${I(k[0])}</div><div><div class="v">${k[1]}</div><div class="l">${k[2]}</div></div></a>`).join('')}</div>`}
      <section class="section"><div class="section-title"><h2>Browse categories</h2><a href="#/c/browse">All products ${I('right', 'sm')}</a></div>
        <div class="grid g4" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">${cats.map(c => `<a class="cat-tile" href="#/c/browse?cat=${c.id}"><div class="ico">${I(c.icon, 'lg')}</div><b>${c.name}</b><span class="xs muted">${visible().filter(p => p.category === c.id).length} offers</span></a>`).join('')}</div></section>
      <section class="section"><div class="section-title"><div><h2>Featured verified suppliers</h2><p class="muted" style="margin:0">Top-rated across all regions</p></div><a href="#/c/browse?view=suppliers">All suppliers ${I('right', 'sm')}</a></div>
        <div class="grid g4">${feat.map(WM.supplierCard).join('')}</div></section>
      <section class="section"><div class="section-title"><div><h2>Popular wholesale products</h2><p class="muted" style="margin:0">Tip: tick “Compare” on 2–4 offers of the same product, then score them.</p></div><a href="#/c/browse">See more ${I('right', 'sm')}</a></div>
        <div class="grid g4">${popular.map(p => WM.productCard(p)).join('')}</div></section>
      <section class="section"><div class="section-title"><h2>Source from other regions</h2></div>
        <div class="grid g3">${D.regions.map(r => { const n = st.suppliers.filter(s => s.region === r).length; return `<a class="region-card" href="#/c/browse?view=suppliers&region=${encodeURIComponent(r)}" style="text-decoration:none">${I('pin', 'bg')}<span class="small" style="opacity:.85">${n} supplier${n === 1 ? '' : 's'} · ${r === st.buyerRegion ? 'your region' : WM.dist(st.buyerRegion, r) + ' km away'}</span><h3>${r}</h3></a>`; }).join('')}</div></section>
      ${near.length ? `<section class="section"><div class="section-title"><h2>Suppliers in ${st.buyerRegion}</h2></div><div class="grid g4">${near.slice(0, 4).map(WM.supplierCard).join('')}</div></section>` : ''}`,
      after: () => {
        const slides = document.querySelectorAll('[data-b]'), dots = document.querySelectorAll('[data-dot]');
        if (slides.length < 2) return;
        let k = 0; const show = (i) => { k = i; slides.forEach((s, j) => s.classList.toggle('hide', j !== i)); dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
        dots.forEach(d => d.onclick = () => show(+d.dataset.dot));
        const iv = setInterval(() => { if (!document.body.contains(slides[0])) return clearInterval(iv); show((k + 1) % slides.length); }, 5000);
      } };
  });

  /* ======================== MARKETPLACE / SEARCH ======================== */
  WM.route('/c/browse', 'customer', (p, q) => {
    const st = S(), view = q.view === 'suppliers' ? 'suppliers' : 'products';
    const text = (q.q || '').toLowerCase().trim();
    const words = text.split(/\s+/).filter(Boolean);
    const minR = +q.rating || 0, ver = q.verified === '1', inStock = q.stock === '1';
    const match = (str) => !words.length || words.every(w => str.toLowerCase().includes(w));
    let prods = visible().filter(pr => {
      const s = WM.sup(pr.supplierId);
      return match(pr.name + ' ' + pr.type + ' ' + WM.cat(pr.category).name + ' ' + s.name)
        && (!q.cat || pr.category === q.cat) && (!q.region || s.region === q.region) && (!q.type || s.type === q.type)
        && s.rating >= minR && (!ver || s.verified) && (!inStock || pr.stock > 0);
    });
    const sort = q.sort || 'relevance';
    if (sort === 'price') prods.sort((a, b) => a.price - b.price);
    if (sort === 'rating') prods.sort((a, b) => WM.sup(b.supplierId).rating - WM.sup(a.supplierId).rating);
    if (sort === 'distance') prods.sort((a, b) => WM.dist(st.buyerRegion, WM.sup(a.supplierId).region) - WM.dist(st.buyerRegion, WM.sup(b.supplierId).region));
    const supIds = new Set(prods.map(x => x.supplierId));
    let sups = st.suppliers.filter(s => (supIds.has(s.id) || (words.length && match(s.name + ' ' + s.about))) && (!q.region || s.region === q.region) && (!q.type || s.type === q.type) && s.rating >= minR && (!ver || s.verified));
    if (!words.length && !q.cat) sups = st.suppliers.filter(s => (!q.region || s.region === q.region) && (!q.type || s.type === q.type) && s.rating >= minR && (!ver || s.verified));
    if (sort === 'rating') sups.sort((a, b) => b.rating - a.rating);
    if (sort === 'distance') sups.sort((a, b) => WM.dist(st.buyerRegion, a.region) - WM.dist(st.buyerRegion, b.region));
    const link = (k, v) => { const o = Object.assign({}, q); if (v === '' || v == null || o[k] === v) delete o[k]; else o[k] = v; return '#/c/browse?' + Object.keys(o).map(x => x + '=' + encodeURIComponent(o[x])).join('&'); };
    const chip = (k, v, label) => `<a class="chip ${q[k] === v ? 'on' : ''}" href="${link(k, v)}">${label}</a>`;
    const cats = D.categories.concat(st.extraCategories);
    const activeF = ['q', 'cat', 'region', 'type', 'rating', 'verified', 'stock'].filter(k => q[k]);
    return { nav: view === 'suppliers' ? 'suppliers' : 'browse', title: 'Marketplace', html: `
      <div class="crumbs"><a href="#/c/home">Home</a> › <span>${view === 'suppliers' ? 'Suppliers' : 'Marketplace'}</span>${q.q ? ` › <span>“${esc(q.q)}”</span>` : ''}</div>
      <div class="grid g-side">
        <aside class="card card-pad filters">
          <h4>Category</h4><div class="chips">${cats.map(c => chip('cat', c.id, c.name)).join('')}</div>
          <h4>Region</h4><div class="chips">${D.regions.map(r => chip('region', r, r)).join('')}</div>
          <h4>Business type</h4><div class="chips">${D.businessTypes.map(t => chip('type', t, t)).join('')}</div>
          <h4>Minimum rating</h4><div class="chips">${['4.5', '4', '3.5'].map(r => chip('rating', r, r + '★ & up')).join('')}</div>
          <h4>Other</h4><div class="chips">${chip('verified', '1', I('shield', 'sm') + ' Verified only')}${chip('stock', '1', 'In stock')}</div>
          ${activeF.length ? `<a class="btn btn-ghost btn-sm mt16" href="#/c/browse${view === 'suppliers' ? '?view=suppliers' : ''}">${I('x', 'sm')}Clear all filters</a>` : ''}
        </aside>
        <div>
          <div class="toolbar">
            <div class="tabs" style="margin:0;width:auto"><button class="${view === 'products' ? 'on' : ''}" data-act="go" data-href="${link('view', '')}">${I('box', 'sm')} Products (${prods.length})</button><button class="${view === 'suppliers' ? 'on' : ''}" data-act="go" data-href="${link('view', 'suppliers')}">${I('store', 'sm')} Suppliers (${sups.length})</button></div>
            <div class="row"><span class="small muted">Sort by</span><select class="input" style="width:auto" id="sortSel">${[['relevance', 'Relevance'], ['price', 'Lowest price'], ['distance', 'Nearest to ' + st.buyerRegion], ['rating', 'Highest rating']].map(o => `<option value="${o[0]}" ${sort === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></div>
          </div>
          ${activeF.length ? `<div class="chips mb16">${activeF.map(k => `<a class="chip on" href="${link(k, '')}">${k === 'cat' ? WM.cat(q[k]).name : k === 'verified' ? 'Verified' : k === 'stock' ? 'In stock' : k === 'rating' ? q[k] + '★+' : esc(q[k])} ✕</a>`).join('')}</div>` : ''}
          ${view === 'products'
            ? (prods.length ? `<div class="grid g-auto">${prods.map(x => WM.productCard(x)).join('')}</div>` : WM.empty('search', 'No products found', 'Try another word or remove some filters. You can also send a quotation request – suppliers may still have it.', `<a class="btn btn-primary" href="#/c/rfq/new">Send a quotation request</a>`))
            : (sups.length ? `<div class="grid g-auto" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${sups.map(WM.supplierCard).join('')}</div>` : WM.empty('store', 'No suppliers found', 'Try another region or remove filters.'))}
        </div>
      </div>`,
      after: () => { document.getElementById('sortSel').onchange = (e) => WM.go(link('sort', e.target.value === 'relevance' ? '' : e.target.value)); } };
  });

  /* ======================== SUPPLIER PROFILE ======================== */
  WM.route('/c/supplier/:id', 'customer', (p) => {
    const st = S(), s = WM.sup(p.id); if (!s) return { html: WM.empty('store', 'Supplier not found') };
    const prods = visible().filter(x => x.supplierId === s.id);
    const revs = st.reviews.filter(r => r.supplierId === s.id);
    const fav = st.favourites.includes(s.id);
    const d = WM.dist(st.buyerRegion, s.region);
    return { nav: 'suppliers', title: s.name, html: `
      <div class="crumbs"><a href="#/c/home">Home</a> › <a href="#/c/browse?view=suppliers">Suppliers</a> › <span>${esc(s.name)}</span></div>
      <div class="card"><div class="cover"></div>
        <div class="profile-head">${WM.sLogo(s, 'lg')}
          <div class="grow" style="padding-top:50px"><div class="row wrap"><h1 style="margin:0">${esc(s.name)}</h1>${WM.verified(s)}</div>
            <div class="row wrap small muted mt8"><span>${I('pin', 'sm')} ${esc(s.address)}</span><span>${I('store', 'sm')} ${s.type}</span><span>${I('clock', 'sm')} Trading since ${s.since}</span><span>${WM.stars(s.rating)} <b style="color:var(--ink)">${s.rating}</b> (${s.reviews} reviews)</span>${WM.mlBadge(s.id, st.buyerRegion)}</div></div>
          <div class="row wrap">
            <button class="btn btn-outline" data-act="fav" data-sid="${s.id}">${I('heart', 'sm')}${fav ? 'Saved' : 'Save'}</button>
            <button class="btn btn-outline" data-act="msgSupplier" data-sid="${s.id}">${I('msg', 'sm')}Message</button>
            <button class="btn btn-outline" data-act="showQr" data-sid="${s.id}">${I('qr', 'sm')}QR</button>
            <a class="btn btn-primary" href="#/c/rfq/new?sid=${s.id}">${I('file', 'sm')}Request quote</a>
          </div></div>
        <div style="padding:0 26px 22px" class="statbox"><div><b>${prods.length}</b><span>Products listed</span></div><div><b>${s.onTime}%</b><span>On-time delivery</span></div><div><b>~${s.responseHrs} hrs</b><span>Avg. reply time</span></div><div><b>${s.region === st.buyerRegion ? 'Same town' : d + ' km'}</b><span>From ${st.buyerRegion}</span></div><div><b>${s.region}</b><span>Region</span></div></div>
      </div>
      <div class="grid g-main-side mt24">
        <div><div class="section-title"><h2>Product catalogue</h2><span class="muted small">${prods.length} items · prices per unit</span></div>
          ${prods.length ? `<div class="grid g-auto">${prods.map(x => WM.productCard(x)).join('')}</div>` : WM.empty('box', 'No products listed yet', 'This supplier has just joined. Send a quotation request to ask for prices.')}</div>
        <div class="col gap16">
          <div class="card card-pad"><h3>About</h3><p class="small">${esc(s.about)}</p>
            <dl class="kv"><dt>Business type</dt><dd>${s.type}</dd><dt>Phone</dt><dd>${s.phone}</dd><dt>Delivers to</dt><dd>${D.regions.filter(r => WM.dist(s.region, r) < 260).join(', ')}</dd><dt>Payment</dt><dd>Orange Money, Afrimoney, Card, Bank</dd></dl></div>
          <div class="card card-pad"><div class="row between"><h3 style="margin:0">Reviews</h3><span>${WM.stars(s.rating)} <b>${s.rating}</b></span></div>
            ${revs.length ? revs.map(r => `<div class="mt16"><div class="row between"><b class="small">${esc(r.by)}</b>${WM.stars(r.stars)}</div><p class="small" style="margin:4px 0">${esc(r.text)}</p><span class="xs muted">${WM.date(r.date)}</span></div>`).join('') : '<p class="small muted mt8">No written reviews yet.</p>'}</div>
        </div></div>` };
  });
  WM.acts.showQr = (el) => { const s = WM.sup(el.dataset.sid); WM.modal('Supplier verification QR', `<div class="center">${WM.qr(s.id + s.name)}<h3 class="mt16">${esc(s.name)}</h3>${WM.verified(s)}<p class="small muted mt8">In the SaloneSupply mobile app (future phase), buyers scan this code at the supplier's shop to confirm the business is verified.</p></div>`); };

  /* ======================== PRODUCT DETAIL ======================== */
  WM.route('/c/product/:id', 'customer', (p) => {
    const st = S(), pr = WM.prod(p.id); if (!pr) return { html: WM.empty('box', 'Product not found') };
    const s = WM.sup(pr.supplierId), d = WM.dist(st.buyerRegion, s.region);
    const others = offersOf(pr.type).filter(x => x.id !== pr.id);
    const cmpOn = st.compare.includes(pr.id);
    return { nav: 'browse', title: pr.name, html: `
      <div class="crumbs"><a href="#/c/home">Home</a> › <a href="#/c/browse?cat=${pr.category}">${WM.cat(pr.category).name}</a> › <span>${esc(pr.name)}</span></div>
      <div class="grid g2" style="gap:30px;align-items:start">
        <div class="pd-img">${WM.img(pr.img, pr.name, 'style="width:100%"')}</div>
        <div>
          <span class="pill">${WM.cat(pr.category).name}</span>
          <h1 class="mt8">${esc(pr.name)}</h1>
          <div class="row wrap small"><a href="#/c/supplier/${s.id}"><b>${esc(s.name)}</b></a>${WM.verified(s)}<span class="muted">${I('pin', 'sm')} ${s.region}</span><span>${WM.stars(s.rating)} ${s.rating}</span></div>
          <div class="price mt16" style="font-size:32px">${money(pr.price)} <small>per ${pr.unit}</small></div>
          <div class="grid g3 mt16" style="gap:10px">
            <div class="card card-pad" style="padding:12px"><div class="xs muted">Minimum order</div><b>${pr.moq} ${pr.unit}s</b></div>
            <div class="card card-pad" style="padding:12px"><div class="xs muted">Availability</div>${WM.stockTag(pr)}</div>
            <div class="card card-pad" style="padding:12px"><div class="xs muted">Dispatch time</div><b>${pr.lead} day${pr.lead > 1 ? 's' : ''}</b></div></div>
          <div class="info-box mt16">${I('truck')}<span>Delivery to <b>${st.buyerRegion}</b>: about <b>${s.region === st.buyerRegion ? 'same town' : d + ' km'}</b> · est. delivery fee <b>${money(delivFee(s.region, st.buyerRegion))}</b> · arrives in ${pr.lead + (d > 150 ? 1 : 0)}–${pr.lead + (d > 150 ? 2 : 1)} days</span></div>
          <div class="row wrap mt24"><span class="bold">Quantity</span>
            <div class="qty"><button data-q="-">−</button><input id="qty" type="number" value="${pr.moq}" min="${pr.moq}" max="${pr.stock}"><button data-q="+">+</button></div>
            <span class="small muted">${pr.unit}s · total <b id="lineTotal" style="color:var(--ink)">${money(pr.price * pr.moq)}</b></span></div>
          <div class="row wrap mt16">
            <button class="btn btn-primary btn-lg" data-act="addCart" data-pid="${pr.id}" data-useqty="1">${I('cart')}Add to cart</button>
            <button class="btn btn-purple btn-lg" id="buyNow">Buy now</button>
            <a class="btn btn-outline-p btn-lg" href="#/c/rfq/new?pid=${pr.id}">${I('file')}Request quote</a>
            <button class="btn btn-outline btn-lg" data-act="cmp" data-pid="${pr.id}">${I(cmpOn ? 'check' : 'scale')}${cmpOn ? 'In comparison' : 'Compare'}</button>
          </div>
          <p class="small muted mt16">${I('info', 'sm')} Buying a large quantity? A <b>quotation request</b> lets several suppliers offer you a better bulk price.</p>
        </div>
      </div>
      <div class="grid g-main-side mt32">
        <div class="card"><div class="card-head"><h3>${others.length + 1} suppliers sell this product</h3>${others.length ? `<button class="btn btn-primary btn-sm" data-act="cmpAll" data-type="${pr.type}">${I('scale', 'sm')}Compare all with Smart Score</button>` : ''}</div>
          <div class="table-wrap"><table class="tbl"><thead><tr><th>Supplier</th><th>Region</th><th>Price</th><th>MOQ</th><th>Stock</th><th>Rating</th><th></th></tr></thead><tbody>
          ${[pr].concat(others).map(o => { const os = WM.sup(o.supplierId); return `<tr><td><a href="#/c/supplier/${os.id}"><b>${esc(os.name)}</b></a> ${os.verified ? WM.verified(os, false) : ''}${o.id === pr.id ? ' <span class="pill orange">Viewing</span>' : ''}</td><td>${os.region}<div class="xs muted">${WM.dist(st.buyerRegion, os.region)} km</div></td><td><b>${money(o.price)}</b></td><td>${o.moq}</td><td>${WM.num(o.stock)}</td><td>★ ${os.rating}</td><td class="right nowrap">${o.id === pr.id ? '' : `<a class="btn btn-ghost btn-sm" href="#/c/product/${o.id}">View</a>`}<button class="btn btn-outline btn-sm" data-act="cmp" data-pid="${o.id}">${st.compare.includes(o.id) ? '✓ Added' : '+ Compare'}</button></td></tr>`; }).join('')}
          </tbody></table></div></div>
        <div class="card card-pad"><h3>Product details</h3>
          <p class="small">${esc(pr.desc || `${pr.name} supplied in bulk by ${s.name} from their ${s.region} warehouse. Sold per ${pr.unit}. Suitable for retail shops, restaurants and resellers.`)}</p>
          <dl class="kv"><dt>Category</dt><dd>${WM.cat(pr.category).name}</dd><dt>Unit</dt><dd>${pr.unit}</dd><dt>Ships from</dt><dd>${s.region}</dd><dt>Payment</dt><dd>Mobile money, card, bank</dd><dt>Product ID</dt><dd>${pr.id.toUpperCase()}</dd></dl></div>
      </div>`,
      after: () => {
        const qi = document.getElementById('qty'), lt = document.getElementById('lineTotal');
        const upd = () => { let v = Math.max(pr.moq, Math.min(pr.stock, +qi.value || pr.moq)); qi.value = v; lt.textContent = money(v * pr.price); };
        document.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { qi.value = (+qi.value || 0) + (b.dataset.q === '+' ? 1 : -1); upd(); });
        qi.onchange = upd;
        document.getElementById('buyNow').onclick = () => { const st2 = S(); st2.cart = st2.cart.filter(c => c.pid !== pr.id); st2.cart.push({ pid: pr.id, qty: +qi.value }); WM.save(); WM.go('#/c/cart'); };
      } };
  });
  WM.acts.cmpAll = (el) => { S().compare = offersOf(el.dataset.type).slice(0, 4).map(x => x.id); WM.save(); WM.go('#/c/compare?type=' + el.dataset.type); };

  /* ======================== SMART SCORE (DSS) WIDGET ======================== */
  const PRESETS = { Balanced: { price: 30, distance: 15, stock: 15, moq: 10, rating: 10, reliability: 20 }, 'Lowest price': { price: 60, distance: 10, stock: 10, moq: 10, rating: 5, reliability: 5 }, 'Nearest supplier': { price: 20, distance: 50, stock: 10, moq: 10, rating: 5, reliability: 5 }, 'Most reliable': { price: 10, distance: 5, stock: 20, moq: 5, rating: 20, reliability: 40 } };
  function dssWidget(key, options, cfg) {
    const st = S(); st.weights = st.weights || WM.defaultWeights();
    const w = st.weights, dw = WM.defaultWeights();
    WM.CRITERIA.forEach(c => { if (w[c.key] == null) w[c.key] = dw[c.key]; });
    const html = `<div class="dss-grid">
      <div class="card card-pad" style="position:sticky;top:130px">
        <h3>${I('sliders')} What matters most to you?</h3>
        <p class="small muted">Move the sliders. The ranking updates instantly.</p>
        <div class="chips mb16">${Object.keys(PRESETS).map(k => `<button class="chip" data-preset="${k}">${k}</button>`).join('')}</div>
        ${WM.CRITERIA.map(c => `<div class="weight"><div class="row"><span class="bold small"><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${c.color};margin-right:6px"></i>${c.name}</span><b class="v" data-wv="${c.key}"></b></div>
          <input type="range" min="0" max="100" step="5" value="${w[c.key]}" data-w="${c.key}"><div class="xs muted">${c.hint}</div></div>`).join('')}
        <div class="weight-total"><span>Total importance</span><span>100%</span></div>
        ${cfg.extra || ''}
      </div>
      <div><div id="rank-${key}"></div>${cfg.matrix ? `<div class="card mt16"><div class="card-head"><h3>Side-by-side comparison</h3><span class="small muted">Green = best in that row</span></div><div class="table-wrap" id="mx-${key}"></div></div>` : ''}
        <details class="card card-pad mt16"><summary class="bold" style="cursor:pointer">${I('info', 'sm')} How is the Smart Score calculated?</summary>
          <p class="small mt16">For every criterion each supplier gets a value between 0 and 1:</p>
          <div class="formula">Lower-is-better (price, distance, MOQ):  score = lowest value ÷ supplier value<br>Higher-is-better (stock, rating, AI reliability): score = supplier value ÷ highest value<br><br>Smart Score = Σ ( criterion score × your weight ) ÷ Σ weights × 100%</div>
          <p class="small mt8"><b>AI on-time reliability</b> comes from a ${WM.ML ? WM.ML.model : 'machine-learning'} model trained on ~95,000 real marketplace orders (test ROC-AUC ${WM.ML ? WM.ML.auc : '–'}). It estimates the chance that a typical order from the supplier reaches your region by the promised date.</p>
          <p class="small mt8 muted">The system does not decide for you – it organises the information so you can make a faster, more objective choice. (Chapter 3, FR-013 & FR-014)</p></details>
      </div></div>`;
    function draw() {
      const tot = WM.CRITERIA.reduce((s, c) => s + (+w[c.key] || 0), 0) || 1;
      WM.CRITERIA.forEach(c => { const el = document.querySelector(`[data-wv="${c.key}"]`); if (el) el.textContent = Math.round(w[c.key] / tot * 100) + '%'; });
      const res = WM.dss(options, w);
      const box = document.getElementById('rank-' + key);
      if (box) box.innerHTML = `<div class="row between mb8"><h3 style="margin:0">${I('award')} Ranking</h3><div class="legend">${WM.CRITERIA.map(c => `<span><i style="background:${c.color}"></i>${c.short}</span>`).join('')}</div></div>` +
        res.list.map(o => `<div class="rank-card ${o.rank === 1 ? 'first' : ''}">
          <div class="rank-no">${o.rank}</div>
          ${o.img ? `<div style="width:64px;flex:none">${WM.img(o.img, '', 'style="border-radius:8px"')}</div>` : ''}
          <div class="grow"><div class="row wrap gap8"><b>${esc(o.label)}</b>${o.verified ? WM.verified({ verified: true }, false) : ''}${o.rank === 1 ? '<span class="pill orange">Best match</span>' : ''}</div>
            <div class="xs muted">${esc(o.sub)}</div>
            <div class="breakdown" style="width:100%">${WM.CRITERIA.map(c => `<i style="width:${(o.parts[c.key] * 100).toFixed(1)}%;background:${c.color}" data-tip="${c.name}: +${(o.parts[c.key] * 100).toFixed(1)} pts"></i>`).join('')}</div></div>
          <div class="score-ring" style="--v:${o.score}"><span>${Math.round(o.score)}%</span></div>
          <div class="col gap4">${cfg.actions ? cfg.actions(o) : ''}</div></div>`).join('');
      const mx = document.getElementById('mx-' + key);
      if (mx && cfg.matrix) mx.innerHTML = cfg.matrix(res);
    }
    function bind() {
      document.querySelectorAll('[data-w]').forEach(r => r.oninput = () => { w[r.dataset.w] = +r.value; WM.save(); draw(); });
      document.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => { Object.assign(w, PRESETS[b.dataset.preset]); document.querySelectorAll('[data-w]').forEach(r => r.value = w[r.dataset.w]); document.querySelectorAll('[data-preset]').forEach(x => x.classList.toggle('on', x === b)); WM.save(); draw(); });
      draw();
    }
    return { html, bind, draw };
  }
  function matrixTable(res, rows) {
    const list = res.list;
    return `<table class="cmp-table"><thead><tr><th></th>${list.map(o => `<th><div class="cmp-col-head">${o.img ? WM.img(o.img, '') : ''}<b class="small">${esc(o.label)}</b><span class="pill ${o.rank === 1 ? 'orange' : ''}">#${o.rank} · ${Math.round(o.score)}%</span></div></th>`).join('')}</tr></thead><tbody>
      ${rows.map(r => { const vals = list.map(r.get); const best = r.best ? (r.best === 'min' ? Math.min(...vals) : Math.max(...vals)) : null; return `<tr><td>${r.name}</td>${list.map((o, i) => `<td>${best !== null && vals[i] === best && list.length > 1 ? `<span class="best">${r.fmt(vals[i], o)}</span>` : r.fmt(vals[i], o)}</td>`).join('')}</tr>`; }).join('')}
    </tbody></table>`;
  }

  /* ======================== COMPARE PAGE ======================== */
  WM.route('/c/compare', 'customer', (p, q) => {
    const st = S();
    const offers = st.compare.map(WM.prod).filter(Boolean);
    if (!offers.length) return { nav: 'compare', title: 'Compare suppliers', html: `<h1>Compare suppliers</h1>${WM.empty('scale', 'Nothing to compare yet', 'Tick “Compare” on 2–4 offers of the same product (e.g. 50kg rice from different suppliers), then come back here to rank them with the Smart Score.', `<div class="row" style="justify-content:center"><a class="btn btn-primary" data-act="cmpAll" data-type="rice-50">Try it: compare rice suppliers</a><a class="btn btn-outline" href="#/c/browse">Browse products</a></div>`)}` };
    const groups = {}; offers.forEach(o => (groups[o.type] = groups[o.type] || []).push(o));
    const types = Object.keys(groups).sort((a, b) => groups[b].length - groups[a].length);
    const type = groups[q.type] ? q.type : types[0];
    const group = groups[type];
    const more = offersOf(type).filter(o => !st.compare.includes(o.id));
    const qty = +q.qty || Math.max(...group.map(g => g.moq));
    const options = group.map(o => { const s = WM.sup(o.supplierId); return { id: o.id, label: s.name, sub: `${s.region} · ${s.type} · ${WM.dist(st.buyerRegion, s.region)} km from ${st.buyerRegion}`, img: o.img, price: o.price, distance: WM.dist(st.buyerRegion, s.region), stock: o.stock, moq: o.moq, rating: s.rating, lead: o.lead, verified: s.verified, supplierId: s.id }; });
    const W = dssWidget('cmp', options, {
      extra: `<hr><div class="field"><label class="lbl">Deliver to</label><select class="input" data-region>${D.regions.map(r => `<option ${r === st.buyerRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
        <div class="field" style="margin:0"><label class="lbl">Quantity you need</label><div class="input-group"><input class="input" id="cmpQty" type="number" value="${qty}"><span class="addon">${group[0].unit}s</span></div></div>`,
      actions: (o) => `<button class="btn btn-primary btn-sm" data-act="cmpBuy" data-pid="${o.id}">${I('cart', 'sm')}Order</button><a class="btn btn-outline btn-sm" href="#/c/rfq/new?pid=${o.id}">Quote</a>`,
      matrix: (res) => matrixTable(res, [
        { name: 'Unit price', get: o => o.price, best: 'min', fmt: v => money(v) },
        { name: `Cost for ${qty} ${group[0].unit}s`, get: o => o.price * Math.max(qty, o.moq) + delivFee(WM.sup(o.supplierId).region, st.buyerRegion), best: 'min', fmt: (v, o) => money(v) + (qty < o.moq ? `<div class="xs" style="color:var(--amber)">MOQ ${o.moq} applies</div>` : '<div class="xs muted">incl. delivery</div>') },
        { name: 'Distance', get: o => o.distance, best: 'min', fmt: v => v + ' km' },
        { name: 'Stock available', get: o => o.stock, best: 'max', fmt: v => WM.num(v) },
        { name: 'Minimum order (MOQ)', get: o => o.moq, best: 'min', fmt: v => v },
        { name: 'Supplier rating', get: o => o.rating, best: 'max', fmt: v => '★ ' + v },
        { name: 'AI on-time reliability', get: o => o.reliability, best: 'max', fmt: v => Math.round(v) + '%' },
        { name: 'Dispatch time', get: o => o.lead, best: 'min', fmt: v => v + ' day' + (v > 1 ? 's' : '') },
        { name: 'Verified', get: o => o.verified ? 1 : 0, fmt: v => v ? `<span class="verified">${I('shield')}Yes</span>` : '<span class="muted">No</span>' },
        { name: '', get: () => 0, fmt: (v, o) => `<button class="btn btn-ghost btn-sm" data-act="cmp" data-pid="${o.id}">${I('trash', 'sm')}Remove</button>` }
      ])
    });
    return { nav: 'compare', title: 'Compare & Smart Score', html: `
      <div class="row between wrap mb16"><div><h1 style="margin:0">Compare suppliers</h1><p class="muted" style="margin:0">Procurement decision support – weighted Smart Score for <b>${esc(typeName(type))}</b></p></div>
        <button class="btn btn-ghost" data-act="cmpClear">${I('trash', 'sm')}Clear comparison</button></div>
      ${types.length > 1 ? `<div class="warn-box mb16">${I('alert')}<span>You selected different products. Showing one product at a time:&nbsp; ${types.map(t => `<a class="chip ${t === type ? 'on' : ''}" href="#/c/compare?type=${t}">${esc(typeName(t))} (${groups[t].length})</a>`).join(' ')}</span></div>` : ''}
      ${group.length < 2 ? `<div class="info-box mb16">${I('info')}<span>Add at least one more supplier for this product to see a ranking.</span></div>` : ''}
      ${more.length ? `<div class="card card-pad mb16"><div class="row wrap"><b class="small">Other suppliers of this product:</b>${more.map(o => `<button class="chip" data-act="cmp" data-pid="${o.id}">+ ${esc(WM.sup(o.supplierId).name)} (${money(o.price)})</button>`).join('')}</div></div>` : ''}
      ${W.html}`,
      after: () => { W.bind(); const qi = document.getElementById('cmpQty'); qi.onchange = () => WM.go('#/c/compare?type=' + type + '&qty=' + Math.max(1, +qi.value)); } };
  });
  WM.acts.cmpClear = () => { S().compare = []; WM.save(); WM.render(); };
  WM.acts.cmpBuy = (el) => {
    const pr = WM.prod(el.dataset.pid), qi = document.getElementById('cmpQty');
    const qty = Math.max(pr.moq, qi ? +qi.value : pr.moq);
    const st = S(); st.cart = st.cart.filter(c => c.pid !== pr.id); st.cart.push({ pid: pr.id, qty }); WM.save();
    WM.toast(`${qty} ${pr.unit}s from ${WM.sup(pr.supplierId).name} added to cart`); WM.go('#/c/cart');
  };

  /* ======================== RFQ: NEW ======================== */
  WM.route('/c/rfq/new', 'customer', (p, q) => {
    const st = S();
    const types = [...new Set(visible().map(x => x.type))];
    let type = q.type;
    if (!type && q.pid) type = WM.prod(q.pid).type;
    if (!type && q.sid) { const f = visible().find(x => x.supplierId === q.sid); type = f ? f.type : types[0]; }
    type = type || 'rice-50';
    const offers = offersOf(type);
    const pre = q.sid ? [q.sid] : offers.map(o => o.supplierId);
    const moq = Math.max(...offers.map(o => o.moq), 1);
    return { nav: 'rfqs', title: 'New quotation request', html: `
      <div class="crumbs"><a href="#/c/home">Home</a> › <a href="#/c/rfqs">Quotation requests</a> › <span>New</span></div>
      <h1>Request for Quotation (RFQ)</h1><p class="muted">Send one request to several suppliers. They reply with their best price, MOQ and delivery terms.</p>
      <form id="rfqForm" class="grid g-main-side mt16">
        <div class="card card-pad">
          <h3>1. What do you need?</h3>
          <div class="grid g2" style="gap:14px">
            <div class="field"><label class="lbl">Product</label><select class="input" id="rType">${types.map(t => `<option value="${t}" ${t === type ? 'selected' : ''}>${esc(typeName(t))}</option>`).join('')}</select></div>
            <div class="field"><label class="lbl">Quantity</label><div class="input-group"><input class="input" id="rQty" type="number" value="${q.qty || Math.max(moq, 50)}" min="1"><span class="addon">${offers[0] ? offers[0].unit + 's' : 'units'}</span></div></div>
            <div class="field"><label class="lbl">Deliver to</label><select class="input" id="rTo">${D.regions.map(r => `<option ${r === st.buyerRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
            <div class="field"><label class="lbl">Needed by</label><input class="input" id="rBy" type="date" value="${new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)}"></div>
          </div>
          <div class="field"><label class="lbl">Notes for suppliers (optional)</label><textarea class="input" id="rNotes" placeholder="e.g. Brand preference, packaging, delivery address, payment terms…"></textarea></div>
          <label class="upload" style="display:block"><input type="file" class="hide" id="rFile">${I('upload')} <b>Attach specification or photo</b> <span class="small muted" id="rFileName">(optional)</span></label>
          <h3 class="mt24">2. Choose suppliers to ask <span class="small muted" style="font-weight:400">(${offers.length} sell this product)</span></h3>
          ${offers.map(o => { const s = WM.sup(o.supplierId); return `<label class="option ${pre.includes(s.id) ? 'on' : ''}"><input type="checkbox" name="sup" value="${s.id}" ${pre.includes(s.id) ? 'checked' : ''}>${WM.sLogo(s)}<div class="grow"><b>${esc(s.name)}</b> ${s.verified ? WM.verified(s, false) : ''}<div class="small muted">${s.region} · ${WM.dist(st.buyerRegion, s.region)} km · ★ ${s.rating} · listed at ${money(o.price)}/${o.unit} · MOQ ${o.moq}</div></div></label>`; }).join('') || '<p class="muted">No supplier lists this product yet – your request will be shared with suppliers in the category.</p>'}
        </div>
        <div class="card card-pad" style="position:sticky;top:130px">
          <h3>Summary</h3>
          <dl class="kv"><dt>Product</dt><dd id="sumP">${esc(typeName(type))}</dd><dt>Suppliers</dt><dd id="sumS">${pre.length}</dd><dt>Listed prices</dt><dd>${offers.length ? money(Math.min(...offers.map(o => o.price))) + ' – ' + money(Math.max(...offers.map(o => o.price))) : '–'}</dd></dl>
          <div class="info-box mt16">${I('info')}<span>Suppliers usually reply within a few hours. You'll get a notification for every quote, then you can rank them with the Smart Score.</span></div>
          <button class="btn btn-primary btn-block btn-lg mt16">${I('send')}Send RFQ</button>
          <a class="btn btn-ghost btn-block mt8" href="#/c/rfqs">Cancel</a>
        </div>
      </form>`,
      after: () => {
        document.getElementById('rType').onchange = (e) => WM.go('#/c/rfq/new?type=' + e.target.value);
        document.getElementById('rFile').onchange = (e) => { const f = e.target.files[0]; if (f) document.getElementById('rFileName').textContent = '✓ ' + f.name; };
        document.querySelectorAll('input[name=sup]').forEach(c => c.onchange = () => { c.closest('.option').classList.toggle('on', c.checked); document.getElementById('sumS').textContent = document.querySelectorAll('input[name=sup]:checked').length; });
        document.getElementById('rfqForm').onsubmit = (e) => {
          e.preventDefault();
          const sel = [...document.querySelectorAll('input[name=sup]:checked')].map(c => c.value);
          if (!sel.length) return WM.toast('Please choose at least one supplier', 'warn');
          WM.requireLogin(() => {
            const st2 = S();
            const rfq = { id: WM.nextId('RFQ'), mine: true, buyer: C().business + ', ' + C().region, title: typeName(type), type, qty: +document.getElementById('rQty').value || moq, unit: offers[0] ? offers[0].unit : 'unit', deliverTo: document.getElementById('rTo').value, neededBy: new Date(document.getElementById('rBy').value || Date.now()).toISOString(), notes: document.getElementById('rNotes').value, createdAt: new Date().toISOString(), status: 'Open', quotes: sel.map(id => ({ supplierId: id, status: 'Pending' })) };
            st2.rfqs.unshift(rfq);
            if (sel.includes(D.demoUsers.vendor.supplierId)) WM.notify('vendor', `New ${rfq.id} from ${C().business} (${rfq.qty} ${rfq.unit}s)`, 'file', '#/v/rfq/' + rfq.id);
            WM.audit(C().name, 'Created RFQ', rfq.id + ' – ' + rfq.title);
            WM.save();
            simulateReplies(rfq.id);
            WM.toast(`RFQ sent to ${sel.length} supplier${sel.length > 1 ? 's' : ''}. Replies will arrive shortly.`);
            WM.go('#/c/rfq/' + rfq.id);
          });
        };
      } };
  });
  /* Demo: other suppliers "reply" automatically after a few seconds.
     (Kambia Agro is left for you to answer from the Vendor view.) */
  function simulateReplies(rfqId) {
    const rfq = S().rfqs.find(r => r.id === rfqId);
    const notes = ['Price valid for 7 days.', 'Free loading at our warehouse.', 'We can deliver in two trips if needed.', 'Discount possible for repeat orders.', ''];
    rfq.quotes.filter(q => q.status === 'Pending' && q.supplierId !== D.demoUsers.vendor.supplierId).forEach((q, i) => {
      setTimeout(() => {
        const st = S(), r = st.rfqs.find(x => x.id === rfqId); if (!r) return;
        const qq = r.quotes.find(x => x.supplierId === q.supplierId); if (!qq || qq.status !== 'Pending') return;
        const s = WM.sup(q.supplierId), off = st.products.find(x => x.type === r.type && x.supplierId === s.id) || { price: 500, moq: 10, lead: 3 };
        Object.assign(qq, { unitPrice: Math.round(off.price * (0.94 + Math.random() * 0.05) / 5) * 5, moq: off.moq, lead: off.lead, deliveryFee: delivFee(s.region, r.deliverTo), note: notes[i % notes.length], status: 'Submitted', at: new Date().toISOString() });
        r.status = 'Quoted';
        WM.notify('customer', `New quotation from ${s.name} for ${r.id}`, 'file', '#/c/rfq/' + r.id);
        WM.save();
        WM.toast(`${I('file', 'sm')} New quote from <b>${esc(s.name)}</b> for ${r.id}`, 'info');
        if (location.hash === '#/c/rfq/' + rfqId) { const y = window.scrollY; WM.render(); window.scrollTo(0, y); }
      }, 3500 + i * 2500 + Math.random() * 1500);
    });
  }

  /* ======================== RFQ: LIST ======================== */
  WM.route('/c/rfqs', 'customer', (p, q) => {
    const st = S(), tab = q.tab || 'all';
    let list = st.rfqs.filter(r => r.mine);
    if (tab === 'open') list = list.filter(r => r.status === 'Open' || r.status === 'Quoted');
    if (tab === 'accepted') list = list.filter(r => r.status === 'Accepted');
    return { nav: 'rfqs', title: 'Quotation requests', html: `
      <div class="row between wrap mb16"><div><h1 style="margin:0">My quotation requests (RFQs)</h1><p class="muted" style="margin:0">Track replies from suppliers and accept the best offer.</p></div><a class="btn btn-primary" href="#/c/rfq/new">${I('plus', 'sm')}New RFQ</a></div>
      <div class="tabs" style="max-width:420px">${[['all', 'All'], ['open', 'Open / Quoted'], ['accepted', 'Accepted']].map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-act="go" data-href="#/c/rfqs?tab=${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="card">${list.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>RFQ</th><th>Product</th><th>Qty</th><th>Deliver to</th><th>Quotes</th><th>Best price</th><th>Status</th><th>Sent</th></tr></thead><tbody>
        ${list.map(r => { const sub = r.quotes.filter(x => x.unitPrice); const best = sub.length ? Math.min(...sub.map(x => x.unitPrice)) : null; return `<tr class="click" data-act="go" data-href="#/c/rfq/${r.id}"><td><b>${r.id}</b></td><td>${esc(r.title)}</td><td>${r.qty} ${r.unit}s</td><td>${r.deliverTo}</td><td><b>${sub.length}</b> / ${r.quotes.length}</td><td>${best ? money(best) : '<span class="muted">waiting…</span>'}</td><td>${WM.status(r.status)}</td><td class="muted small">${WM.rel(r.createdAt)}</td></tr>`; }).join('')}
      </tbody></table></div>` : WM.empty('file', 'No quotation requests here', 'Send an RFQ to get bulk prices from several suppliers at once.', '<a class="btn btn-primary" href="#/c/rfq/new">New RFQ</a>')}</div>` };
  });

  /* ======================== RFQ: DETAIL + COMPARE QUOTES ======================== */
  WM.route('/c/rfq/:id', 'customer', (p) => {
    const st = S(), r = st.rfqs.find(x => x.id === p.id); if (!r) return { html: WM.empty('file', 'RFQ not found') };
    const sub = r.quotes.filter(x => x.status !== 'Pending');
    const pending = r.quotes.filter(x => x.status === 'Pending');
    const opts = r.quotes.filter(x => x.unitPrice && x.status !== 'Declined').map(x => { const s = WM.sup(x.supplierId), off = st.products.find(o => o.type === r.type && o.supplierId === s.id); return { id: x.supplierId, label: s.name, sub: `${s.region} · ${money(x.unitPrice)}/${r.unit} + ${money(x.deliveryFee)} delivery · ${x.lead} day${x.lead > 1 ? 's' : ''}`, price: x.unitPrice + x.deliveryFee / r.qty, distance: WM.dist(r.deliverTo, s.region), stock: off ? off.stock : r.qty, moq: x.moq, rating: s.rating, verified: s.verified, reliability: WM.mlScore(s.id, r.deliverTo) }; });
    const W = opts.length >= 2 && r.status !== 'Accepted' ? dssWidget('rfq', opts, { actions: (o) => `<button class="btn btn-primary btn-sm" data-act="acceptQuote" data-rfq="${r.id}" data-sid="${o.id}">Accept</button>` }) : null;
    return { nav: 'rfqs', title: r.id, html: `
      <div class="crumbs"><a href="#/c/home">Home</a> › <a href="#/c/rfqs">Quotation requests</a> › <span>${r.id}</span></div>
      <div class="row between wrap mb16"><div><div class="row"><h1 style="margin:0">${r.id}</h1>${WM.status(r.status)}</div><p class="muted" style="margin:0">${esc(r.title)} · <b>${r.qty} ${r.unit}s</b> · deliver to ${r.deliverTo} · needed by ${WM.date(r.neededBy)}</p></div>
        ${r.orderId ? `<a class="btn btn-purple" href="#/c/order/${r.orderId}">${I('box', 'sm')}View order ${r.orderId}</a>` : ''}</div>
      ${pending.length && r.status !== 'Accepted' ? `<div class="info-box mb16">${I('clock')}<span>Waiting for <b>${pending.length}</b> supplier${pending.length > 1 ? 's' : ''} to reply: ${pending.map(x => esc(WM.sup(x.supplierId).name)).join(', ')}.${pending.some(x => x.supplierId === D.demoUsers.vendor.supplierId) ? ' <i>(Demo: switch to the Vendor view to answer as Kambia Agro.)</i>' : ''}</span></div>` : ''}
      <div class="card"><div class="card-head"><h3>Quotations received (${sub.length}/${r.quotes.length})</h3>${r.notes ? `<span class="small muted">Your note: “${esc(r.notes)}”</span>` : ''}</div>
        <div class="table-wrap"><table class="tbl"><thead><tr><th>Supplier</th><th>Unit price</th><th>MOQ</th><th>Delivery</th><th>Lead time</th><th>Total for ${r.qty}</th><th>Status</th><th></th></tr></thead><tbody>
        ${r.quotes.map(x => { const s = WM.sup(x.supplierId); return `<tr><td><div class="row">${WM.sLogo(s)}<div><a href="#/c/supplier/${s.id}"><b>${esc(s.name)}</b></a><div class="xs muted">${s.region} · ★ ${s.rating}${x.note ? ' · “' + esc(x.note) + '”' : ''}</div></div></div></td>
          ${x.unitPrice ? `<td><b>${money(x.unitPrice)}</b></td><td>${x.moq}</td><td>${money(x.deliveryFee)}</td><td>${x.lead} day${x.lead > 1 ? 's' : ''}</td><td><b>${money(x.unitPrice * r.qty + x.deliveryFee)}</b></td>` : `<td colspan="5" class="muted"><span class="spinner" style="width:16px;height:16px;border-width:2px;display:inline-block;vertical-align:middle;margin-right:6px"></span>Waiting for reply…</td>`}
          <td>${WM.status(x.status)}</td><td class="right nowrap">${x.status === 'Submitted' && r.status !== 'Accepted' ? `<button class="btn btn-primary btn-sm" data-act="acceptQuote" data-rfq="${r.id}" data-sid="${s.id}">Accept</button>` : ''}<button class="btn btn-ghost btn-sm" data-act="msgSupplier" data-sid="${s.id}">${I('msg', 'sm')}</button></td></tr>`; }).join('')}
        </tbody></table></div></div>
      ${W ? `<h2 class="mt32">${I('scale')} Compare these quotes with the Smart Score</h2><p class="muted">Price here = unit price + delivery fee shared across ${r.qty} ${r.unit}s (landed cost per unit).</p>${W.html}` : (r.status !== 'Accepted' ? `<div class="card card-pad mt16 center muted">${I('scale')} The Smart Score comparison appears when at least 2 quotes have arrived.</div>` : '')}`,
      after: () => { if (W) W.bind(); } };
  });
  WM.acts.acceptQuote = (el) => {
    const st = S(), r = st.rfqs.find(x => x.id === el.dataset.rfq), qt = r.quotes.find(x => x.supplierId === el.dataset.sid), s = WM.sup(qt.supplierId);
    const off = st.products.find(o => o.type === r.type && o.supplierId === s.id) || st.products.find(o => o.type === r.type);
    WM.modal('Accept quotation?', `<p>You are about to accept <b>${esc(s.name)}</b>'s offer and create a purchase order.</p>
      <div class="card card-pad"><div class="summary-line"><span>${r.qty} × ${esc(r.title)} @ ${money(qt.unitPrice)}</span><b>${money(qt.unitPrice * r.qty)}</b></div><div class="summary-line"><span>Delivery to ${r.deliverTo}</span><b>${money(qt.deliveryFee)}</b></div><div class="summary-line total"><span>Order value</span><span>${money(qt.unitPrice * r.qty + qt.deliveryFee)}</span></div></div>
      <p class="small muted mt8">Other suppliers will be told their quote was not selected.</p>`,
      `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doAccept">Accept & continue to checkout</button>`);
    document.getElementById('doAccept').onclick = () => WM.requireLogin(() => {
      st.checkout = { source: 'rfq', rfqId: r.id, groups: [{ supplierId: s.id, items: [{ pid: off.id, name: r.title, img: off.img, qty: r.qty, unitPrice: qt.unitPrice }], deliveryFee: qt.deliveryFee }] };
      WM.save(); WM.closeModal(); WM.go('#/c/checkout');
    });
  };

  /* ======================== CART ======================== */
  function cartGroups() {
    const st = S(), g = {};
    st.cart.forEach(c => { const pr = WM.prod(c.pid); if (!pr) return; (g[pr.supplierId] = g[pr.supplierId] || []).push({ pid: pr.id, name: pr.name, img: pr.img, qty: c.qty, unitPrice: pr.price, unit: pr.unit, moq: pr.moq, stock: pr.stock }); });
    return Object.keys(g).map(sid => ({ supplierId: sid, items: g[sid], deliveryFee: delivFee(WM.sup(sid).region, st.buyerRegion) }));
  }
  const totals = (groups) => { const sub = groups.reduce((s, g) => s + g.items.reduce((a, i) => a + i.qty * i.unitPrice, 0), 0); const del = groups.reduce((s, g) => s + g.deliveryFee, 0); const fee = Math.round(sub * 0.01); return { sub, del, fee, total: sub + del + fee }; };
  WM.route('/c/cart', 'customer', () => {
    const st = S(), groups = cartGroups(), t = totals(groups);
    if (!groups.length) return { nav: 'cart', title: 'Cart', html: `<h1>Your cart</h1>${WM.empty('cart', 'Your cart is empty', 'Add products from any supplier. Items from different suppliers become separate purchase orders.', '<a class="btn btn-primary" href="#/c/browse">Browse marketplace</a>')}` };
    return { nav: 'cart', title: 'Cart', html: `
      <h1>Your cart <span class="muted" style="font-weight:500;font-size:18px">(${st.cart.length} item${st.cart.length > 1 ? 's' : ''} from ${groups.length} supplier${groups.length > 1 ? 's' : ''})</span></h1>
      <div class="grid g-main-side mt16">
        <div class="col gap16">${groups.map(g => { const s = WM.sup(g.supplierId); return `<div class="card card-pad">
          <div class="row between"><div class="row">${WM.sLogo(s)}<div><b>${esc(s.name)}</b> ${s.verified ? WM.verified(s, false) : ''}<div class="xs muted">${s.region} → ${st.buyerRegion} · delivery ${money(g.deliveryFee)}</div></div></div><span class="pill">Separate purchase order</span></div>
          ${g.items.map(i => `<div class="cart-item">${WM.img(i.img, i.name)}<div class="grow"><a href="#/c/product/${i.pid}"><b>${esc(i.name)}</b></a><div class="small muted">${money(i.unitPrice)} / ${i.unit} · MOQ ${i.moq}</div>
            <div class="row mt8"><div class="qty"><button data-cq="${i.pid}" data-d="-1">−</button><input value="${i.qty}" data-cqi="${i.pid}" type="number"><button data-cq="${i.pid}" data-d="1">+</button></div><button class="btn btn-ghost btn-sm" data-act="cartRemove" data-pid="${i.pid}">${I('trash', 'sm')}Remove</button></div></div>
            <div class="right"><b>${money(i.qty * i.unitPrice)}</b></div></div>`).join('')}
        </div>`; }).join('')}</div>
        <div class="card card-pad" style="position:sticky;top:130px"><h3>Order summary</h3>
          <div class="summary-line"><span>Products</span><span>${money(t.sub)}</span></div>
          <div class="summary-line"><span>Delivery (${groups.length} supplier${groups.length > 1 ? 's' : ''})</span><span>${money(t.del)}</span></div>
          <div class="summary-line"><span>Platform service fee (1%)</span><span>${money(t.fee)}</span></div>
          <div class="summary-line total"><span>Total</span><span>${money(t.total)}</span></div>
          <button class="btn btn-primary btn-block btn-lg mt16" id="toCheckout">Proceed to checkout ${I('right')}</button>
          <a class="btn btn-ghost btn-block mt8" href="#/c/browse">Continue shopping</a>
          <p class="xs muted mt8 center">${I('lock', 'sm')} Secure checkout · Payments simulated in this prototype</p></div>
      </div>`,
      after: () => {
        const setQ = (pid, v) => { const pr = WM.prod(pid), c = S().cart.find(x => x.pid === pid); let n = Math.max(pr.moq, Math.min(pr.stock, v)); if (v < pr.moq) WM.toast(`Minimum order is ${pr.moq} ${pr.unit}s`, 'warn'); c.qty = n; WM.save(); WM.render(); };
        document.querySelectorAll('[data-cq]').forEach(b => b.onclick = () => { const c = S().cart.find(x => x.pid === b.dataset.cq); setQ(b.dataset.cq, c.qty + (+b.dataset.d)); });
        document.querySelectorAll('[data-cqi]').forEach(i => i.onchange = () => setQ(i.dataset.cqi, +i.value));
        document.getElementById('toCheckout').onclick = () => WM.requireLogin(() => { S().checkout = { source: 'cart', groups: cartGroups() }; WM.save(); WM.go('#/c/checkout'); });
      } };
  });
  WM.acts.cartRemove = (el) => { S().cart = S().cart.filter(c => c.pid !== el.dataset.pid); WM.save(); WM.toast('Item removed', 'info'); WM.render(); };

  /* ======================== CHECKOUT ======================== */
  const PAY = [
    { id: 'Orange Money', bg: '#FF7900', txt: 'OM', sub: 'Pay from your Orange Money wallet' },
    { id: 'Afrimoney', bg: '#E4002B', txt: 'AFRI', sub: 'Pay from your Afrimoney wallet' },
    { id: 'Bank Card', bg: '#1A1F71', txt: 'VISA', sub: 'Visa or Mastercard debit/credit card' },
    { id: 'Bank Transfer', bg: '#3B1670', txt: 'BANK', sub: 'Transfer to SaloneSupply escrow account' }
  ];
  WM.route('/c/checkout', 'customer', () => {
    const st = S(), ck = st.checkout;
    if (!ck || !ck.groups || !ck.groups.length) return { nav: 'cart', html: WM.empty('cart', 'Nothing to check out', '', '<a class="btn btn-primary" href="#/c/cart">Go to cart</a>') };
    ck.method = ck.method || 'Orange Money'; ck.delivery = ck.delivery || 'supplier';
    const t = totals(ck.groups.map(g => Object.assign({}, g, { deliveryFee: ck.delivery === 'pickup' ? 0 : g.deliveryFee })));
    return { nav: 'cart', title: 'Checkout', html: `
      <div class="crumbs"><a href="#/c/cart">Cart</a> › <b>Checkout</b> › <span>Payment</span> › <span>Done</span></div>
      <h1>Checkout</h1>
      <div class="grid g-main-side mt16">
        <div class="col gap16">
          <div class="card card-pad"><h3>1. Delivery details</h3>
            <div class="grid g2" style="gap:14px"><div class="field"><label class="lbl">Business name</label><input class="input" value="${esc(C().business)}"></div><div class="field"><label class="lbl">Contact phone</label><input class="input" value="${C().phone}"></div></div>
            <div class="grid g2" style="gap:14px"><div class="field"><label class="lbl">Delivery address</label><input class="input" id="ckAddr" value="102 Kissy Road, Freetown"></div><div class="field"><label class="lbl">Region</label><select class="input" data-region>${D.regions.map(r => `<option ${r === st.buyerRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></div></div></div>
          <div class="card card-pad"><h3>2. Delivery method</h3>
            ${[['supplier', 'Supplier delivers to my shop', 'Fee set by each supplier based on distance'], ['pickup', 'I will pick up from the supplier', 'Free – collect from supplier warehouse'], ['transporter', 'Third-party transporter (coming soon)', 'Partner logistics will be added in a future phase']].map(o => `<label class="option ${ck.delivery === o[0] ? 'on' : ''}" ${o[0] === 'transporter' ? 'style="opacity:.55"' : ''}><input type="radio" name="dl" value="${o[0]}" ${ck.delivery === o[0] ? 'checked' : ''} ${o[0] === 'transporter' ? 'disabled' : ''}><div><b>${o[1]}</b><div class="small muted">${o[2]}</div></div></label>`).join('')}</div>
          <div class="card card-pad"><h3>3. Payment method</h3>
            <div class="sim-banner mb16">${I('info', 'sm')}Payments are simulated in this prototype. Real payments will be integrated with Monime in a future phase.</div>
            ${PAY.map(m => `<label class="option ${ck.method === m.id ? 'on' : ''}"><input type="radio" name="pm" value="${m.id}" ${ck.method === m.id ? 'checked' : ''}><div class="pay-logo" style="background:${m.bg}">${m.txt}</div><div><b>${m.id}</b><div class="small muted">${m.sub}</div></div></label>`).join('')}
            <p class="xs muted">${I('shield', 'sm')} Your money is held safely (escrow) and released to the supplier after you confirm delivery.</p></div>
        </div>
        <div class="card card-pad" style="position:sticky;top:130px"><h3>Your purchase order${ck.groups.length > 1 ? 's' : ''}</h3>
          ${ck.source === 'rfq' ? `<div class="pill blue mb8">From accepted quote ${ck.rfqId}</div>` : ''}
          ${ck.groups.map(g => `<div class="mb16"><b class="small">${esc(WM.sup(g.supplierId).name)}</b>${g.items.map(i => `<div class="summary-line small"><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.qty * i.unitPrice)}</span></div>`).join('')}</div>`).join('')}
          <hr><div class="summary-line"><span>Products</span><span>${money(t.sub)}</span></div><div class="summary-line"><span>Delivery</span><span>${money(t.del)}</span></div><div class="summary-line"><span>Service fee (1%)</span><span>${money(t.fee)}</span></div>
          <div class="summary-line total"><span>Total to pay</span><span>${money(t.total)}</span></div>
          <button class="btn btn-primary btn-block btn-lg mt16" id="placeOrder">${I('lock', 'sm')}Place order & pay</button>
          <p class="xs muted center mt8">By placing this order you agree to the buyer terms.</p></div>
      </div>`,
      after: () => {
        document.querySelectorAll('input[name=dl]').forEach(r => r.onchange = () => { ck.delivery = r.value; WM.save(); const y = scrollY; WM.render(); scrollTo(0, y); });
        document.querySelectorAll('input[name=pm]').forEach(r => r.onchange = () => { ck.method = r.value; document.querySelectorAll('input[name=pm]').forEach(x => x.closest('.option').classList.toggle('on', x.checked)); WM.save(); });
        document.getElementById('placeOrder').onclick = () => { ck.address = document.getElementById('ckAddr').value; ck.total = t.total; WM.save(); WM.go('#/c/pay'); };
      } };
  });

  /* ======================== PAYMENT (SIMULATED) ======================== */
  WM.route('/c/pay', 'customer', () => {
    const st = S(), ck = st.checkout; if (!ck) return { html: WM.empty('card', 'No payment in progress', '', '<a class="btn btn-primary" href="#/c/cart">Go to cart</a>') };
    const m = PAY.find(x => x.id === ck.method) || PAY[0];
    const mobile = m.id === 'Orange Money' || m.id === 'Afrimoney';
    const form = mobile ? `<div class="field"><label class="lbl">${m.id} number</label><div class="input-group"><span class="addon">+232</span><input class="input" value="${m.id === 'Orange Money' ? '76 123 456' : '30 123 456'}"></div><div class="help">You will receive a prompt on your phone to approve the payment with your PIN.</div></div>`
      : m.id === 'Bank Card' ? `<div class="field"><label class="lbl">Card number</label><input class="input" placeholder="1234 5678 9012 3456"></div><div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Expiry</label><input class="input" placeholder="MM/YY"></div><div class="field"><label class="lbl">CVV</label><input class="input" placeholder="123"></div></div><div class="field"><label class="lbl">Name on card</label><input class="input" value="${C().name}"></div>`
      : `<div class="card card-pad" style="background:var(--p50)"><dl class="kv"><dt>Bank</dt><dd>Rokel Commercial Bank (demo)</dd><dt>Account name</dt><dd>SaloneSupply Escrow</dd><dt>Account no.</dt><dd>0000-DEMO-0000</dd><dt>Reference</dt><dd>WMK-${Date.now().toString().slice(-6)}</dd></dl></div><p class="small muted mt8">Use the reference so we can match your transfer.</p>`;
    return { nav: 'cart', title: 'Payment', html: `
      <div class="crumbs"><a href="#/c/cart">Cart</a> › <a href="#/c/checkout">Checkout</a> › <b>Payment</b> › <span>Done</span></div>
      <div style="max-width:520px;margin:0 auto"><div class="card card-pad" id="payBox">
        <div class="row between"><h2 style="margin:0">Pay ${money(ck.total)}</h2><div class="pay-logo" style="background:${m.bg}">${m.txt}</div></div>
        <p class="muted">Paying with <b>${m.id}</b> · ${ck.groups.length} purchase order${ck.groups.length > 1 ? 's' : ''}</p>
        <div class="sim-banner mb16">${I('info', 'sm')}Simulation – no real money will move.</div>
        ${form}
        <button class="btn btn-primary btn-block btn-lg mt8" id="payNow">${mobile ? 'Send payment request' : m.id === 'Bank Card' ? 'Pay ' + money(ck.total) : 'I have made the transfer'}</button>
        <a class="btn btn-ghost btn-block mt8" href="#/c/checkout">${I('left', 'sm')}Change payment method</a>
      </div></div>`,
      after: () => {
        document.getElementById('payNow').onclick = () => {
          const box = document.getElementById('payBox');
          box.innerHTML = `<div class="center" style="padding:30px 0"><div class="spinner"></div><h3 class="mt16">${mobile ? 'Check your phone…' : 'Processing payment…'}</h3><p class="muted">${mobile ? `Approve the payment of <b>${money(ck.total)}</b> by entering your ${m.id} PIN.` : 'Please wait, contacting the payment provider.'}</p><p class="xs muted">(Simulated – completes automatically)</p></div>`;
          setTimeout(() => { const ids = finalize(); WM.go('#/c/success?ids=' + ids.join(',')); }, mobile ? 2800 : 1800);
        };
      } };
  });
  function finalize() {
    const st = S(), ck = st.checkout, ids = [], vid = D.demoUsers.vendor.supplierId;
    ck.groups.forEach(g => {
      const id = WM.nextId('ORD');
      const sub = g.items.reduce((a, i) => a + i.qty * i.unitPrice, 0), fee = Math.round(sub * 0.01), del = ck.delivery === 'pickup' ? 0 : g.deliveryFee;
      st.orders.unshift({ id, mine: true, buyer: C().business + ', ' + C().region, supplierId: g.supplierId, items: g.items.map(i => ({ pid: i.pid, name: i.name, img: i.img, qty: i.qty, unitPrice: i.unitPrice })), subtotal: sub, deliveryFee: del, serviceFee: fee, total: sub + del + fee,
        status: 'Pending', rfq: ck.rfqId || null, createdAt: new Date().toISOString(), payment: { method: ck.method, status: ck.method === 'Bank Transfer' ? 'Awaiting confirmation' : 'Paid (simulated)' },
        deliverTo: ck.address || '102 Kissy Road, Freetown', delivery: ck.delivery === 'pickup' ? 'Pickup by buyer' : 'Supplier delivery', timeline: [{ s: 'Pending', at: new Date().toISOString() }], reviewed: false });
      ids.push(id);
      g.items.forEach(i => { const pr = WM.prod(i.pid); if (pr) pr.stock = Math.max(0, pr.stock - i.qty); });
      if (g.supplierId === vid) WM.notify('vendor', `New order ${id} from ${C().business} – ${money(sub)}`, 'box', '#/v/order/' + id);
      else setTimeout(() => { const o = S().orders.find(x => x.id === id); if (o && o.status === 'Pending') { o.status = 'Confirmed'; o.timeline.push({ s: 'Confirmed', at: new Date().toISOString() }); WM.notify('customer', `${WM.sup(o.supplierId).name} confirmed order ${id}`, 'check', '#/c/order/' + id); WM.save(); WM.toast(`${esc(WM.sup(o.supplierId).name)} confirmed order ${id}`, 'info'); if (location.hash.indexOf(id) > -1) WM.render(); } }, 7000);
      WM.audit(C().name, 'Placed order', id + ' – ' + WM.sup(g.supplierId).name);
    });
    if (ck.source === 'rfq') {
      const r = st.rfqs.find(x => x.id === ck.rfqId);
      if (r) { r.status = 'Accepted'; r.orderId = ids[0]; r.quotes.forEach(q => { if (q.supplierId === ck.groups[0].supplierId) q.status = 'Accepted'; else if (q.status === 'Submitted' || q.status === 'Pending') q.status = 'Declined'; }); }
    } else st.cart = [];
    WM.notify('customer', `Order${ids.length > 1 ? 's' : ''} ${ids.join(', ')} placed successfully`, 'check', '#/c/orders', true);
    st.checkout = null; WM.save();
    return ids;
  }
  WM.route('/c/success', 'customer', (p, q) => {
    const ids = (q.ids || '').split(',').filter(Boolean), orders = ids.map(id => S().orders.find(o => o.id === id)).filter(Boolean);
    return { nav: 'orders', title: 'Order placed', html: `<div style="max-width:620px;margin:20px auto" class="card card-pad center">
      <div class="success-ic">${I('check')}</div><h1>Payment successful – order placed!</h1>
      <p class="muted">We've sent your purchase order${orders.length > 1 ? 's' : ''} to the supplier${orders.length > 1 ? 's' : ''}. You'll get SMS & app notifications as ${orders.length > 1 ? 'they' : 'it'} move${orders.length > 1 ? '' : 's'}.</p>
      ${orders.map(o => `<div class="row between card card-pad mt8" style="text-align:left"><div><b>${o.id}</b><div class="small muted">${esc(WM.sup(o.supplierId).name)} · ${money(o.total)}</div></div><a class="btn btn-outline-p btn-sm" href="#/c/order/${o.id}">Track order</a></div>`).join('')}
      <div class="row mt24" style="justify-content:center"><a class="btn btn-primary" href="#/c/orders">View all orders</a><a class="btn btn-outline" href="#/c/home">Back to home</a></div></div>` };
  });

  /* ======================== ORDERS ======================== */
  WM.route('/c/orders', 'customer', (p, q) => {
    const tab = q.tab || 'all';
    let list = S().orders.filter(o => o.mine);
    if (tab === 'active') list = list.filter(o => !['Delivered', 'Cancelled'].includes(o.status));
    if (tab === 'delivered') list = list.filter(o => o.status === 'Delivered');
    if (tab === 'cancelled') list = list.filter(o => o.status === 'Cancelled');
    return { nav: 'orders', title: 'My orders', html: `
      <div class="row between wrap mb16"><div><h1 style="margin:0">My orders</h1><p class="muted" style="margin:0">Purchase orders, payments and delivery tracking.</p></div><a class="btn btn-outline" href="#/c/reports">${I('chart', 'sm')}Spending report</a></div>
      <div class="tabs" style="max-width:520px">${[['all', 'All'], ['active', 'Active'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']].map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-act="go" data-href="#/c/orders?tab=${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="col gap16">${list.length ? list.map(o => { const s = WM.sup(o.supplierId); return `<div class="card card-pad"><div class="row between wrap"><div class="row">${WM.sLogo(s)}<div><b>${o.id}</b> · ${esc(s.name)}<div class="small muted">${WM.date(o.createdAt)} · ${o.items.length} item${o.items.length > 1 ? 's' : ''} · ${o.payment.method}${o.rfq ? ' · from ' + o.rfq : ''}</div></div></div>
        <div class="row"><b>${money(o.total)}</b>${WM.status(o.status)}<a class="btn btn-outline-p btn-sm" href="#/c/order/${o.id}">Details</a></div></div>
        <div class="row mt16 wrap">${o.items.map(i => `<div class="row small" style="background:var(--bg);border-radius:10px;padding:6px 10px 6px 6px">${WM.img(i.img, '', 'class="thumb"')}${i.qty} × ${esc(i.name)}</div>`).join('')}</div>
        ${o.status !== 'Cancelled' ? `<div class="mt16">${WM.trackBar(o.status)}</div>` : ''}</div>`; }).join('') : WM.empty('box', 'No orders here', '', '<a class="btn btn-primary" href="#/c/browse">Start shopping</a>')}</div>` };
  });
  WM.route('/c/order/:id', 'customer', (p) => {
    const o = S().orders.find(x => x.id === p.id && x.mine); if (!o) return { html: WM.empty('box', 'Order not found') };
    const s = WM.sup(o.supplierId);
    return { nav: 'orders', title: o.id, html: `
      <div class="crumbs"><a href="#/c/orders">My orders</a> › <span>${o.id}</span></div>
      <div class="row between wrap mb16"><div class="row"><h1 style="margin:0">Order ${o.id}</h1>${WM.status(o.status)}</div>
        <div class="row wrap">
          ${o.status === 'Dispatched' ? `<button class="btn btn-success" data-act="confirmDelivery" data-id="${o.id}">${I('check', 'sm')}Confirm delivery received</button>` : ''}
          ${o.status === 'Delivered' && !o.reviewed ? `<button class="btn btn-primary" data-act="review" data-id="${o.id}">${I('star', 'sm')}Rate supplier</button>` : ''}
          ${o.status === 'Pending' ? `<button class="btn btn-outline" data-act="cancelOrder" data-id="${o.id}">Cancel order</button>` : ''}
          <button class="btn btn-outline" data-act="receipt" data-id="${o.id}">${I('download', 'sm')}Receipt</button>
          <button class="btn btn-outline" data-act="reorder" data-id="${o.id}">${I('refresh', 'sm')}Reorder</button>
          <button class="btn btn-ghost" data-act="dispute" data-id="${o.id}">${I('flag', 'sm')}Report a problem</button>
        </div></div>
      ${o.status !== 'Cancelled' ? `<div class="card card-pad mb16">${WM.trackBar(o.status)}${o.status === 'Dispatched' ? `<div class="info-box mt16">${I('truck')}<span>Your goods are on the way from ${s.region}. Driver: <b>Alusine K.</b> · +232 77 555 010 · Vehicle AFR 223. Please confirm when they arrive – this releases payment to the supplier.</span></div>` : ''}</div>` : `<div class="warn-box mb16">${I('x')}This order was cancelled. Any payment will be refunded within 3 working days (simulated).</div>`}
      <div class="grid g-main-side">
        <div class="card"><div class="card-head"><h3>Items</h3></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Qty</th><th>Unit price</th><th class="right">Amount</th></tr></thead><tbody>
          ${o.items.map(i => `<tr><td><div class="row">${WM.img(i.img, '', 'class="thumb"')}<b>${esc(i.name)}</b></div></td><td>${i.qty}</td><td>${money(i.unitPrice)}</td><td class="right">${money(i.qty * i.unitPrice)}</td></tr>`).join('')}
          <tr><td colspan="3" class="right muted">Delivery</td><td class="right">${money(o.deliveryFee)}</td></tr><tr><td colspan="3" class="right muted">Service fee</td><td class="right">${money(o.serviceFee)}</td></tr><tr><td colspan="3" class="right bold">Total</td><td class="right bold">${money(o.total)}</td></tr>
        </tbody></table></div></div>
        <div class="col gap16">
          <div class="card card-pad"><h3>Supplier</h3><div class="row">${WM.sLogo(s)}<div class="grow"><a href="#/c/supplier/${s.id}"><b>${esc(s.name)}</b></a><div class="small muted">${s.region} · ${s.phone}</div></div></div><button class="btn btn-outline btn-block btn-sm mt16" data-act="msgSupplier" data-sid="${s.id}">${I('msg', 'sm')}Message supplier</button></div>
          <div class="card card-pad"><h3>Delivery & payment</h3><dl class="kv"><dt>Method</dt><dd>${o.delivery}</dd><dt>Address</dt><dd>${esc(o.deliverTo)}</dd><dt>Payment</dt><dd>${o.payment.method}</dd><dt>Status</dt><dd>${o.payment.status}</dd>${o.rfq ? `<dt>From RFQ</dt><dd><a href="#/c/rfq/${o.rfq}">${o.rfq}</a></dd>` : ''}</dl></div>
          <div class="card card-pad"><h3>History</h3><div class="timeline">${o.timeline.slice().reverse().map(e => `<div class="ev"><b>${e.s === 'Pending' ? 'Order placed' : e.s}</b><div class="small muted">${WM.dt(e.at)}</div></div>`).join('')}</div></div>
        </div></div>` };
  });
  WM.acts.confirmDelivery = (el) => { const o = S().orders.find(x => x.id === el.dataset.id); o.status = 'Delivered'; o.timeline.push({ s: 'Delivered', at: new Date().toISOString() }); o.payment.status = 'Released to supplier'; if (o.supplierId === D.demoUsers.vendor.supplierId) WM.notify('vendor', `${C().business} confirmed delivery of ${o.id} – payment released`, 'wallet', '#/v/payouts'); WM.save(); WM.toast('Delivery confirmed – payment released to supplier'); WM.render(); setTimeout(() => WM.acts.review(el), 500); };
  WM.acts.cancelOrder = (el) => { const o = S().orders.find(x => x.id === el.dataset.id); o.status = 'Cancelled'; o.timeline.push({ s: 'Cancelled', at: new Date().toISOString() }); WM.save(); WM.toast('Order cancelled', 'info'); WM.render(); };
  WM.acts.reorder = (el) => { const o = S().orders.find(x => x.id === el.dataset.id); o.items.forEach(i => { if (WM.prod(i.pid)) { const ex = S().cart.find(c => c.pid === i.pid); if (ex) ex.qty += i.qty; else S().cart.push({ pid: i.pid, qty: i.qty }); } }); WM.save(); WM.toast('Items added to cart'); WM.go('#/c/cart'); };
  WM.acts.review = (el) => {
    const o = S().orders.find(x => x.id === el.dataset.id), s = WM.sup(o.supplierId);
    WM.modal('Rate ' + esc(s.name), `<p class="muted">How was your experience with order ${o.id}?</p><div class="center" id="starPick" style="font-size:40px;cursor:pointer;letter-spacing:6px">${[1, 2, 3, 4, 5].map(i => `<span data-s="${i}" style="color:#F5A524">★</span>`).join('')}</div>
      <div class="field mt16"><label class="lbl">Your review (optional)</label><textarea class="input" id="revTxt" placeholder="Quality, packaging, delivery time…"></textarea></div>`, `<button class="btn btn-outline" data-act="closeModal">Later</button><button class="btn btn-primary" id="sendRev">Submit review</button>`);
    let stars = 5; const paint = () => document.querySelectorAll('[data-s]').forEach(x => x.style.color = +x.dataset.s <= stars ? '#F5A524' : '#ddd6e8');
    document.querySelectorAll('[data-s]').forEach(x => x.onclick = () => { stars = +x.dataset.s; paint(); });
    document.getElementById('sendRev').onclick = () => { S().reviews.unshift({ supplierId: s.id, by: C().business + ', ' + C().region, stars, text: document.getElementById('revTxt').value || 'Good service.', date: new Date().toISOString() }); s.rating = Math.round(((s.rating * s.reviews) + stars) / (s.reviews + 1) * 10) / 10; s.reviews++; o.reviewed = true; WM.save(); WM.closeModal(); WM.toast('Thank you! Your review was posted.'); WM.render(); };
  };
  WM.acts.dispute = (el) => {
    const o = S().orders.find(x => x.id === el.dataset.id);
    WM.modal('Report a problem with ' + o.id, `<div class="field"><label class="lbl">What went wrong?</label><select class="input" id="dsType"><option>Items missing or short supply</option><option>Damaged goods</option><option>Late delivery</option><option>Wrong product</option><option>Other</option></select></div><div class="field"><label class="lbl">Describe the problem</label><textarea class="input" id="dsTxt" placeholder="e.g. Received 18 bags instead of 20"></textarea></div><label class="upload" style="display:block">${I('image')} Add photos (optional)<input type="file" class="hide"></label>`,
      `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="sendDs">Submit to SaloneSupply support</button>`);
    document.getElementById('sendDs').onclick = () => { const id = 'D-' + (310 + S().disputes.length); S().disputes.unshift({ id, by: C().business, against: WM.sup(o.supplierId).name, order: o.id, issue: document.getElementById('dsType').value + (document.getElementById('dsTxt').value ? ': ' + document.getElementById('dsTxt').value : ''), opened: new Date().toISOString(), status: 'Open' }); WM.notify('admin', `Dispute ${id} opened by ${C().business}`, 'flag', '#/a/disputes'); WM.save(); WM.closeModal(); WM.toast('Report sent. Our team will contact you within 24 hours.'); };
  };
  WM.acts.receipt = (el) => {
    const o = S().orders.find(x => x.id === el.dataset.id), s = WM.sup(o.supplierId);
    const html = `<html><head><title>Receipt ${o.id}</title><style>body{font-family:Segoe UI,Arial;padding:40px;color:#1E1630}table{width:100%;border-collapse:collapse;margin:20px 0}td,th{padding:8px;border-bottom:1px solid #ddd;text-align:left}.r{text-align:right}h1{color:#3B1670}</style></head><body>
      <img src="${location.href.split('#')[0].replace(/index\.html$/, '')}images/brand/logo.svg" style="height:46px"><h1>Receipt / Purchase Order</h1>
      <p><b>${o.id}</b> · ${WM.date(o.createdAt)}<br>Buyer: ${esc(o.buyer)}<br>Supplier: ${esc(s.name)}, ${esc(s.address)}<br>Payment: ${o.payment.method} – ${o.payment.status}</p>
      <table><tr><th>Item</th><th>Qty</th><th class="r">Unit</th><th class="r">Amount</th></tr>${o.items.map(i => `<tr><td>${esc(i.name)}</td><td>${i.qty}</td><td class="r">${money(i.unitPrice)}</td><td class="r">${money(i.qty * i.unitPrice)}</td></tr>`).join('')}
      <tr><td colspan="3" class="r">Delivery</td><td class="r">${money(o.deliveryFee)}</td></tr><tr><td colspan="3" class="r">Service fee</td><td class="r">${money(o.serviceFee)}</td></tr><tr><th colspan="3" class="r">TOTAL</th><th class="r">${money(o.total)}</th></tr></table>
      <p style="color:#888;font-size:12px">SaloneSupply – prototype receipt, demo data only.</p><script>setTimeout(function(){window.print()},400)<\/script></body></html>`;
    const w = window.open('', '_blank'); if (w) { w.document.write(html); w.document.close(); } else WM.toast('Please allow pop-ups to view the receipt', 'warn');
  };

  /* ======================== MESSAGES ======================== */
  WM.acts.msgSupplier = (el) => WM.requireLogin(() => {
    const st = S(); let t = st.threads.find(x => x.mine && x.supplierId === el.dataset.sid);
    if (!t) { t = { id: 'T' + (st.threads.length + 10), supplierId: el.dataset.sid, buyer: C().name + ' (' + C().business + ')', mine: true, unreadBuyer: 0, unreadVendor: 0, msgs: [] }; st.threads.unshift(t); WM.save(); }
    WM.go('#/c/messages/' + t.id);
  });
  const REPLIES = ['Thank you for your message. Yes, we have it in stock.', 'We can deliver to your shop this week.', 'For that quantity we can give you a better price – please send an RFQ.', 'Noted. Our sales officer will call you shortly.', 'You are welcome! Let us know if you need anything else.'];
  WM.chatView = (role, threads, tid) => {
    const t = threads.find(x => x.id === tid) || threads[0];
    const meFrom = role === 'customer' ? 'buyer' : 'supplier';
    const name = (x) => role === 'customer' ? WM.sup(x.supplierId).name : x.buyer;
    const unreadKey = role === 'customer' ? 'unreadBuyer' : 'unreadVendor';
    if (t) { t[unreadKey] = 0; WM.save(); }
    const base = role === 'customer' ? '#/c/messages/' : '#/v/messages/';
    return `<div class="card chat ${t ? '' : 'show-list'}">
      <div class="chat-list">${threads.map(x => { const last = x.msgs[x.msgs.length - 1]; return `<div class="chat-item ${t && x.id === t.id ? 'on' : ''}" data-act="go" data-href="${base}${x.id}"><div class="avatar sm">${WM.initials(name(x))}</div><div class="grow" style="min-width:0"><div class="row between"><b class="small">${esc(name(x))}</b>${x[unreadKey] ? `<span class="pill orange">${x[unreadKey]}</span>` : ''}</div><div class="xs muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last ? esc(last.text) : 'New conversation'}</div></div></div>`; }).join('') || '<p class="muted center mt16">No conversations</p>'}</div>
      <div class="chat-main">${t ? `<div class="card-head"><div class="row"><button class="icon-btn menu-toggle" onclick="this.closest('.chat').classList.add('show-list')">${I('left')}</button><div class="avatar sm">${WM.initials(name(t))}</div><div><b>${esc(name(t))}</b><div class="xs muted">${role === 'customer' ? WM.sup(t.supplierId).region + ' · usually replies in ~' + WM.sup(t.supplierId).responseHrs + 'h' : 'Buyer'}</div></div></div>${role === 'customer' ? `<a class="btn btn-outline btn-sm" href="#/c/rfq/new?sid=${t.supplierId}">Request quote</a>` : ''}</div>
        <div class="chat-msgs" id="msgs">${t.msgs.map(m => `<div class="msg ${m.from === meFrom ? 'me' : ''}">${esc(m.text)}<div class="t">${WM.dt(m.at)}</div></div>`).join('') || '<p class="muted center">Say hello 👋</p>'}</div>
        <form class="chat-input" id="chatForm"><input class="input" id="chatIn" placeholder="Type a message…" autocomplete="off"><button class="btn btn-primary">${I('send', 'sm')}Send</button></form>` : WM.empty('msg', 'Select a conversation')}</div></div>`;
  };
  WM.chatBind = (role, threads, tid) => {
    const t = threads.find(x => x.id === tid) || threads[0]; if (!t) return;
    const box = document.getElementById('msgs'); box.scrollTop = box.scrollHeight;
    const meFrom = role === 'customer' ? 'buyer' : 'supplier';
    document.getElementById('chatForm').onsubmit = (e) => {
      e.preventDefault(); const inp = document.getElementById('chatIn'), txt = inp.value.trim(); if (!txt) return;
      t.msgs.push({ from: meFrom, text: txt, at: new Date().toISOString() });
      if (role === 'customer') t.unreadVendor = (t.unreadVendor || 0) + 1; else t.unreadBuyer = (t.unreadBuyer || 0) + 1;
      WM.save(); WM.render();
      setTimeout(() => { const b = document.getElementById('msgs'); if (b) { b.insertAdjacentHTML('beforeend', '<div class="typing" id="typing">typing…</div>'); b.scrollTop = b.scrollHeight; } }, 700);
      setTimeout(() => { t.msgs.push({ from: meFrom === 'buyer' ? 'supplier' : 'buyer', text: meFrom === 'buyer' ? REPLIES[t.msgs.length % REPLIES.length] : 'Okay, thank you. I will check and get back to you.', at: new Date().toISOString() }); WM.save(); if (location.hash.indexOf(t.id) > -1 || location.hash.endsWith('messages')) WM.render(); }, 2600);
    };
  };
  const custMsgs = (p) => { const th = S().threads.filter(t => t.mine); return { nav: 'messages', title: 'Messages', html: `<h1>Messages</h1>${WM.chatView('customer', th, p.tid)}`, after: () => WM.chatBind('customer', th, p.tid) }; };
  WM.route('/c/messages', 'customer', custMsgs);
  WM.route('/c/messages/:tid', 'customer', custMsgs);

  /* ======================== NOTIFICATIONS ======================== */
  WM.notifPage = (role) => {
    const list = S().notifications[role];
    return `<div class="row between mb16"><h1 style="margin:0">Notifications</h1><button class="btn btn-outline btn-sm" data-act="readAll" data-role="${role}">${I('check', 'sm')}Mark all as read</button></div>
      <div class="card">${list.length ? list.map(n => `<div class="notif ${n.read ? '' : 'unread'}" data-act="notif" data-role="${role}" data-id="${n.id}"><div class="ic">${I(n.icon)}</div><div class="grow"><div>${esc(n.text)}</div><div class="xs muted">${WM.rel(n.at)}</div></div>${n.read ? '' : '<span class="pill orange">New</span>'}</div>`).join('') : WM.empty('bell', 'No notifications')}</div>`;
  };
  WM.route('/c/notifications', 'customer', () => ({ nav: 'notifications', title: 'Notifications', html: WM.notifPage('customer') }));

  /* ======================== REPORTS ======================== */
  WM.route('/c/reports', 'customer', () => {
    const st = S(), mine = st.orders.filter(o => o.mine && o.status !== 'Cancelled');
    const months = WM.months(6), hist = [38200, 45100, 41800, 52300, 60150];
    const thisMonth = mine.filter(o => new Date(o.createdAt).getMonth() === new Date().getMonth()).reduce((s, o) => s + o.total, 0);
    const series = hist.concat([thisMonth || 30500]);
    const byCat = {}, bySup = {};
    mine.forEach(o => { bySup[WM.sup(o.supplierId).name] = (bySup[WM.sup(o.supplierId).name] || 0) + o.total; o.items.forEach(i => { const pr = WM.prod(i.pid); const c = pr ? WM.cat(pr.category).name : 'Other'; byCat[c] = (byCat[c] || 0) + i.qty * i.unitPrice; }); });
    const regions = new Set(mine.map(o => WM.sup(o.supplierId).region));
    const total6 = series.reduce((a, b) => a + b, 0);
    return { nav: 'reports', title: 'Spending reports', html: `
      <div class="row between wrap mb16"><div><h1 style="margin:0">Procurement & spending reports</h1><p class="muted" style="margin:0">${C().business} · last 6 months</p></div><button class="btn btn-outline" data-act="exportOrders">${I('download', 'sm')}Export CSV</button></div>
      <div class="grid g4">
        <div class="card kpi"><div class="ic">${I('wallet')}</div><div><div class="l">Total spend (6 months)</div><div class="v">${money(total6)}</div><div class="xs muted">avg ${money(total6 / 6)} per month</div></div></div>
        <div class="card kpi o"><div class="ic">${I('box')}</div><div><div class="l">Purchase orders</div><div class="v">${mine.length + 14}</div><div class="d">${mine.length} in this demo</div></div></div>
        <div class="card kpi g"><div class="ic">${I('store')}</div><div><div class="l">Suppliers used</div><div class="v">${Object.keys(bySup).length}</div><div class="d">from ${regions.size} region${regions.size > 1 ? 's' : ''}</div></div></div>
        <div class="card kpi b"><div class="ic">${I('trend')}</div><div><div class="l">Saved using Smart Score*</div><div class="v">${money(8400)}</div><div class="xs muted">*vs. average quote</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="card"><div class="card-head"><h3>Monthly spending</h3><span class="small muted">Hover bars for values</span></div><div class="card-body">${WM.barChart(months, series, { highlightLast: true, title: 'Monthly spending' })}</div></div>
        <div class="card"><div class="card-head"><h3>Spend by category</h3></div><div class="card-body">${WM.hbars(Object.entries(byCat).sort((a, b) => b[1] - a[1]))}</div></div></div>
      <div class="grid g2 mt24">
        <div class="card"><div class="card-head"><h3>Spend by supplier</h3></div><div class="card-body">${WM.hbars(Object.entries(bySup).sort((a, b) => b[1] - a[1]))}</div></div>
        <div class="card"><div class="card-head"><h3>Procurement log</h3></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Order</th><th>Supplier</th><th class="right">Total</th><th>Status</th></tr></thead><tbody>
          ${mine.map(o => `<tr class="click" data-act="go" data-href="#/c/order/${o.id}"><td class="small">${WM.date(o.createdAt)}</td><td><b>${o.id}</b></td><td class="small">${esc(WM.sup(o.supplierId).name)}</td><td class="right">${money(o.total)}</td><td>${WM.status(o.status)}</td></tr>`).join('')}</tbody></table></div></div></div>` };
  });
  WM.csv = (name, rows) => {
    const txt = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv' })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
    WM.toast('Downloaded ' + name);
  };
  WM.acts.exportOrders = () => WM.csv('wanmarkit-procurement-log.csv', [['Date', 'Order', 'Supplier', 'Region', 'Items', 'Total (Le)', 'Status', 'Payment']].concat(S().orders.filter(o => o.mine).map(o => [WM.date(o.createdAt), o.id, WM.sup(o.supplierId).name, WM.sup(o.supplierId).region, o.items.map(i => i.qty + ' x ' + i.name).join('; '), o.total, o.status, o.payment.method])));

  /* ======================== PROFILE & SAVED ======================== */
  WM.route('/c/profile', 'customer', () => {
    const u = C(), st = S();
    return { nav: 'profile', title: 'My profile', html: `
      <div class="card card-pad mb16"><div class="row wrap"><div class="avatar lg">${u.initials}</div><div class="grow"><h1 style="margin:0">${u.name}</h1><div class="muted">${u.business} · ${u.region} · Buyer account</div></div><span class="pill green">${I('check', 'sm')}Phone verified</span><button class="btn btn-outline" data-act="logout">${I('logout', 'sm')}Log out</button></div></div>
      <div class="grid g2">
        <form class="card card-pad" data-save><h3>Business details</h3>
          <div class="field"><label class="lbl">Full name</label><input class="input" value="${u.name}"></div>
          <div class="field"><label class="lbl">Business name</label><input class="input" value="${u.business}"></div>
          <div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Phone</label><input class="input" value="${u.phone}"></div><div class="field"><label class="lbl">Email</label><input class="input" value="${u.email}"></div></div>
          <div class="field"><label class="lbl">Default delivery address</label><input class="input" value="102 Kissy Road, Freetown"></div>
          <div class="field"><label class="lbl">Default region</label><select class="input" data-region>${D.regions.map(r => `<option ${r === st.buyerRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
          <button class="btn btn-primary">Save changes</button></form>
        <div class="col gap16">
          <div class="card card-pad"><h3>Notifications</h3>${[['New quotations', true], ['Order status updates', true], ['Messages from suppliers', true], ['Promotions & deals', false]].map(n => `<div class="row between" style="padding:8px 0"><span>${n[0]}</span><div class="row"><span class="xs muted">SMS</span><label class="switch"><input type="checkbox" ${n[1] ? 'checked' : ''}><span></span></label><span class="xs muted">App</span><label class="switch"><input type="checkbox" checked><span></span></label></div></div>`).join('')}</div>
          <div class="card card-pad"><h3>Security</h3><div class="row between" style="padding:8px 0"><span>Log in with SMS code (OTP)</span><label class="switch"><input type="checkbox" checked><span></span></label></div><button class="btn btn-outline btn-sm mt8" data-act="go" data-href="#/reset">Change password</button></div>
          <div class="card card-pad"><div class="row between"><h3 style="margin:0">Saved suppliers</h3><a href="#/c/saved">View all</a></div>${st.favourites.map(id => WM.sup(id)).filter(Boolean).map(s => `<div class="row mt16">${WM.sLogo(s)}<div class="grow"><a href="#/c/supplier/${s.id}"><b>${esc(s.name)}</b></a><div class="xs muted">${s.region}</div></div></div>`).join('') || '<p class="muted small">None yet</p>'}</div>
        </div></div>`,
      after: () => document.querySelectorAll('[data-save]').forEach(f => f.onsubmit = (e) => { e.preventDefault(); WM.toast('Profile saved'); }) };
  });
  WM.route('/c/saved', 'customer', () => {
    const list = S().favourites.map(id => WM.sup(id)).filter(Boolean);
    return { nav: 'profile', title: 'Saved suppliers', html: `<h1>Saved suppliers</h1>${list.length ? `<div class="grid g-auto" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${list.map(WM.supplierCard).join('')}</div>` : WM.empty('heart', 'No saved suppliers', 'Tap “Save” on a supplier profile to keep them here.', '<a class="btn btn-primary" href="#/c/browse?view=suppliers">Find suppliers</a>')}` };
  });
})(window.WM);
