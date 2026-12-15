/* =====================================================================
   SaloneSupply – VENDOR (SUPPLIER) PAGES
   Dashboard · Products · Inventory · RFQ inbox · Orders · Messages
   Wallet & payouts · Verification & QR · Analytics · Business profile
   The demo vendor is "Kambia Agro Ltd" (supplier s1 in data.js)
   ===================================================================== */
(function (WM) {
  const I = WM.icon, D = WM.DATA, esc = WM.esc, money = WM.money;
  const S = () => WM.S();
  const SID = () => D.demoUsers.vendor.supplierId;
  const me = () => WM.sup(SID());
  const myProducts = () => S().products.filter(p => p.supplierId === SID());
  const myOrders = () => S().orders.filter(o => o.supplierId === SID());
  const myRfqs = () => S().rfqs.filter(r => r.quotes.some(q => q.supplierId === SID()));
  const myQuote = (r) => r.quotes.find(q => q.supplierId === SID());
  const RATE = 0.02;
  const wallet = () => {
    const st = S(), delivered = myOrders().filter(o => o.status === 'Delivered').reduce((s, o) => s + o.subtotal + o.deliveryFee, 0);
    const earned = st.vendorEarlierEarnings + delivered * (1 - RATE);
    const pays = st.payouts.filter(p => p.supplierId === SID() && p.status !== 'Rejected');
    const paidOut = pays.reduce((s, p) => s + p.amount, 0);
    const escrow = myOrders().filter(o => !['Delivered', 'Cancelled', 'Pending'].includes(o.status)).reduce((s, o) => s + o.subtotal + o.deliveryFee, 0);
    return { available: Math.max(0, Math.round(earned - paidOut)), escrow, pending: pays.filter(p => p.status === 'Pending').reduce((s, p) => s + p.amount, 0), lifetime: Math.round(earned) };
  };

  /* ======================== DASHBOARD ======================== */
  WM.route('/v/dashboard', 'vendor', () => {
    const st = S(), s = me(), w = wallet();
    const newRfqs = myRfqs().filter(r => myQuote(r).status === 'Pending');
    const ords = myOrders(), pend = ords.filter(o => o.status === 'Pending');
    const low = myProducts().filter(p => p.stock < 100);
    const months = WM.months(6), sales = [52400, 61800, 58200, 70400, 76900, ords.filter(o => o.status !== 'Cancelled').reduce((a, o) => a + o.subtotal, 0)];
    return { nav: 'dashboard', title: 'Dashboard', html: `
      <div class="row between wrap mb16"><div><h2 style="margin:0">Welcome back, ${D.demoUsers.vendor.name.split(' ')[0]} 👋</h2><p class="muted" style="margin:0">${esc(s.name)} · ${s.region} · ${WM.verified(s)}</p></div>
        <div class="row"><a class="btn btn-outline" href="#/v/rfqs">${I('file', 'sm')}Answer RFQs</a><a class="btn btn-primary" href="#/v/product/new">${I('plus', 'sm')}Add product</a></div></div>
      <div class="grid g4">
        <div class="card kpi o"><div class="ic">${I('wallet')}</div><div><div class="l">Sales this month</div><div class="v">${money(sales[5])}</div>${(() => { const pc = Math.round((sales[5] - sales[4]) / sales[4] * 100); return `<div class="d ${pc < 0 ? 'neg' : ''}">${pc < 0 ? '▼' : '▲'} ${Math.abs(pc)}% vs last month</div>`; })()}</div></div>
        <div class="card kpi"><div class="ic">${I('file')}</div><div><div class="l">New quotation requests</div><div class="v">${newRfqs.length}</div><div class="xs muted">Reply fast to win more buyers</div></div></div>
        <div class="card kpi b"><div class="ic">${I('truck')}</div><div><div class="l">Orders to process</div><div class="v">${ords.filter(o => ['Pending', 'Confirmed', 'Processing'].includes(o.status)).length}</div><div class="xs muted">${pend.length} waiting for confirmation</div></div></div>
        <div class="card kpi g"><div class="ic">${I('star')}</div><div><div class="l">Rating</div><div class="v">${s.rating} ★</div><div class="xs muted">${s.reviews} reviews · ${s.onTime}% on-time</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="card"><div class="card-head"><h3>Sales – last 6 months</h3><a href="#/v/analytics" class="small">Full analytics ${I('right', 'sm')}</a></div><div class="card-body">${WM.barChart(months, sales, { highlightLast: true, title: 'Monthly sales' })}</div></div>
        <div class="col gap16">
          <div class="card card-pad" style="background:linear-gradient(135deg,var(--p700),var(--p500));color:#fff;border:0"><div class="small" style="opacity:.8">Available to withdraw</div><div style="font-size:28px;font-weight:800">${money(w.available)}</div><div class="small" style="opacity:.8">${money(w.escrow)} held in escrow for active orders</div><a class="btn btn-primary btn-sm mt16" href="#/v/payouts">Request payout</a></div>
          <div class="card card-pad"><h3>${I('alert', 'sm')} Low stock</h3>${low.length ? low.map(p => `<div class="row between mt8"><span class="small">${esc(p.name)}</span><span class="pill amber">${p.stock} left</span></div>`).join('') + `<a class="btn btn-outline btn-sm btn-block mt16" href="#/v/inventory">Update stock</a>` : '<p class="small muted">All products well stocked.</p>'}</div>
        </div></div>
      <div class="grid g2 mt24">
        <div class="card"><div class="card-head"><h3>New quotation requests</h3><a href="#/v/rfqs" class="small">View all</a></div>
          ${newRfqs.length ? newRfqs.map(r => `<div class="notif" data-act="go" data-href="#/v/rfq/${r.id}"><div class="ic">${I('file')}</div><div class="grow"><b>${r.id}</b> · ${esc(r.buyer)}<div class="small muted">${r.qty} × ${esc(r.title)} → ${r.deliverTo}</div></div><span class="btn btn-primary btn-sm">Reply</span></div>`).join('') : WM.empty('check', 'All caught up', 'No RFQs waiting for your reply.')}</div>
        <div class="card"><div class="card-head"><h3>Recent orders</h3><a href="#/v/orders" class="small">View all</a></div>
          <div class="table-wrap"><table class="tbl"><tbody>${ords.slice(0, 5).map(o => `<tr class="click" data-act="go" data-href="#/v/order/${o.id}"><td><b>${o.id}</b><div class="xs muted">${esc(o.buyer)}</div></td><td>${money(o.subtotal)}</td><td>${WM.status(o.status)}</td></tr>`).join('')}</tbody></table></div></div></div>` };
  });

  /* ======================== PRODUCTS ======================== */
  WM.route('/v/products', 'vendor', (p, q) => {
    const list = myProducts().filter(x => !q.q || x.name.toLowerCase().includes(q.q.toLowerCase()));
    return { nav: 'products', title: 'My products', html: `
      <div class="toolbar"><form class="input-group" style="max-width:360px;flex:1" id="pSearch"><span class="addon">${I('search', 'sm')}</span><input class="input" name="q" placeholder="Search my products" value="${esc(q.q || '')}"></form>
        <a class="btn btn-primary" href="#/v/product/new">${I('plus', 'sm')}Add new product</a></div>
      <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>MOQ</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.map(x => `<tr><td><div class="row">${WM.img(x.img, '', 'class="thumb"')}<div><b>${esc(x.name)}</b><div class="xs muted">${x.id.toUpperCase()} · dispatch ${x.lead}d</div></div></div></td><td>${WM.cat(x.category).name}</td><td><b>${money(x.price)}</b><span class="xs muted">/${x.unit}</span></td><td>${x.moq}</td><td>${WM.stockTag(x)}</td>
          <td><label class="switch" title="Show in marketplace"><input type="checkbox" data-vis="${x.id}" ${x.hidden ? '' : 'checked'}><span></span></label> <span class="xs muted">${x.hidden ? 'Hidden' : 'Live'}</span></td>
          <td class="right nowrap"><a class="btn btn-ghost btn-sm" href="#/c/product/${x.id}" title="View as buyer">${I('eye', 'sm')}</a><a class="btn btn-outline btn-sm" href="#/v/product/${x.id}/edit">${I('edit', 'sm')}Edit</a><button class="btn btn-ghost btn-sm" data-act="delProduct" data-pid="${x.id}">${I('trash', 'sm')}</button></td></tr>`).join('')}
      </tbody></table></div></div>
      <p class="small muted mt8">${list.length} products · Changes appear immediately in the buyer marketplace.</p>`,
      after: () => {
        document.getElementById('pSearch').onsubmit = (e) => { e.preventDefault(); WM.go('#/v/products?q=' + encodeURIComponent(e.target.q.value)); };
        document.querySelectorAll('[data-vis]').forEach(c => c.onchange = () => { const pr = WM.prod(c.dataset.vis); pr.hidden = !c.checked; WM.save(); WM.toast(pr.hidden ? 'Product hidden from marketplace' : 'Product is live in the marketplace', 'info'); WM.render(); });
      } };
  });
  WM.acts.delProduct = (el) => {
    const pr = WM.prod(el.dataset.pid);
    WM.modal('Delete product?', `<p>Remove <b>${esc(pr.name)}</b> from your catalogue? Buyers will no longer see it.</p>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-danger" id="doDel">Delete</button>`);
    document.getElementById('doDel').onclick = () => { const st = S(); st.products = st.products.filter(x => x.id !== pr.id); st.compare = st.compare.filter(x => x !== pr.id); st.cart = st.cart.filter(x => x.pid !== pr.id); WM.audit(D.demoUsers.vendor.name, 'Deleted product', pr.name); WM.save(); WM.closeModal(); WM.toast('Product deleted'); WM.render(); };
  };
  const productForm = (pr) => {
    const isNew = !pr; pr = pr || { name: '', category: 'grains', unit: 'bag', price: '', moq: 10, stock: 100, lead: 2, img: 'placeholder', type: '', desc: '' };
    const imgs = ['rice-50', 'local-rice-50', 'sugar-50', 'flour-50', 'garri-25', 'onions-25', 'groundnut-25', 'palmoil-20', 'vegoil-20', 'tomato-ctn', 'milk-ctn', 'noodles-ctn', 'soap-ctn', 'softdrink-crate', 'water-pack', 'cement-50', 'rods-12', 'roofing', 'paint-20', 'fert-npk', 'urea-50', 'seed-rice', 'cocoa-64', 'coffee-60', 'ginger-50', 'placeholder'];
    const types = [...new Map(S().products.map(x => [x.type, x.name])).entries()];
    return { nav: 'products', title: isNew ? 'Add product' : 'Edit product', html: `
      <div class="crumbs"><a href="#/v/products">My products</a> › <span>${isNew ? 'Add new' : esc(pr.name)}</span></div>
      <form id="pf" class="grid g-main-side">
        <div class="col gap16">
          <div class="card card-pad"><h3>Product information</h3>
            <div class="field"><label class="lbl">Product name</label><input class="input" name="name" value="${esc(pr.name)}" placeholder="e.g. Parboiled Rice (50kg bag)" required></div>
            <div class="grid g2" style="gap:14px"><div class="field"><label class="lbl">Category</label><select class="input" name="category">${D.categories.concat(S().extraCategories).map(c => `<option value="${c.id}" ${pr.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></div>
              <div class="field"><label class="lbl">Product group (for comparison)</label><select class="input" name="type"><option value="">New / unique product</option>${types.map(t => `<option value="${t[0]}" ${pr.type === t[0] ? 'selected' : ''}>${esc(t[1])}</option>`).join('')}</select><div class="help">Same group = buyers can compare you with other suppliers.</div></div></div>
            <div class="field"><label class="lbl">Description</label><textarea class="input" name="desc" placeholder="Quality, brand, packaging, origin…">${esc(pr.desc || '')}</textarea></div></div>
          <div class="card card-pad"><h3>Pricing & stock</h3>
            <div class="grid g3" style="gap:14px"><div class="field"><label class="lbl">Price per unit</label><div class="input-group"><span class="addon">Le</span><input class="input" name="price" type="number" value="${pr.price}" required></div></div>
              <div class="field"><label class="lbl">Selling unit</label><select class="input" name="unit">${['bag', 'carton', 'jerrycan', 'crate', 'pack', 'bundle', 'bucket', 'box', 'piece', 'kg'].map(u => `<option ${pr.unit === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
              <div class="field"><label class="lbl">Minimum order (MOQ)</label><input class="input" name="moq" type="number" value="${pr.moq}"></div>
              <div class="field"><label class="lbl">Quantity in stock</label><input class="input" name="stock" type="number" value="${pr.stock}"></div>
              <div class="field"><label class="lbl">Dispatch time (days)</label><input class="input" name="lead" type="number" value="${pr.lead}"></div></div></div>
        </div>
        <div class="col gap16" style="position:sticky;top:90px">
          <div class="card card-pad"><h3>Product photo</h3>
            <div class="pd-img mb16" id="imgPrev">${WM.img(pr.img, '')}</div>
            <label class="upload" style="display:block">${I('upload')} <b>Upload a photo</b><div class="xs muted">JPG or PNG from your computer/phone</div><input type="file" accept="image/*" class="hide" id="imgFile"></label>
            <p class="small muted mt16 mb8">…or pick an illustration:</p>
            <div class="grid" style="grid-template-columns:repeat(5,1fr);gap:6px;max-height:170px;overflow-y:auto">${imgs.map(i => `<button type="button" data-pick="${i}" style="padding:0;border:2px solid ${pr.img === i ? 'var(--o500)' : 'transparent'};border-radius:8px;cursor:pointer;background:none">${WM.img(i, i, 'style="border-radius:6px"')}</button>`).join('')}</div></div>
          <div class="card card-pad"><button class="btn btn-primary btn-block btn-lg">${I('check')}${isNew ? 'Publish product' : 'Save changes'}</button><a class="btn btn-ghost btn-block mt8" href="#/v/products">Cancel</a></div>
        </div>
      </form>`,
      after: () => {
        let img = pr.img;
        const prev = document.getElementById('imgPrev');
        document.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { img = b.dataset.pick; prev.innerHTML = WM.img(img, ''); document.querySelectorAll('[data-pick]').forEach(x => x.style.borderColor = x === b ? 'var(--o500)' : 'transparent'); });
        document.getElementById('imgFile').onchange = (e) => {
          const f = e.target.files[0]; if (!f) return;
          const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 400; c.height = 300; const ctx = c.getContext('2d'); const sc = Math.max(400 / im.width, 300 / im.height); ctx.drawImage(im, (400 - im.width * sc) / 2, (300 - im.height * sc) / 2, im.width * sc, im.height * sc); img = c.toDataURL('image/jpeg', 0.78); prev.innerHTML = WM.img(img, ''); WM.toast('Photo ready – remember to save', 'info'); }; im.src = r.result; }; r.readAsDataURL(f);
        };
        document.getElementById('pf').onsubmit = (e) => {
          e.preventDefault(); const f = e.target, st = S();
          const data = { name: f.name.value, category: f.category.value, type: f.type.value || ('custom-' + Date.now()), desc: f.desc.value, price: +f.price.value, unit: f.unit.value, moq: +f.moq.value || 1, stock: +f.stock.value || 0, lead: +f.lead.value || 1, img };
          if (isNew) { const np = Object.assign({ id: 'p' + (++st.seq), supplierId: SID() }, data); st.products.push(np); WM.audit(D.demoUsers.vendor.name, 'Added product', np.name); WM.toast('Product published – buyers can now see it'); }
          else { Object.assign(pr, data); WM.audit(D.demoUsers.vendor.name, 'Updated product', pr.name); WM.toast('Product updated'); }
          WM.save(); WM.go('#/v/products');
        };
      } };
  };
  WM.route('/v/product/new', 'vendor', () => productForm(null));
  WM.route('/v/product/:id/edit', 'vendor', (p) => productForm(WM.prod(p.id)));

  /* ======================== INVENTORY ======================== */
  WM.route('/v/inventory', 'vendor', () => {
    const list = myProducts(), total = list.reduce((s, p) => s + p.stock * p.price, 0);
    return { nav: 'inventory', title: 'Inventory & stock', html: `
      <div class="grid g3 mb16">
        <div class="card kpi"><div class="ic">${I('box')}</div><div><div class="l">Products</div><div class="v">${list.length}</div></div></div>
        <div class="card kpi o"><div class="ic">${I('alert')}</div><div><div class="l">Low stock (&lt;100)</div><div class="v">${list.filter(p => p.stock < 100).length}</div></div></div>
        <div class="card kpi g"><div class="ic">${I('wallet')}</div><div><div class="l">Stock value</div><div class="v">${money(total)}</div></div></div></div>
      <div class="card"><div class="card-head"><h3>Real-time stock levels</h3><span class="small muted">Buyers see these numbers instantly (FR-006)</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Current stock</th><th>Level</th><th>Update stock</th></tr></thead><tbody>
        ${list.map(p => `<tr><td><div class="row">${WM.img(p.img, '', 'class="thumb"')}<b>${esc(p.name)}</b></div></td><td><b>${WM.num(p.stock)}</b> ${p.unit}s</td><td style="width:200px"><div class="bar"><i style="width:${Math.min(100, p.stock / 10)}%;${p.stock < 100 ? 'background:var(--o500)' : ''}"></i></div></td>
          <td><div class="row"><div class="qty"><button data-adj="${p.id}" data-d="-10">−10</button><input data-stock="${p.id}" type="number" value="${p.stock}" style="width:90px"><button data-adj="${p.id}" data-d="10">+10</button></div><button class="btn btn-outline btn-sm" data-restock="${p.id}">+100 restock</button></div></td></tr>`).join('')}
      </tbody></table></div></div>`, keepScroll: true,
      after: () => {
        const set = (id, v) => { const p = WM.prod(id); p.stock = Math.max(0, v); WM.save(); WM.toast(`${p.name}: stock set to ${p.stock}`); const y = scrollY; WM.render(); scrollTo(0, y); };
        document.querySelectorAll('[data-adj]').forEach(b => b.onclick = () => set(b.dataset.adj, WM.prod(b.dataset.adj).stock + (+b.dataset.d)));
        document.querySelectorAll('[data-stock]').forEach(i => i.onchange = () => set(i.dataset.stock, +i.value));
        document.querySelectorAll('[data-restock]').forEach(b => b.onclick = () => set(b.dataset.restock, WM.prod(b.dataset.restock).stock + 100));
      } };
  });

  /* ======================== RFQ INBOX ======================== */
  WM.route('/v/rfqs', 'vendor', (p, q) => {
    const tab = q.tab || 'new';
    const all = myRfqs();
    const list = all.filter(r => { const s = myQuote(r).status; return tab === 'new' ? s === 'Pending' : tab === 'quoted' ? s === 'Submitted' : ['Accepted', 'Declined'].includes(s); });
    return { nav: 'rfqs', title: 'Quotation requests (RFQs)', html: `
      <div class="tabs" style="max-width:520px">${[['new', 'Needs reply', all.filter(r => myQuote(r).status === 'Pending').length], ['quoted', 'Quoted', all.filter(r => myQuote(r).status === 'Submitted').length], ['closed', 'Won / Lost', all.filter(r => ['Accepted', 'Declined'].includes(myQuote(r).status)).length]].map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-act="go" data-href="#/v/rfqs?tab=${t[0]}">${t[1]} (${t[2]})</button>`).join('')}</div>
      <div class="card">${list.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>RFQ</th><th>Buyer</th><th>Product</th><th>Qty</th><th>Deliver to</th><th>Competing</th><th>Your quote</th><th></th></tr></thead><tbody>
        ${list.map(r => { const mq = myQuote(r); return `<tr class="click" data-act="go" data-href="#/v/rfq/${r.id}"><td><b>${r.id}</b><div class="xs muted">${WM.rel(r.createdAt)}</div></td><td>${esc(r.buyer)}</td><td>${esc(r.title)}</td><td>${r.qty} ${r.unit}s</td><td>${r.deliverTo}<div class="xs muted">${WM.dist(me().region, r.deliverTo)} km</div></td><td>${r.quotes.length - 1} other${r.quotes.length === 2 ? '' : 's'}</td><td>${mq.unitPrice ? money(mq.unitPrice) + ' ' : ''}${WM.status(mq.status === 'Accepted' ? 'Accepted' : mq.status)}</td><td>${mq.status === 'Pending' ? '<span class="btn btn-primary btn-sm">Reply</span>' : ''}</td></tr>`; }).join('')}
      </tbody></table></div>` : WM.empty('file', tab === 'new' ? 'No RFQs waiting' : 'Nothing here yet', tab === 'new' ? 'New quotation requests from buyers will appear here.' : '')}</div>` };
  });
  WM.route('/v/rfq/:id', 'vendor', (p) => {
    const r = S().rfqs.find(x => x.id === p.id); if (!r) return { html: WM.empty('file', 'RFQ not found') };
    const mq = myQuote(r), off = myProducts().find(x => x.type === r.type);
    const d = WM.dist(me().region, r.deliverTo), fee = me().region === r.deliverTo ? 500 : Math.round(d * 8 / 100) * 100;
    return { nav: 'rfqs', title: r.id, html: `
      <div class="crumbs"><a href="#/v/rfqs">Quotation requests</a> › <span>${r.id}</span></div>
      <div class="grid g-main-side">
        <div class="col gap16">
          <div class="card card-pad"><div class="row between"><h2 style="margin:0">${esc(r.title)}</h2>${WM.status(mq.status)}</div>
            <div class="grid g4 mt16" style="gap:10px">${[['Quantity', r.qty + ' ' + r.unit + 's'], ['Deliver to', r.deliverTo + ' (' + d + ' km)'], ['Needed by', WM.date(r.neededBy)], ['Competing suppliers', r.quotes.length - 1]].map(k => `<div class="card card-pad" style="padding:12px"><div class="xs muted">${k[0]}</div><b>${k[1]}</b></div>`).join('')}</div>
            <dl class="kv mt16"><dt>Buyer</dt><dd>${esc(r.buyer)}</dd><dt>Received</dt><dd>${WM.dt(r.createdAt)}</dd><dt>Buyer's note</dt><dd>${esc(r.notes || '—')}</dd></dl></div>
          ${mq.status === 'Pending' ? `<form class="card card-pad" id="qf"><h3>${I('send', 'sm')} Send your quotation</h3>
            ${off ? `<div class="info-box mb16">${I('info')}<span>Your listed price is <b>${money(off.price)}</b>/${off.unit}, stock ${WM.num(off.stock)}. Buyers rank quotes with the Smart Score (price, distance, stock, MOQ, rating) – a sharp bulk price helps you win.</span></div>` : ''}
            <div class="grid g2" style="gap:14px">
              <div class="field"><label class="lbl">Unit price</label><div class="input-group"><span class="addon">Le</span><input class="input" id="qp" type="number" value="${off ? Math.round(off.price * 0.97 / 5) * 5 : ''}" required></div></div>
              <div class="field"><label class="lbl">Minimum order (MOQ)</label><input class="input" id="qm" type="number" value="${off ? off.moq : 10}"></div>
              <div class="field"><label class="lbl">Delivery fee to ${r.deliverTo}</label><div class="input-group"><span class="addon">Le</span><input class="input" id="qd" type="number" value="${fee}"></div></div>
              <div class="field"><label class="lbl">Delivery time (days)</label><input class="input" id="ql" type="number" value="${off ? off.lead : 3}"></div></div>
            <div class="field"><label class="lbl">Message to buyer</label><textarea class="input" id="qn">Fresh stock available. Price valid for 7 days.</textarea></div>
            <div class="row"><button class="btn btn-primary btn-lg">${I('send', 'sm')}Submit quotation</button><button type="button" class="btn btn-outline" data-act="declineRfq" data-id="${r.id}">Decline</button></div></form>`
            : `<div class="card card-pad"><h3>Your quotation</h3>${mq.unitPrice ? `<dl class="kv"><dt>Unit price</dt><dd>${money(mq.unitPrice)}</dd><dt>MOQ</dt><dd>${mq.moq}</dd><dt>Delivery fee</dt><dd>${money(mq.deliveryFee)}</dd><dt>Lead time</dt><dd>${mq.lead} day${mq.lead > 1 ? 's' : ''}</dd><dt>Total value</dt><dd>${money(mq.unitPrice * r.qty + mq.deliveryFee)}</dd><dt>Sent</dt><dd>${WM.dt(mq.at)}</dd></dl>` : '<p class="muted">You declined this request.</p>'}
              ${mq.status === 'Accepted' ? `<div class="info-box mt16" style="background:var(--green-bg);color:var(--green)">${I('award')}<span><b>You won this order!</b> ${r.orderId ? `<a href="#/v/order/${r.orderId}">Open order ${r.orderId}</a>` : ''}</span></div>` : mq.status === 'Submitted' ? `<p class="small muted mt16">${I('clock', 'sm')} Waiting for the buyer to compare quotes and decide.</p>` : ''}</div>`}
        </div>
        <div class="card card-pad"><h3>Buyer</h3><div class="row"><div class="avatar">${WM.initials(r.buyer)}</div><div><b>${esc(r.buyer.split(',')[0])}</b><div class="small muted">${esc(r.buyer.split(',')[1] || '')} · verified buyer</div></div></div>
          <p class="small muted mt16">Tip: buyers see your rating (${me().rating}★), stock and distance next to your price.</p>
          <a class="btn btn-outline btn-block btn-sm" href="#/v/messages">${I('msg', 'sm')}Message buyer</a></div>
      </div>`,
      after: () => {
        const f = document.getElementById('qf'); if (!f) return;
        f.onsubmit = (e) => {
          e.preventDefault();
          Object.assign(mq, { unitPrice: +document.getElementById('qp').value, moq: +document.getElementById('qm').value, deliveryFee: +document.getElementById('qd').value, lead: +document.getElementById('ql').value, note: document.getElementById('qn').value, status: 'Submitted', at: new Date().toISOString() });
          if (r.status === 'Open') r.status = 'Quoted';
          if (r.mine) WM.notify('customer', `New quotation from ${me().name} for ${r.id}`, 'file', '#/c/rfq/' + r.id);
          WM.audit(D.demoUsers.vendor.name, 'Submitted quotation', r.id + ' @ ' + money(mq.unitPrice));
          WM.save(); WM.toast('Quotation sent to ' + esc(r.buyer.split(',')[0])); WM.render();
        };
      } };
  });
  WM.acts.declineRfq = (el) => { const r = S().rfqs.find(x => x.id === el.dataset.id); myQuote(r).status = 'Declined'; WM.save(); WM.toast('RFQ declined', 'info'); WM.go('#/v/rfqs'); };

  /* ======================== ORDERS ======================== */
  const NEXT = { Pending: ['Confirmed', 'Confirm order'], Confirmed: ['Processing', 'Start packing'], Processing: ['Dispatched', 'Mark as dispatched'], Dispatched: ['Delivered', 'Mark as delivered'] };
  WM.route('/v/orders', 'vendor', (p, q) => {
    const tab = q.tab || 'all';
    let list = myOrders();
    if (tab !== 'all') list = list.filter(o => o.status === tab);
    const cnt = (s) => myOrders().filter(o => o.status === s).length;
    return { nav: 'orders', title: 'Orders', html: `
      <div class="chips mb16">${['all', 'Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered', 'Cancelled'].map(t => `<a class="chip ${tab === t ? 'on' : ''}" href="#/v/orders?tab=${t}">${t === 'all' ? 'All' : t} (${t === 'all' ? myOrders().length : cnt(t)})</a>`).join('')}</div>
      <div class="card">${list.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Buyer</th><th>Items</th><th>Amount</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.map(o => `<tr class="click" data-act="go" data-href="#/v/order/${o.id}"><td><b>${o.id}</b><div class="xs muted">${WM.rel(o.createdAt)}</div></td><td>${esc(o.buyer)}</td><td class="small">${o.items.map(i => i.qty + ' × ' + esc(i.name)).join('<br>')}</td><td><b>${money(o.subtotal + o.deliveryFee)}</b></td><td class="small">${o.payment.method}<div class="xs muted">${o.payment.status}</div></td><td>${WM.status(o.status)}</td>
          <td class="right">${NEXT[o.status] && o.status !== 'Dispatched' ? `<button class="btn btn-primary btn-sm" data-act="advance" data-id="${o.id}">${NEXT[o.status][1]}</button>` : ''}</td></tr>`).join('')}
      </tbody></table></div>` : WM.empty('box', 'No orders in this list')}</div>` };
  });
  WM.route('/v/order/:id', 'vendor', (p) => {
    const o = myOrders().find(x => x.id === p.id); if (!o) return { html: WM.empty('box', 'Order not found') };
    const nx = NEXT[o.status];
    return { nav: 'orders', title: 'Order ' + o.id, html: `
      <div class="crumbs"><a href="#/v/orders">Orders</a> › <span>${o.id}</span></div>
      <div class="row between wrap mb16"><div class="row"><h2 style="margin:0">${o.id}</h2>${WM.status(o.status)}</div>
        <div class="row">${nx ? `<button class="btn btn-primary" data-act="advance" data-id="${o.id}">${I('check', 'sm')}${nx[1]}</button>` : ''}${o.status === 'Pending' ? `<button class="btn btn-outline" data-act="vCancel" data-id="${o.id}">Reject order</button>` : ''}<button class="btn btn-outline" data-act="receipt2" data-id="${o.id}">${I('download', 'sm')}Packing slip</button></div></div>
      ${o.status !== 'Cancelled' ? `<div class="card card-pad mb16">${WM.trackBar(o.status)}</div>` : ''}
      <div class="grid g-main-side">
        <div class="card"><div class="card-head"><h3>Items to supply</h3></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Product</th><th>Qty</th><th>Unit price</th><th class="right">Amount</th></tr></thead><tbody>
          ${o.items.map(i => `<tr><td><div class="row">${WM.img(i.img, '', 'class="thumb"')}<b>${esc(i.name)}</b></div></td><td>${i.qty}</td><td>${money(i.unitPrice)}</td><td class="right">${money(i.qty * i.unitPrice)}</td></tr>`).join('')}
          <tr><td colspan="3" class="right muted">Delivery fee</td><td class="right">${money(o.deliveryFee)}</td></tr><tr><td colspan="3" class="right muted">Platform commission (${RATE * 100}%)</td><td class="right">− ${money((o.subtotal + o.deliveryFee) * RATE)}</td></tr><tr><td colspan="3" class="right bold">You receive</td><td class="right bold">${money((o.subtotal + o.deliveryFee) * (1 - RATE))}</td></tr>
        </tbody></table></div></div>
        <div class="col gap16">
          <div class="card card-pad"><h3>Buyer & delivery</h3><dl class="kv"><dt>Buyer</dt><dd>${esc(o.buyer)}</dd><dt>Deliver to</dt><dd>${esc(o.deliverTo)}</dd><dt>Method</dt><dd>${o.delivery}</dd><dt>Payment</dt><dd>${o.payment.method} – ${o.payment.status}</dd>${o.rfq ? `<dt>From RFQ</dt><dd><a href="#/v/rfq/${o.rfq}">${o.rfq}</a></dd>` : ''}</dl>
            <div class="info-box mt16">${I('shield')}<span>Payment is held in escrow and released to your wallet when the buyer confirms delivery.</span></div></div>
          <div class="card card-pad"><h3>History</h3><div class="timeline">${o.timeline.slice().reverse().map(e => `<div class="ev"><b>${e.s === 'Pending' ? 'Order received' : e.s}</b><div class="small muted">${WM.dt(e.at)}</div></div>`).join('')}</div></div>
        </div></div>` };
  });
  WM.acts.advance = (el) => {
    const o = S().orders.find(x => x.id === el.dataset.id), nx = NEXT[o.status]; if (!nx) return;
    const doIt = (extra) => {
      o.status = nx[0]; o.timeline.push({ s: nx[0], at: new Date().toISOString() });
      if (nx[0] === 'Delivered') o.payment.status = 'Released to supplier';
      if (o.mine) WM.notify('customer', `Order ${o.id} is now ${nx[0].toLowerCase()}${extra ? ' – ' + extra : ''}`, nx[0] === 'Dispatched' ? 'truck' : 'box', '#/c/order/' + o.id);
      WM.audit(D.demoUsers.vendor.name, 'Updated order status', o.id + ' → ' + nx[0]);
      WM.save(); WM.closeModal(); WM.toast(`${o.id} marked as ${nx[0]}${o.mine ? ' – buyer notified' : ''}`); WM.render();
    };
    if (nx[0] === 'Dispatched') {
      WM.modal('Dispatch order ' + o.id, `<p class="muted">Add driver details so the buyer can track the delivery.</p><div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Driver name</label><input class="input" value="Alusine K."></div><div class="field"><label class="lbl">Driver phone</label><input class="input" value="+232 77 555 010"></div></div><div class="field"><label class="lbl">Vehicle number</label><input class="input" value="AFR 223"></div>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doDisp">${I('truck', 'sm')}Confirm dispatch</button>`);
      document.getElementById('doDisp').onclick = () => doIt('driver Alusine K. is on the way');
    } else doIt();
  };
  WM.acts.vCancel = (el) => { const o = S().orders.find(x => x.id === el.dataset.id); o.status = 'Cancelled'; o.timeline.push({ s: 'Cancelled', at: new Date().toISOString() }); if (o.mine) WM.notify('customer', `${me().name} could not accept order ${o.id}. You will be refunded.`, 'x', '#/c/order/' + o.id); WM.save(); WM.toast('Order rejected – buyer will be refunded', 'info'); WM.render(); };
  WM.acts.receipt2 = (el) => WM.acts.receipt(el);

  /* ======================== MESSAGES & NOTIFICATIONS ======================== */
  const vMsgs = (p) => { const th = S().threads.filter(t => t.supplierId === SID()); return { nav: 'messages', title: 'Messages', html: WM.chatView('vendor', th, p.tid), after: () => WM.chatBind('vendor', th, p.tid) }; };
  WM.route('/v/messages', 'vendor', vMsgs);
  WM.route('/v/messages/:tid', 'vendor', vMsgs);
  WM.route('/v/notifications', 'vendor', () => ({ nav: '', title: 'Notifications', html: WM.notifPage('vendor') }));

  /* ======================== WALLET & PAYOUTS ======================== */
  WM.route('/v/payouts', 'vendor', () => {
    const w = wallet(), pays = S().payouts.filter(p => p.supplierId === SID());
    const delivered = myOrders().filter(o => o.status === 'Delivered');
    return { nav: 'payouts', title: 'Wallet & payouts', html: `
      <div class="grid g4">
        <div class="card kpi o"><div class="ic">${I('wallet')}</div><div><div class="l">Available balance</div><div class="v">${money(w.available)}</div></div></div>
        <div class="card kpi b"><div class="ic">${I('lock')}</div><div><div class="l">In escrow (active orders)</div><div class="v">${money(w.escrow)}</div></div></div>
        <div class="card kpi"><div class="ic">${I('clock')}</div><div><div class="l">Payouts pending approval</div><div class="v">${money(w.pending)}</div></div></div>
        <div class="card kpi g"><div class="ic">${I('trend')}</div><div><div class="l">Lifetime earnings</div><div class="v">${money(w.lifetime)}</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="col gap16">
          <div class="card"><div class="card-head"><h3>Payout history</h3></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Reference</th><th>Date</th><th>Method</th><th>Account</th><th class="right">Amount</th><th>Status</th></tr></thead><tbody>
            ${pays.map(p => `<tr><td><b>${p.id}</b></td><td>${WM.date(p.at)}</td><td>${p.method}</td><td class="small">${p.account}</td><td class="right"><b>${money(p.amount)}</b></td><td>${WM.status(p.status)}</td></tr>`).join('')}</tbody></table></div></div>
          <div class="card"><div class="card-head"><h3>Earnings ledger</h3><span class="small muted">Commission ${RATE * 100}% per order</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Date</th><th class="right">Gross</th><th class="right">Commission</th><th class="right">Net</th></tr></thead><tbody>
            ${delivered.map(o => { const g = o.subtotal + o.deliveryFee; return `<tr><td>${o.id}</td><td>${WM.date(o.createdAt)}</td><td class="right">${money(g)}</td><td class="right muted">− ${money(g * RATE)}</td><td class="right"><b>${money(g * (1 - RATE))}</b></td></tr>`; }).join('')}<tr><td colspan="4" class="muted">Earlier earnings (before demo period)</td><td class="right"><b>${money(S().vendorEarlierEarnings)}</b></td></tr></tbody></table></div></div>
        </div>
        <form class="card card-pad" id="poForm" style="position:sticky;top:90px"><h3>Request a payout</h3>
          <div class="field"><label class="lbl">Amount</label><div class="input-group"><span class="addon">Le</span><input class="input" id="poAmt" type="number" max="${w.available}" value="${Math.min(10000, w.available)}"></div><div class="help">Available: ${money(w.available)}</div></div>
          <div class="field"><label class="lbl">Send to</label><select class="input" id="poMethod"><option>Orange Money</option><option>Afrimoney</option><option>Bank Transfer</option></select></div>
          <div class="field"><label class="lbl">Account / phone number</label><input class="input" id="poAcc" value="${me().phone}"></div>
          <div class="sim-banner mb16">${I('info', 'sm')}Admin approves payouts. Money transfer is simulated.</div>
          <button class="btn btn-primary btn-block btn-lg" ${w.available < 1 ? 'disabled' : ''}>Request payout</button></form>
      </div>`,
      after: () => {
        document.getElementById('poForm').onsubmit = (e) => {
          e.preventDefault(); const amt = +document.getElementById('poAmt').value;
          if (!amt || amt > w.available) return WM.toast('Enter an amount up to ' + money(w.available), 'warn');
          const id = 'PO-' + String(89 + S().payouts.length).padStart(4, '0');
          S().payouts.unshift({ id, supplierId: SID(), amount: amt, method: document.getElementById('poMethod').value, account: document.getElementById('poAcc').value, at: new Date().toISOString(), status: 'Pending' });
          WM.notify('admin', `Payout request ${id} from ${me().name} – ${money(amt)}`, 'wallet', '#/a/payouts');
          WM.audit(D.demoUsers.vendor.name, 'Requested payout', id + ' – ' + money(amt));
          WM.save(); WM.toast('Payout requested – waiting for admin approval'); WM.render();
        };
      } };
  });

  /* ======================== VERIFICATION & QR ======================== */
  WM.route('/v/verification', 'vendor', () => {
    const s = me(), v = S().verification;
    return { nav: 'verification', title: 'Verification & QR badge', html: `
      <div class="grid g-main-side">
        <div class="col gap16">
          <div class="card card-pad"><div class="row between wrap"><div class="row"><div class="kpi g" style="padding:0"><div class="ic">${I('shield', 'lg')}</div></div><div><h2 style="margin:0">${s.verified ? 'Your business is verified' : 'Verification in progress'}</h2><p class="muted" style="margin:0">${s.verified ? 'Verified on ' + WM.date(v.verifiedOn) + ' · renew yearly' : 'Our team is reviewing your documents'}</p></div></div>${WM.status(s.verified ? 'Verified' : 'Under review')}</div>
            <div class="timeline mt24"><div class="ev"><b>Documents submitted</b><div class="small muted">Business registration, ID and tax clearance</div></div><div class="ev"><b>Reviewed by SaloneSupply admin</b><div class="small muted">Details checked against OARG register</div></div><div class="ev"><b>Verified badge & QR code issued</b><div class="small muted">Shown on your profile, products and quotations</div></div></div></div>
          <div class="card card-pad"><h3>Your documents</h3>${v.docs.map(d => `<div class="doc"><div class="ic">${/\.pdf$/.test(d) ? 'PDF' : 'IMG'}</div><div class="grow"><b class="small">${esc(d)}</b><div class="xs muted">Approved</div></div><span class="pill green">${I('check', 'sm')}OK</span></div>`).join('')}
            <label class="upload mt16" style="display:block">${I('upload')} <b>Upload an additional or renewed document</b><input type="file" class="hide" id="vDoc"></label></div>
        </div>
        <div class="card card-pad center"><h3>Your QR verification badge</h3>${WM.qr(s.id + s.name)}<h3 class="mt16">${esc(s.name)}</h3>${WM.verified(s)}
          <p class="small muted mt8">Print and display this at your shop or warehouse. Buyers scan it with the SaloneSupply mobile app (future phase, FR-026) to confirm you are verified.</p>
          <button class="btn btn-outline btn-block" data-act="printQr">${I('download', 'sm')}Download / print badge</button></div>
      </div>`,
      after: () => { document.getElementById('vDoc').onchange = (e) => { const f = e.target.files[0]; if (!f) return; S().verification.docs.push(f.name); WM.notify('admin', `${me().name} uploaded a new verification document`, 'file', '#/a/vendors'); WM.save(); WM.toast('Document uploaded – sent to admin for review'); WM.render(); }; } };
  });
  WM.acts.printQr = () => { const s = me(); const w = window.open('', '_blank'); if (!w) return WM.toast('Please allow pop-ups', 'warn'); w.document.write(`<html><head><title>QR badge</title></head><body style="font-family:Segoe UI,Arial;text-align:center;padding:40px"><h2 style="color:#3B1670">SaloneSupply Verified Supplier</h2><div style="width:260px;margin:auto">${WM.qr(s.id + s.name).replace('class="qr"', 'style="width:260px;height:260px"')}</div><h1>${esc(s.name)}</h1><p>${esc(s.address)}</p><script>setTimeout(function(){print()},300)<\/script></body></html>`); w.document.close(); };

  /* ======================== ANALYTICS ======================== */
  WM.route('/v/analytics', 'vendor', () => {
    const ords = myOrders().filter(o => o.status !== 'Cancelled'), rfqs = myRfqs();
    const months = WM.months(6), sales = [52400, 61800, 58200, 70400, 76900, ords.reduce((a, o) => a + o.subtotal, 0)];
    const byProd = {}, byReg = {};
    ords.forEach(o => { o.items.forEach(i => byProd[i.name] = (byProd[i.name] || 0) + i.qty * i.unitPrice); const reg = (o.buyer.split(', ')[1] || 'Freetown'); byReg[reg] = (byReg[reg] || 0) + o.subtotal; });
    const quoted = rfqs.filter(r => myQuote(r).status !== 'Pending').length, won = rfqs.filter(r => myQuote(r).status === 'Accepted').length;
    const revs = S().reviews.filter(r => r.supplierId === SID());
    return { nav: 'analytics', title: 'Sales analytics', html: `
      <div class="grid g4">
        <div class="card kpi o"><div class="ic">${I('wallet')}</div><div><div class="l">Revenue (6 months)</div><div class="v">${money(sales.reduce((a, b) => a + b, 0))}</div></div></div>
        <div class="card kpi"><div class="ic">${I('box')}</div><div><div class="l">Orders</div><div class="v">${ords.length + 38}</div></div></div>
        <div class="card kpi b"><div class="ic">${I('file')}</div><div><div class="l">RFQ win rate</div><div class="v">${quoted ? Math.round(won / quoted * 100) : 0}%</div><div class="xs muted">${won} won of ${quoted} quoted</div></div></div>
        <div class="card kpi g"><div class="ic">${I('users')}</div><div><div class="l">Buyer regions</div><div class="v">${Object.keys(byReg).length}</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="card"><div class="card-head"><h3>Monthly revenue</h3></div><div class="card-body">${WM.lineChart(months, sales, { title: 'Monthly revenue' })}</div></div>
        <div class="card"><div class="card-head"><h3>Quotation funnel</h3></div><div class="card-body">${WM.hbars([['RFQs received', rfqs.length], ['Quotes sent', quoted], ['Quotes won', won]], false)}<p class="small muted">Answer RFQs quickly – buyers compare all quotes with the Smart Score.</p></div></div></div>
      <div class="grid g2 mt24">
        <div class="card"><div class="card-head"><h3>Top products by sales</h3></div><div class="card-body">${WM.hbars(Object.entries(byProd).sort((a, b) => b[1] - a[1]).slice(0, 6))}</div></div>
        <div class="card"><div class="card-head"><h3>Sales by buyer region</h3></div><div class="card-body">${WM.hbars(Object.entries(byReg).sort((a, b) => b[1] - a[1]))}<p class="small muted">Inter-regional sales: buyers outside ${me().region} account for most revenue.</p></div></div></div>
      <div class="card mt24"><div class="card-head"><h3>Latest reviews</h3><span>${WM.stars(me().rating)} <b>${me().rating}</b></span></div><div class="card-body">${revs.map(r => `<div class="mb16"><div class="row between"><b class="small">${esc(r.by)}</b>${WM.stars(r.stars)}</div><p class="small" style="margin:2px 0">${esc(r.text)}</p><span class="xs muted">${WM.date(r.date)}</span></div>`).join('')}</div></div>` };
  });

  /* ======================== BUSINESS PROFILE ======================== */
  WM.route('/v/profile', 'vendor', () => {
    const s = me();
    return { nav: 'profile', title: 'Business profile', html: `
      <form id="bp" class="grid g-main-side">
        <div class="card card-pad"><h3>Public business profile</h3>
          <div class="field"><label class="lbl">Business name</label><input class="input" name="name" value="${esc(s.name)}"></div>
          <div class="grid g2" style="gap:14px"><div class="field"><label class="lbl">Business type</label><select class="input" name="type">${D.businessTypes.map(t => `<option ${s.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
            <div class="field"><label class="lbl">Region</label><select class="input" name="region">${D.regions.map(r => `<option ${s.region === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div></div>
          <div class="field"><label class="lbl">Address</label><input class="input" name="address" value="${esc(s.address)}"></div>
          <div class="field"><label class="lbl">Phone</label><input class="input" name="phone" value="${esc(s.phone)}"></div>
          <div class="field"><label class="lbl">About your business</label><textarea class="input" name="about">${esc(s.about)}</textarea></div>
          <label class="lbl">Regions you deliver to</label><div class="chips mb16">${D.regions.map(r => `<button type="button" class="chip ${WM.dist(s.region, r) < 260 ? 'on' : ''}" onclick="this.classList.toggle('on')">${r}</button>`).join('')}</div>
          <button class="btn btn-primary">Save profile</button></div>
        <div class="col gap16"><div class="card card-pad center">${WM.sLogo(s, 'lg').replace('s-logo lg', 's-logo lg" style="margin:0 auto;background:' + s.color)}<h3 class="mt16">${esc(s.name)}</h3>${WM.verified(s)}<p class="small muted mt8">${WM.stars(s.rating)} ${s.rating} · ${s.reviews} reviews</p><a class="btn btn-outline btn-block" href="#/c/supplier/${s.id}">${I('eye', 'sm')}Preview public page</a></div>
          <div class="card card-pad"><h3>Opening hours</h3>${['Mon–Fri 8:00–18:00', 'Saturday 8:00–14:00', 'Sunday closed'].map(h => `<div class="small" style="padding:4px 0">${h}</div>`).join('')}</div></div>
      </form>`,
      after: () => { document.getElementById('bp').onsubmit = (e) => { e.preventDefault(); const f = e.target; Object.assign(s, { name: f.name.value, type: f.type.value, region: f.region.value, address: f.address.value, phone: f.phone.value, about: f.about.value }); WM.save(); WM.toast('Profile saved – buyers see the update immediately'); WM.render(); }; } };
  });
})(window.WM);
