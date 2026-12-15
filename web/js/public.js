/* =====================================================================
   SaloneSupply – PAGE FRAMES + PUBLIC PAGES
   (landing page, choose role, login, SMS code, register, reset password)
   ===================================================================== */
(function (WM) {
  const I = WM.icon, D = WM.DATA, esc = WM.esc;
  const S = () => WM.S();

  /* ---------------- PAGE FRAMES ---------------- */
  WM.publicShell = (html) => `
    <header class="pub-header"><div class="container">
      ${WM.logo()}
      <nav class="pub-nav">
        <a data-act="guest">Marketplace</a><a href="#/" data-act="scrollTo" data-id="how">How it works</a>
        <a href="#/" data-act="scrollTo" data-id="suppliers">For suppliers</a><a href="#/" data-act="scrollTo" data-id="regions">Regions</a>
      </nav>
      <div class="row"><a class="btn btn-ghost" href="#/login">Log in</a><a class="btn btn-primary" href="#/start">Get started</a></div>
    </div></header>
    ${html}
    <footer class="footer"><div class="container">
      <div><img src="images/brand/logo-white.svg" alt="SaloneSupply" style="height:40px;margin-bottom:14px">
        <p class="small">A digital inter-regional B2B marketplace and procurement decision-support system for SMEs in Sierra Leone.</p>
        <p class="xs">Frontend prototype – demo data only. Payments are simulated.</p></div>
      <div><h4>Buyers</h4><a data-act="guest">Browse marketplace</a><a href="#/register?role=customer">Create buyer account</a><a href="#/login?role=customer">Buyer login</a></div>
      <div><h4>Suppliers</h4><a href="#/register?role=vendor">Become a supplier</a><a href="#/login?role=vendor">Supplier login</a><a data-act="scrollTo" data-id="suppliers">Why sell here</a></div>
      <div><h4>Platform</h4><a href="#/admin-login">Admin login</a><a href="#/" data-act="scrollTo" data-id="how">How it works</a><a>Help &amp; support</a></div>
    </div><div class="bottom">© ${new Date().getFullYear()} SaloneSupply · Freetown · Bo · Kenema · Makeni · Port Loko · Kono</div></footer>`;

  WM.customerShell = (html, nav) => {
    const st = S(), u = D.demoUsers.customer;
    const navs = [['home', 'Home', 'home', '#/c/home'], ['browse', 'Marketplace', 'grid', '#/c/browse'], ['suppliers', 'Suppliers', 'store', '#/c/browse?view=suppliers'], ['rfqs', 'Quotations (RFQ)', 'file', '#/c/rfqs'], ['compare', 'Compare & Score', 'scale', '#/c/compare'], ['orders', 'Orders', 'box', '#/c/orders'], ['reports', 'Reports', 'chart', '#/c/reports']];
    const unreadMsgs = st.threads.filter(t => t.mine && t.unreadBuyer).length;
    const tray = st.compare.length && ['home', 'browse', 'suppliers'].includes(nav) ? `<div class="compare-tray">${I('scale')}<span><b>${st.compare.length}</b> offer${st.compare.length > 1 ? 's' : ''} selected</span><div class="row gap4">${st.compare.map(id => WM.img(WM.prod(id).img, '')).join('')}</div><a class="btn btn-primary btn-sm" href="#/c/compare">Compare now</a></div>` : '';
    const right = st.guest
      ? `<a class="btn btn-ghost" href="#/login?role=customer">Log in</a><a class="btn btn-primary" href="#/register?role=customer">Register</a>`
      : `<a class="icon-btn" href="#/c/messages" title="Messages">${I('msg')}${unreadMsgs ? `<span class="dot-count">${unreadMsgs}</span>` : ''}</a>
         <a class="icon-btn" href="#/c/notifications" title="Notifications">${I('bell')}<span class="dot-count" data-count="notif" ${WM.unread('customer') ? '' : 'style="display:none"'}>${WM.unread('customer')}</span></a>`;
    return `<header class="c-header">
      <div class="container c-top">
        ${WM.logo()}
        <form class="c-search" data-search>
          <input name="q" placeholder="Search products or suppliers… e.g. rice, cement, palm oil" value="${esc(WM.query().q || '')}">
          <select name="region"><option value="">All regions</option>${D.regions.map(r => `<option>${r}</option>`).join('')}</select>
          <button title="Search">${I('search')}</button>
        </form>
        <div class="c-actions">
          ${right}
          <a class="icon-btn" href="#/c/cart" title="Cart">${I('cart')}<span class="dot-count" data-count="cart" ${st.cart.length ? '' : 'style="display:none"'}>${st.cart.length}</span></a>
          ${st.guest ? '' : `<div class="dropdown"><button class="icon-btn" style="width:auto;padding:0 4px" data-act="menu"><div class="avatar sm">${u.initials}</div>${I('down', 'sm')}</button>
            <div class="menu"><div class="mh"><b>${u.name}</b><div class="small muted">${u.business}</div></div>
              <a href="#/c/profile">${I('user')}My business profile</a><a href="#/c/orders">${I('box')}My orders</a><a href="#/c/rfqs">${I('file')}My quotations</a>
              <a href="#/c/saved">${I('heart')}Saved suppliers</a><a href="#/c/reports">${I('chart')}Spending reports</a><a href="#/c/messages">${I('msg')}Messages</a>
              <button data-act="logout">${I('logout')}Log out</button></div></div>`}
        </div>
      </div>
      <nav class="c-nav"><div class="container">
        ${navs.map(n => `<a href="${n[3]}" class="${nav === n[0] ? 'on' : ''}">${I(n[2], 'sm')}${n[1]}</a>`).join('')}
        <span class="deliver">${I('pin', 'sm')}Deliver to <select data-region>${D.regions.map(r => `<option ${r === st.buyerRegion ? 'selected' : ''}>${r}</option>`).join('')}</select></span>
      </div></nav>
    </header>
    <main class="page"><div class="container">
      <form class="c-search mobile-search" data-search><input name="q" placeholder="Search products or suppliers…"><button>${I('search')}</button></form>
      ${html}
    </div></main>
    ${tray}
    <nav class="bottom-tabs">
      <a href="#/c/home" class="${nav === 'home' ? 'on' : ''}">${I('home')}Home</a>
      <a href="#/c/browse" class="${nav === 'browse' || nav === 'suppliers' ? 'on' : ''}">${I('search')}Search</a>
      <a href="#/c/compare" class="${nav === 'compare' ? 'on' : ''}">${I('scale')}Compare</a>
      <a href="#/c/orders" class="${nav === 'orders' ? 'on' : ''}">${I('box')}Orders</a>
      <a href="#/c/profile" class="${nav === 'profile' ? 'on' : ''}">${I('user')}Profile</a>
    </nav>`;
  };

  function dashShell(role, items, html, nav, title) {
    const who = role === 'vendor' ? D.demoUsers.vendor : D.demoUsers.admin;
    const sub = role === 'vendor' ? WM.sup(who.supplierId).name : who.role;
    return `<div class="dash">
      <aside class="sidebar">
        ${WM.logo(true)}
        <div class="side-role"><div class="avatar sm">${who.initials}</div><div><b>${who.name}</b><span>${esc(sub)}</span></div></div>
        <nav class="side-nav">${items.map(it => it.grp ? `<div class="grp">${it.grp}</div>` : `<a href="${it[3]}" class="${nav === it[0] ? 'on' : ''}">${I(it[2])}${it[1]}${it[4] ? `<span class="cnt">${it[4]}</span>` : ''}</a>`).join('')}</nav>
        <div class="side-foot side-nav"><a data-act="logout">${I('logout')}Log out</a></div>
      </aside>
      <div class="dash-main">
        <div class="topbar">
          <button class="icon-btn menu-toggle" data-act="sidebar">${I('menu')}</button>
          <h1>${title}</h1>
          ${role === 'vendor' ? `<a class="btn btn-outline btn-sm" href="#/c/supplier/${who.supplierId}" title="See your store as buyers see it">${I('eye', 'sm')}<span class="hide-sm">View my store</span></a>` : ''}
          <a class="icon-btn" href="#/${role[0]}/notifications" title="Notifications">${I('bell')}<span class="dot-count" ${WM.unread(role) ? '' : 'style="display:none"'}>${WM.unread(role)}</span></a>
          <div class="avatar sm">${who.initials}</div>
        </div>
        <div class="dash-content">${html}</div>
      </div></div>`;
  }
  WM.vendorShell = (html, nav, title) => {
    const st = S(), sid = D.demoUsers.vendor.supplierId;
    const newRfq = st.rfqs.filter(r => r.quotes.some(q => q.supplierId === sid && q.status === 'Pending')).length;
    const newOrd = st.orders.filter(o => o.supplierId === sid && o.status === 'Pending').length;
    const unread = st.threads.filter(t => t.supplierId === sid && t.unreadVendor).length;
    return dashShell('vendor', [
      { grp: 'Overview' }, ['dashboard', 'Dashboard', 'home', '#/v/dashboard'], ['analytics', 'Sales analytics', 'chart', '#/v/analytics'],
      { grp: 'Catalogue' }, ['products', 'My products', 'box', '#/v/products'], ['inventory', 'Inventory & stock', 'layers', '#/v/inventory'],
      { grp: 'Sales' }, ['rfqs', 'Quotation requests', 'file', '#/v/rfqs', newRfq || ''], ['orders', 'Orders', 'truck', '#/v/orders', newOrd || ''], ['messages', 'Messages', 'msg', '#/v/messages', unread || ''],
      { grp: 'Account' }, ['payouts', 'Wallet & payouts', 'wallet', '#/v/payouts'], ['verification', 'Verification & QR', 'shield', '#/v/verification'], ['profile', 'Business profile', 'store', '#/v/profile']
    ], html, nav, title);
  };
  WM.adminShell = (html, nav, title) => {
    const st = S();
    const apps = st.applications.filter(a => a.status === 'Pending').length;
    const pays = st.payouts.filter(p => p.status === 'Pending').length;
    const disp = st.disputes.filter(d => d.status === 'Open').length + st.flagged.filter(f => f.status === 'Open').length;
    return dashShell('admin', [
      { grp: 'Overview' }, ['dashboard', 'Dashboard', 'home', '#/a/dashboard'],
      { grp: 'Governance' }, ['vendors', 'Vendor approvals', 'shield', '#/a/vendors', apps || ''], ['users', 'Users', 'users', '#/a/users'], ['orders', 'All orders', 'box', '#/a/orders'], ['disputes', 'Disputes & moderation', 'flag', '#/a/disputes', disp || ''],
      { grp: 'Content' }, ['banners', 'Promotional banners', 'image', '#/a/banners'], ['categories', 'Categories & settings', 'settings', '#/a/categories'],
      { grp: 'Finance' }, ['commissions', 'Commissions', 'percent', '#/a/commissions'], ['payouts', 'Payout approvals', 'wallet', '#/a/payouts', pays || ''], ['finance', 'Financial reports', 'chart', '#/a/finance'], ['audit', 'Audit logs', 'log', '#/a/audit']
    ], html, nav, title);
  };
  WM.refreshHeader = () => {
    document.querySelectorAll('[data-count="cart"]').forEach(el => { el.textContent = S().cart.length; el.style.display = S().cart.length ? '' : 'none'; });
    const tr = document.querySelector('.compare-tray'); if (tr && !S().compare.length) tr.remove();
  };
  // header search + region selector
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-search]'); if (!f) return;
    e.preventDefault();
    if (!location.hash.startsWith('#/c/')) { S().guest = true; WM.save(); }
    const q = f.q.value.trim(), r = f.region ? f.region.value : '';
    WM.go('#/c/browse?' + (q ? 'q=' + encodeURIComponent(q) : '') + (r ? '&region=' + encodeURIComponent(r) : ''));
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-region]')) { S().buyerRegion = e.target.value; WM.save(); WM.toast('Delivery region set to ' + e.target.value + ' – distances updated', 'info'); WM.render(); }
  });
  WM.acts.guest = () => { S().guest = true; S().role = 'customer'; WM.save(); WM.go('#/c/home'); };
  WM.acts.scrollTo = (el) => { if (location.hash.replace('#', '') !== '/' && location.hash !== '') { WM.go('#/'); setTimeout(() => go(), 80); } else go(); function go() { const t = document.getElementById(el.dataset.id); if (t) t.scrollIntoView({ behavior: 'smooth' }); } };

  /* Asks guests to log in before buying / requesting quotes */
  WM.requireLogin = (then) => {
    if (!S().guest) return then();
    WM.modal('Log in to continue', `<p>You are browsing as a guest. To place orders, request quotations or message suppliers you need a free buyer account.</p>
      <div class="demo-note">${I('info', 'sm')}<span>Demo: no real account is needed – click "Continue as demo buyer".</span></div>`,
      `<a class="btn btn-outline" href="#/register?role=customer">Create account</a><button class="btn btn-primary" id="asDemo">Continue as demo buyer</button>`);
    document.getElementById('asDemo').onclick = () => { S().guest = false; WM.save(); WM.closeModal(); WM.toast('Logged in as ' + D.demoUsers.customer.name); then(); WM.render(); };
  };

  /* ---------------- PRESENTER / DEMO SWITCHER ---------------- */
  let presHidden = false;
  WM.renderPresenter = () => {
    let el = document.querySelector('.presenter');
    if (!el) { el = document.createElement('div'); el.className = 'presenter'; document.body.appendChild(el); }
    el.style.display = presHidden ? 'none' : '';
    const r = S().role, h = location.hash;
    const cur = h.startsWith('#/c/') ? 'customer' : h.startsWith('#/v/') ? 'vendor' : h.startsWith('#/a/') ? 'admin' : 'public';
    const label = { public: 'Public website', customer: 'Customer (Buyer)', vendor: 'Vendor (Supplier)', admin: 'Administrator' }[cur];
    const opt = (k, ic, t, s, href) => `<button class="opt ${cur === k ? 'on' : ''}" data-pgo="${href}"><span class="ic">${I(ic)}</span><span><b>${t}</b><br><span class="xs muted">${s}</span></span></button>`;
    el.innerHTML = `<button data-ptoggle title="Demo switcher (press D to hide/show)"><i></i><span>Demo<span class="pl"> view: ${label}</span></span>${I('down', 'sm')}</button>
      <div class="panel"><div class="ph"><b>Presentation switcher</b><div class="xs muted">Jump between the 3 user types without logging in/out.</div></div>
        ${opt('public', 'globe', 'Public website', 'Landing page, login & registration', '#/')}
        ${opt('customer', 'cart', 'Customer – SME Buyer', D.demoUsers.customer.name + ' · ' + D.demoUsers.customer.business, '#/c/home')}
        ${opt('vendor', 'store', 'Vendor – Supplier', D.demoUsers.vendor.name + ' · Kambia Agro Ltd', '#/v/dashboard')}
        ${opt('admin', 'shield', 'Administrator', D.demoUsers.admin.name + ' · Super Admin', '#/a/dashboard')}
        <hr style="margin:6px 0">
        <button class="opt" data-preset><span class="ic">${I('refresh')}</span><span><b>Reset demo data</b><br><span class="xs muted">Start the presentation fresh</span></span></button>
        <button class="opt" data-phide><span class="ic">${I('eye')}</span><span><b>Hide this button</b><br><span class="xs muted">Press the D key to bring it back</span></span></button>
      </div>`;
    el.querySelector('[data-ptoggle]').onclick = (e) => { e.stopPropagation(); el.classList.toggle('open'); };
    el.querySelectorAll('[data-pgo]').forEach(b => b.onclick = () => { el.classList.remove('open'); if (b.dataset.pgo === '#/c/home') { S().guest = false; WM.save(); } WM.go(b.dataset.pgo); });
    el.querySelector('[data-preset]').onclick = () => { el.classList.remove('open'); WM.modal('Reset demo data?', '<p>This puts every product, order, quotation and message back to how it was at the start. Use it before your presentation.</p>', '<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doReset">Yes, reset</button>'); document.getElementById('doReset').onclick = () => { WM.reset(); WM.closeModal(); WM.toast('Demo data reset'); WM.go('#/'); }; };
    el.querySelector('[data-phide]').onclick = () => { presHidden = true; el.style.display = 'none'; WM.toast('Switcher hidden – press D to show it again', 'info'); };
  };
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'd' || e.key === 'D') && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { presHidden = !presHidden; WM.renderPresenter(); }
    if (e.key === 'Escape') WM.closeModal();
  });

  /* ---------------- LANDING PAGE ---------------- */
  WM.route('/', 'public', () => {
    const st = S(), prods = ['p1', 'p8', 'p31', 'p27'].map(WM.prod);
    const nSup = st.suppliers.length, nVer = st.suppliers.filter(s => s.verified).length;
    return { title: 'Home', html: `
    <section class="hero"><div class="container">
      <div>
        <span class="pill orange" style="background:rgba(255,255,255,.14);color:#FFD2AE">${I('zap', 'sm')} Built for SMEs in Sierra Leone</span>
        <h1 class="mt16">Find trusted suppliers <span>across every region</span> – compare, then buy with confidence.</h1>
        <p class="lead">SaloneSupply connects shops, restaurants and contractors with verified wholesalers in Freetown, Bo, Kenema, Makeni and beyond. Request quotes from many suppliers at once and let our Smart Score rank them for you.</p>
        <form class="hero-search" data-search><input name="q" placeholder="What do you need? e.g. rice, cement, palm oil"><select name="region"><option value="">Any region</option>${D.regions.map(r => `<option>${r}</option>`).join('')}</select><button class="btn btn-primary">${I('search', 'sm')}Search</button></form>
        <div class="row wrap small" style="color:#d9cdee">Popular: ${['rice', 'cement', 'palm oil', 'sugar', 'fertilizer'].map(q => `<a style="color:#fff;text-decoration:underline" data-act="guestSearch" data-q="${q}">${q}</a>`).join(' · ')}</div>
        <div class="hero-stats"><div><b>${nVer}+</b><span>Verified suppliers</span></div><div><b>${D.regions.length}</b><span>Regions covered</span></div><div><b>${st.products.length}+</b><span>Wholesale products</span></div><div><b>5</b><span>Decision criteria</span></div></div>
      </div>
      <div class="hero-visual">
        <div class="float-card" style="top:10px;left:10px;transform:rotate(-3deg)">${WM.img('rice-50', 'Rice')}<div class="mt8 bold">Parboiled Rice (50kg)</div><div class="small muted">Kambia Agro Ltd · Makeni</div><div class="price" style="font-size:18px">Le 850 <small>/ bag</small></div></div>
        <div class="float-card" style="top:150px;right:0;width:270px"><div class="small muted mb8">Smart Supplier Score</div>
          ${[['Kambia Agro Ltd', 92], ['Sewa Valley Rice Mills', 85], ['Freetown Wholesale Depot', 78]].map((r, i) => `<div class="row mb8"><div class="score-ring" style="--v:${r[1]};width:44px;height:44px"><span style="font-size:12px">${r[1]}%</span></div><div class="grow"><b class="small">#${i + 1} ${r[0]}</b><div class="bar mt8"><i style="width:${r[1]}%"></i></div></div></div>`).join('')}</div>
        <div class="float-card" style="bottom:0;left:60px;width:240px"><div class="row"><div class="avatar sm" style="background:var(--green)">${I('check', 'sm')}</div><div><b class="small">3 quotes received</b><div class="xs muted">RFQ-1042 · 100 bags rice</div></div></div></div>
      </div>
    </div></section>
    <div class="trust-bar"><div class="container">
      <div>${I('shield')}Verified suppliers & QR badges</div><div>${I('file')}One request, many quotations</div><div>${I('scale')}Side-by-side Smart Score</div><div>${I('phone')}Orange Money & Afrimoney (coming)</div>
    </div></div>
    <div class="container">
      <section class="section" id="how" style="padding-top:30px"><div class="center mb24"><span class="pill">How it works</span><h2 class="mt8">From searching to delivery in 4 simple steps</h2><p class="muted">No more calling ten suppliers one by one or travelling to check prices.</p></div>
        <div class="grid g4 steps">${[['search', 'Search across regions', 'Filter by product, category, region, rating and stock to find suppliers anywhere in Sierra Leone.'], ['file', 'Request quotations', 'Send one Request for Quotation (RFQ) to several suppliers at once and receive their best prices.'], ['scale', 'Compare with Smart Score', 'Set what matters to you – price, distance, stock, MOQ, rating – and see suppliers ranked 0–100%.'], ['truck', 'Order, pay & track', 'Turn the best quote into a purchase order, pay by mobile money and track delivery to your shop.']].map((s, i) => `<div class="card step"><div class="num">${i + 1}</div><h3>${s[1]}</h3><p class="muted small">${s[2]}</p></div>`).join('')}</div></section>
      <section class="section" id="suppliers"><div class="grid g2">
        <div class="card feature"><div class="ico">${I('cart', 'lg')}</div><h2>For SME buyers</h2><p class="muted">Shops, supermarkets, restaurants, contractors and agro-dealers.</p>
          <ul class="col gap8" style="padding-left:0;list-style:none">${['Discover suppliers outside your town', 'Compare prices, MOQ and delivery in one table', 'Objective ranking with the Smart Supplier Score', 'Track orders and spending history'].map(t => `<li class="row">${I('check', 'sm')}${t}</li>`).join('')}</ul>
          <div class="row mt16"><a class="btn btn-primary" href="#/register?role=customer">Create buyer account</a><a class="btn btn-ghost" data-act="guest">Browse first ${I('right', 'sm')}</a></div></div>
        <div class="card feature p"><div class="ico">${I('store', 'lg')}</div><h2>For suppliers</h2><p class="muted">Wholesalers, distributors, manufacturers and cooperatives.</p>
          <ul class="col gap8" style="padding-left:0;list-style:none">${['Reach buyers in every region, not just your town', 'Receive and answer quotation requests online', 'Get a Verified badge and QR code buyers can trust', 'See sales analytics and request payouts'].map(t => `<li class="row">${I('check', 'sm')}${t}</li>`).join('')}</ul>
          <div class="row mt16"><a class="btn btn-purple" href="#/register?role=vendor">Register your business</a><a class="btn btn-ghost" href="#/login?role=vendor">Supplier login ${I('right', 'sm')}</a></div></div>
      </div></section>
      <section class="section" id="regions"><div class="section-title"><div><h2>Shop by region</h2><p class="muted mt0" style="margin:0">Bridging supply gaps between provinces</p></div></div>
        <div class="grid g3">${D.regions.map(r => { const n = st.suppliers.filter(s => s.region === r).length; return `<div class="region-card" data-act="guestRegion" data-r="${r}">${I('pin', 'bg')}<span class="small" style="opacity:.85">${n} supplier${n === 1 ? '' : 's'}</span><h3>${r}</h3></div>`; }).join('')}</div></section>
      <section class="section"><div class="section-title"><h2>Popular wholesale products</h2><a data-act="guest">View all ${I('right', 'sm')}</a></div>
        <div class="grid g4">${prods.map(p => WM.productCard(p)).join('')}</div></section>
      <section class="section"><div class="cta-band"><div><h2>Are you a supplier? Reach buyers across Sierra Leone.</h2><p style="margin:0;color:#fff3e8">Free registration · Verified badge · Online quotations and orders</p></div><a class="btn btn-white btn-lg" href="#/register?role=vendor">Become a supplier ${I('right')}</a></div></section>
    </div>` };
  });
  WM.acts.guestSearch = (el) => { S().guest = true; WM.save(); WM.go('#/c/browse?q=' + encodeURIComponent(el.dataset.q)); };
  WM.acts.guestRegion = (el) => { S().guest = true; WM.save(); WM.go('#/c/browse?region=' + encodeURIComponent(el.dataset.r)); };

  /* ---------------- AUTH LAYOUT ---------------- */
  const authPage = (inner, side) => `<div class="auth-wrap">
    <div class="auth-side">${WM.logo(true)}
      <div><h2>${side && side.h || 'One market for every region of Salone.'}</h2>
      <ul style="list-style:none;padding:0">${(side && side.li || ['Verified wholesalers in Freetown, Bo, Kenema & Makeni', 'Request quotes from many suppliers at once', 'Smart Score ranks suppliers by what matters to you', 'Login with email, phone or SMS code']).map(t => `<li>${I('check')}${t}</li>`).join('')}</ul></div>
      <p class="small" style="color:#cdbfe6">Prototype for presentation – no real data is stored.</p></div>
    <div class="auth-main"><div class="auth-box">${inner}</div></div></div>`;
  const roleHome = { customer: '#/c/home', vendor: '#/v/dashboard', admin: '#/a/dashboard' };
  const login = (role) => { S().guest = false; S().role = role; WM.save(); WM.go(roleHome[role]); setTimeout(() => WM.toast('Welcome back, ' + D.demoUsers[role].name.split(' ')[0] + '!'), 150); };

  WM.route('/start', 'public', () => ({ bare: true, title: 'Get started', html: authPage(`
    <a href="#/" class="small muted">${I('left', 'sm')} Back to home</a>
    <h1 class="mt16">Join SaloneSupply</h1><p class="muted">How will you use the platform?</p>
    <div class="role-choice">
      <button class="role-opt on" data-role="customer"><div class="ico">${I('cart')}</div><b>I want to buy</b><div class="small muted">SME buyer – shop, restaurant, contractor</div></button>
      <button class="role-opt" data-role="vendor"><div class="ico">${I('store')}</div><b>I want to sell</b><div class="small muted">Supplier – wholesaler, distributor, producer</div></button>
    </div>
    <button class="btn btn-primary btn-block btn-lg" id="cont">Continue ${I('right')}</button>
    <p class="center mt16 small">Already have an account? <a id="toLogin">Log in</a></p>`),
    after: () => {
      let role = 'customer';
      document.querySelectorAll('.role-opt').forEach(b => b.onclick = () => { document.querySelectorAll('.role-opt').forEach(x => x.classList.remove('on')); b.classList.add('on'); role = b.dataset.role; });
      document.getElementById('cont').onclick = () => WM.go('#/register?role=' + role);
      document.getElementById('toLogin').onclick = () => WM.go('#/login?role=' + role);
    } }));

  WM.route('/login', 'public', (p, q) => {
    const role = q.role === 'vendor' ? 'vendor' : 'customer';
    return { bare: true, title: 'Log in', html: authPage(`
      <a href="#/" class="small muted">${I('left', 'sm')} Back to home</a>
      <h1 class="mt16">Welcome back</h1><p class="muted">Log in to your SaloneSupply account</p>
      <div class="role-choice" style="margin:14px 0">
        <button class="role-opt ${role === 'customer' ? 'on' : ''}" data-role="customer" style="padding:12px"><b>${I('cart', 'sm')} Customer</b><div class="xs muted">SME buyer</div></button>
        <button class="role-opt ${role === 'vendor' ? 'on' : ''}" data-role="vendor" style="padding:12px"><b>${I('store', 'sm')} Vendor</b><div class="xs muted">Supplier</div></button>
      </div>
      <div class="tabs"><button class="on" data-tab="pw">Email / phone & password</button><button data-tab="otp">SMS code (OTP)</button></div>
      <form id="lf">
        <div data-pane="pw"><div class="field"><label class="lbl">Email or phone number</label><input class="input" placeholder="${D.demoUsers[role].email}"></div>
          <div class="field"><div class="row between"><label class="lbl">Password</label><a class="small" href="#/forgot">Forgot password?</a></div><input class="input" type="password" placeholder="••••••••"></div>
          <label class="check mb16"><input type="checkbox" checked> Keep me logged in</label></div>
        <div data-pane="otp" class="hide"><div class="field"><label class="lbl">Phone number</label><div class="input-group"><span class="addon">+232</span><input class="input" placeholder="76 123 456"></div><div class="help">We'll text you a 6-digit code. Good for traders without email.</div></div></div>
        <button class="btn btn-primary btn-block btn-lg" id="lbtn">Log in</button>
      </form>
      <div class="demo-note mt16">${I('info', 'sm')}<span>Demo mode: you can leave the fields empty – any details will log you in.</span></div>
      <p class="center mt16 small">New to SaloneSupply? <a href="#/register?role=${role}">Create an account</a> · <a href="#/admin-login">Admin</a></p>`),
      after: () => {
        let r = role, tab = 'pw';
        document.querySelectorAll('.role-opt').forEach(b => b.onclick = (e) => { e.preventDefault(); document.querySelectorAll('.role-opt').forEach(x => x.classList.remove('on')); b.classList.add('on'); r = b.dataset.role; });
        document.querySelectorAll('[data-tab]').forEach(b => b.onclick = (e) => { e.preventDefault(); tab = b.dataset.tab; document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b)); document.querySelectorAll('[data-pane]').forEach(x => x.classList.toggle('hide', x.dataset.pane !== tab)); document.getElementById('lbtn').textContent = tab === 'otp' ? 'Send SMS code' : 'Log in'; });
        document.getElementById('lf').onsubmit = (e) => { e.preventDefault(); if (tab === 'otp') WM.go('#/otp?role=' + r + '&next=login'); else login(r); };
      } };
  });

  WM.route('/otp', 'public', (p, q) => {
    const role = q.role || 'customer';
    return { bare: true, title: 'Verify code', html: authPage(`
      <a href="#/login?role=${role}" class="small muted">${I('left', 'sm')} Back</a>
      <div class="ico mt16" style="width:60px;height:60px;border-radius:16px;background:var(--o100);color:var(--o600);display:flex;align-items:center;justify-content:center">${I('phone', 'lg')}</div>
      <h1 class="mt16">Enter the 6-digit code</h1><p class="muted">We sent an SMS code to <b>+232 76 ••• 456</b>.</p>
      <form id="of"><div class="otp">${[0, 1, 2, 3, 4, 5].map(() => `<input maxlength="1" inputmode="numeric">`).join('')}</div>
      <button class="btn btn-primary btn-block btn-lg">Verify & continue</button></form>
      <p class="center mt16 small muted" id="resend">Resend code in <b>30</b>s</p>
      <div class="demo-note mt16">${I('info', 'sm')}<span>Demo: type any 6 numbers (e.g. 123456) or just press Verify.</span></div>`),
      after: () => {
        const ins = [...document.querySelectorAll('.otp input')];
        ins[0].focus();
        ins.forEach((inp, i) => { inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); if (inp.value && ins[i + 1]) ins[i + 1].focus(); }; inp.onkeydown = (e) => { if (e.key === 'Backspace' && !inp.value && ins[i - 1]) ins[i - 1].focus(); }; });
        let t = 30; const rs = document.getElementById('resend');
        const iv = setInterval(() => { if (!document.body.contains(rs)) return clearInterval(iv); t--; if (t <= 0) { clearInterval(iv); rs.innerHTML = '<a>Resend code</a>'; rs.onclick = () => WM.toast('A new code has been sent', 'info'); } else rs.querySelector('b').textContent = t; }, 1000);
        document.getElementById('of').onsubmit = (e) => {
          e.preventDefault();
          if (q.next === 'registered') { S().guest = false; S().role = 'customer'; WM.save(); WM.go('#/c/home'); setTimeout(() => WM.toast('Phone verified – your buyer account is ready!'), 150); }
          else if (q.next === 'vendor') WM.go('#/vendor-submitted');
          else login(role);
        };
      } };
  });

  WM.route('/register', 'public', (p, q) => {
    if (q.role === 'vendor') return vendorRegister(+q.step || 1);
    return { bare: true, title: 'Create buyer account', html: authPage(`
      <a href="#/start" class="small muted">${I('left', 'sm')} Back</a>
      <h1 class="mt16">Create your buyer account</h1><p class="muted">Free for SMEs. Takes about 1 minute.</p>
      <form id="rf">
        <div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Your full name</label><input class="input" placeholder="Aminata Kamara"></div>
        <div class="field"><label class="lbl">Business name</label><input class="input" placeholder="Kamara General Store"></div></div>
        <div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Business type</label><select class="input"><option>Retail shop</option><option>Supermarket</option><option>Restaurant / Hotel</option><option>Contractor / Builder</option><option>Agro-dealer</option><option>Other</option></select></div>
        <div class="field"><label class="lbl">Your region</label><select class="input">${D.regions.map(r => `<option>${r}</option>`).join('')}</select></div></div>
        <div class="field"><label class="lbl">Phone number</label><div class="input-group"><span class="addon">+232</span><input class="input" placeholder="76 123 456"></div></div>
        <div class="field"><label class="lbl">Email (optional)</label><input class="input" placeholder="you@business.sl"></div>
        <div class="field"><label class="lbl">Password</label><input class="input" type="password" placeholder="At least 8 characters"></div>
        <label class="check mb16"><input type="checkbox" checked> I agree to the Terms of Use and Privacy Policy</label>
        <button class="btn btn-primary btn-block btn-lg">Create account</button>
      </form>
      <p class="center mt16 small">Already registered? <a href="#/login?role=customer">Log in</a> · Selling? <a href="#/register?role=vendor">Register as supplier</a></p>`),
      after: () => { document.getElementById('rf').onsubmit = (e) => { e.preventDefault(); WM.go('#/otp?role=customer&next=registered'); }; } };
  });

  function vendorRegister(step) {
    const steps = `<div class="stepper">${[1, 2, 3].map(i => `<div class="${i <= step ? 'on' : ''}"></div>`).join('')}</div>`;
    const titles = ['Business details', 'Owner & login details', 'Verification documents'];
    let body = '';
    if (step === 1) body = `
      <div class="field"><label class="lbl">Business name</label><input class="input" placeholder="e.g. Kambia Agro Ltd"></div>
      <div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Business type</label><select class="input">${D.businessTypes.map(t => `<option>${t}</option>`).join('')}</select></div>
      <div class="field"><label class="lbl">Region</label><select class="input">${D.regions.map(r => `<option>${r}</option>`).join('')}</select></div></div>
      <div class="field"><label class="lbl">Business address</label><input class="input" placeholder="Street, town"></div>
      <label class="lbl">What do you sell?</label><div class="chips mb16">${D.categories.map((c, i) => `<button type="button" class="chip ${i < 2 ? 'on' : ''}" onclick="this.classList.toggle('on')">${c.name}</button>`).join('')}</div>`;
    if (step === 2) body = `
      <div class="field"><label class="lbl">Owner / manager full name</label><input class="input" placeholder="Mohamed Sesay"></div>
      <div class="field"><label class="lbl">Business phone</label><div class="input-group"><span class="addon">+232</span><input class="input" placeholder="76 410 220"></div></div>
      <div class="field"><label class="lbl">Email</label><input class="input" placeholder="sales@yourbusiness.sl"></div>
      <div class="field"><label class="lbl">Password</label><input class="input" type="password" placeholder="At least 8 characters"></div>`;
    if (step === 3) body = `
      <p class="small muted">Upload documents so our team can verify your business. Verified suppliers get a green badge and a QR code.</p>
      ${['Business Registration Certificate (OARG)', 'National ID / Passport of owner', 'NRA Tax Clearance (optional)'].map((d, i) => `<label class="upload mb8" style="display:block;text-align:left;padding:14px"><input type="file" class="hide" data-doc="${i}"><span class="row">${I('upload')}<span class="grow"><b>${d}</b><br><span class="xs muted" data-docname="${i}">PDF or photo · click to choose file</span></span></span></label>`).join('')}
      <label class="check mt8 mb16"><input type="checkbox" checked> I confirm the information is true</label>`;
    return { bare: true, title: 'Register as supplier', html: authPage(`
      <a href="${step === 1 ? '#/start' : '#/register?role=vendor&step=' + (step - 1)}" class="small muted">${I('left', 'sm')} Back</a>
      <h1 class="mt16">Register your business</h1><p class="muted">Step ${step} of 3 · ${titles[step - 1]}</p>${steps}
      <form id="vf">${body}<button class="btn btn-purple btn-block btn-lg">${step < 3 ? 'Continue' : 'Submit for verification'} ${I('right')}</button></form>
      <p class="center mt16 small">Already a supplier? <a href="#/login?role=vendor">Log in</a></p>`, { h: 'Sell to businesses in every region.', li: ['Free supplier profile and product catalogue', 'Receive quotation requests (RFQs) online', 'Verified badge + QR code builds buyer trust', 'Sales analytics and mobile-money payouts'] }),
      after: () => {
        document.querySelectorAll('[data-doc]').forEach(inp => inp.onchange = () => { const f = inp.files[0]; if (f) document.querySelector(`[data-docname="${inp.dataset.doc}"]`).innerHTML = `<span style="color:var(--green)">✓ ${esc(f.name)}</span>`; });
        document.getElementById('vf').onsubmit = (e) => { e.preventDefault(); WM.go(step < 3 ? '#/register?role=vendor&step=' + (step + 1) : '#/otp?role=vendor&next=vendor'); };
      } };
  }

  WM.route('/vendor-submitted', 'public', () => ({ bare: true, title: 'Application submitted', html: authPage(`
    <div class="success-ic">${I('check')}</div>
    <h1 class="center">Application submitted!</h1>
    <p class="center muted">Thank you. Our team will review your documents within <b>24–48 hours</b>. You'll get an SMS when your account is approved.</p>
    <div class="card card-pad mt16"><div class="timeline">
      <div class="ev"><b>Application received</b><div class="small muted">Just now</div></div>
      <div class="ev"><b>Admin reviews documents</b><div class="small muted">Usually within 24–48 hours</div></div>
      <div class="ev"><b>Verified badge & QR code issued</b><div class="small muted">Start receiving orders and RFQs</div></div></div></div>
    <a class="btn btn-purple btn-block btn-lg mt16" href="#/v/dashboard">Continue to vendor dashboard (demo)</a>
    <a class="btn btn-ghost btn-block mt8" href="#/a/vendors">See how the admin approves it ${I('right', 'sm')}</a>`) }));

  WM.route('/forgot', 'public', (p, q) => ({ bare: true, title: 'Reset password', html: authPage(q.sent ? `
    <div class="success-ic">${I('mail')}</div><h1 class="center">Check your phone or email</h1>
    <p class="center muted">We sent a reset code / link. Enter it on the next screen to choose a new password.</p>
    <a class="btn btn-primary btn-block btn-lg" href="#/reset">Enter new password</a>` : `
    <a href="#/login" class="small muted">${I('left', 'sm')} Back to login</a>
    <h1 class="mt16">Forgot your password?</h1><p class="muted">Enter your email or phone number and we'll send you a reset code.</p>
    <form id="ff"><div class="field"><label class="lbl">Email or phone</label><input class="input" placeholder="you@business.sl or 76 123 456"></div><button class="btn btn-primary btn-block btn-lg">Send reset code</button></form>`),
    after: () => { const f = document.getElementById('ff'); if (f) f.onsubmit = (e) => { e.preventDefault(); WM.go('#/forgot?sent=1'); }; } }));
  WM.route('/reset', 'public', () => ({ bare: true, title: 'New password', html: authPage(`
    <h1>Choose a new password</h1><p class="muted">Use at least 8 characters with a number.</p>
    <form id="nf"><div class="field"><label class="lbl">Reset code</label><input class="input" placeholder="6-digit code"></div>
    <div class="field"><label class="lbl">New password</label><input class="input" type="password"></div>
    <div class="field"><label class="lbl">Confirm new password</label><input class="input" type="password"></div>
    <button class="btn btn-primary btn-block btn-lg">Save password</button></form>`),
    after: () => { document.getElementById('nf').onsubmit = (e) => { e.preventDefault(); WM.toast('Password changed – please log in'); WM.go('#/login'); }; } }));

  WM.route('/admin-login', 'public', () => ({ bare: true, title: 'Admin login', html: authPage(`
    <a href="#/" class="small muted">${I('left', 'sm')} Back to home</a>
    <div class="mt16" style="width:60px;height:60px;border-radius:16px;background:var(--p100);color:var(--p600);display:flex;align-items:center;justify-content:center">${I('shield', 'lg')}</div>
    <h1 class="mt16">Administrator login</h1><p class="muted">Restricted area for SaloneSupply staff.</p>
    <form id="af"><div class="field"><label class="lbl">Admin email</label><input class="input" placeholder="admin@wanmarkit.sl"></div>
    <div class="field"><label class="lbl">Password</label><input class="input" type="password" placeholder="••••••••"></div>
    <button class="btn btn-purple btn-block btn-lg">Log in securely</button></form>
    <div class="demo-note mt16">${I('info', 'sm')}<span>Demo: any details will log you in as Super Admin.</span></div>`, { h: 'Platform governance.', li: ['Approve vendors and verification badges', 'Moderate content and resolve disputes', 'Manage commissions and approve payouts', 'Financial reports and audit logs'] }),
    after: () => { document.getElementById('af').onsubmit = (e) => { e.preventDefault(); login('admin'); }; } }));
})(window.WM);
