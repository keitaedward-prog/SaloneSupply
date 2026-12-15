/* =====================================================================
   SaloneSupply – ADMINISTRATOR PAGES
   Dashboard · Vendor approvals & KYC · Users · All orders · Disputes &
   moderation · Banners · Categories & settings · Commissions ·
   Payout approvals · Financial reports · Audit logs
   ===================================================================== */
(function (WM) {
  const I = WM.icon, D = WM.DATA, esc = WM.esc, money = WM.money;
  const S = () => WM.S();
  const ADMIN = () => D.demoUsers.admin.name;
  const rateOf = (o) => { const p = WM.prod(o.items[0].pid) || D.products.find(x => x.id === o.items[0].pid); return (S().commissions[p ? p.category : 'grains'] || 2) / 100; };

  /* ======================== DASHBOARD ======================== */
  WM.route('/a/dashboard', 'admin', () => {
    const st = S(), ords = st.orders.filter(o => o.status !== 'Cancelled');
    const gmvNow = ords.reduce((s, o) => s + o.subtotal, 0);
    const comm = ords.reduce((s, o) => s + o.subtotal * rateOf(o), 0);
    const months = WM.months(6), gmv = [392000, 418500, 405300, 441900, 468400, gmvNow + 402000];
    const pct = Math.round((gmv[5] - gmv[4]) / gmv[4] * 100);
    const apps = st.applications.filter(a => a.status === 'Pending'), pays = st.payouts.filter(p => p.status === 'Pending');
    const disp = st.disputes.filter(d => d.status === 'Open'), flg = st.flagged.filter(f => f.status === 'Open');
    const byReg = {}; ords.forEach(o => { const r = WM.sup(o.supplierId).region; byReg[r] = (byReg[r] || 0) + o.subtotal; });
    return { nav: 'dashboard', title: 'Admin dashboard', html: `
      <div class="grid g4">
        <div class="card kpi o"><div class="ic">${I('trend')}</div><div><div class="l">Marketplace sales (GMV) this month</div><div class="v">${money(gmv[5])}</div><div class="d ${pct < 0 ? 'neg' : ''}">${pct < 0 ? '▼' : '▲'} ${Math.abs(pct)}% vs last month</div></div></div>
        <div class="card kpi"><div class="ic">${I('percent')}</div><div><div class="l">Commission earned</div><div class="v">${money(gmv[5] * 0.021)}</div><div class="xs muted">avg 2.1% per order</div></div></div>
        <div class="card kpi g"><div class="ic">${I('store')}</div><div><div class="l">Active vendors</div><div class="v">${st.suppliers.filter(s => s.verified).length} <span class="small muted">/ ${st.suppliers.length}</span></div><div class="xs muted">verified / listed</div></div></div>
        <div class="card kpi b"><div class="ic">${I('users')}</div><div><div class="l">Registered buyers</div><div class="v">${st.users.filter(u => u.role === 'Customer').length + 214}</div><div class="d">▲ 23 this week</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="card"><div class="card-head"><h3>Marketplace sales – last 6 months</h3></div><div class="card-body">${WM.barChart(months, gmv, { highlightLast: true, title: 'GMV by month' })}</div></div>
        <div class="card"><div class="card-head"><h3>Tasks waiting for you</h3></div>
          ${[['shield', apps.length, 'Vendor applications to review', '#/a/vendors'], ['wallet', pays.length, 'Payout requests to approve', '#/a/payouts'], ['flag', disp.length, 'Open disputes', '#/a/disputes'], ['alert', flg.length, 'Reported content', '#/a/disputes?tab=flagged']].map(t => `<div class="notif" data-act="go" data-href="${t[3]}"><div class="ic">${I(t[0])}</div><div class="grow"><b>${t[2]}</b></div><span class="pill ${t[1] ? 'orange' : 'green'}">${t[1] || '✓'}</span></div>`).join('')}</div></div>
      <div class="grid g2 mt24">
        <div class="card"><div class="card-head"><h3>Sales by supplier region (demo orders)</h3></div><div class="card-body">${WM.hbars(Object.entries(byReg).sort((a, b) => b[1] - a[1]))}</div></div>
        <div class="card"><div class="card-head"><h3>Recent activity</h3><a href="#/a/audit" class="small">Audit log</a></div>
          <div class="table-wrap"><table class="tbl"><tbody>${st.audit.slice(0, 6).map(a => `<tr><td><b class="small">${esc(a.action)}</b><div class="xs muted">${esc(a.detail)}</div></td><td class="small">${esc(a.who)}</td><td class="xs muted nowrap">${WM.rel(a.at)}</td></tr>`).join('')}</tbody></table></div></div></div>` };
  });

  /* ======================== VENDOR APPROVALS ======================== */
  WM.route('/a/vendors', 'admin', (p, q) => {
    const st = S(), tab = q.tab || 'pending';
    const apps = st.applications.filter(a => tab === 'pending' ? a.status === 'Pending' : a.status !== 'Pending');
    return { nav: 'vendors', title: 'Vendor approvals & verification', html: `
      <div class="tabs" style="max-width:560px">${[['pending', 'Pending review (' + st.applications.filter(a => a.status === 'Pending').length + ')'], ['done', 'Reviewed'], ['all', 'All vendors (' + st.suppliers.length + ')']].map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-act="go" data-href="#/a/vendors?tab=${t[0]}">${t[1]}</button>`).join('')}</div>
      ${tab === 'all' ? `<div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>Vendor</th><th>Region</th><th>Type</th><th>Products</th><th>Rating</th><th>Verification</th><th></th></tr></thead><tbody>
        ${st.suppliers.map(s => `<tr><td><div class="row">${WM.sLogo(s)}<b>${esc(s.name)}</b></div></td><td>${s.region}</td><td>${s.type}</td><td>${st.products.filter(x => x.supplierId === s.id).length}</td><td>★ ${s.rating}</td><td>${WM.status(s.verified ? 'Verified' : 'Under review')}</td><td class="right"><a class="btn btn-ghost btn-sm" href="#/c/supplier/${s.id}">${I('eye', 'sm')}View</a></td></tr>`).join('')}</tbody></table></div></div>`
        : `<div class="card">${apps.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>Application</th><th>Business</th><th>Owner</th><th>Region</th><th>Documents</th><th>Submitted</th><th>Status</th><th></th></tr></thead><tbody>
        ${apps.map(a => `<tr class="click" data-act="go" data-href="#/a/vendor-app/${a.id}"><td><b>${a.id}</b></td><td><b>${esc(a.business)}</b><div class="xs muted">${a.type} · ${esc(a.categories)}</div></td><td>${esc(a.owner)}</td><td>${a.region}</td><td>${a.docs.length} file${a.docs.length > 1 ? 's' : ''}</td><td class="small muted">${WM.rel(a.submitted)}</td><td>${WM.status(a.status)}</td><td class="right">${a.status === 'Pending' ? '<span class="btn btn-primary btn-sm">Review</span>' : ''}</td></tr>`).join('')}</tbody></table></div>` : WM.empty('check', 'No applications here', 'New supplier registrations will appear for review.')}</div>`}` };
  });
  WM.route('/a/vendor-app/:id', 'admin', (p) => {
    const a = S().applications.find(x => x.id === p.id); if (!a) return { html: WM.empty('file', 'Application not found') };
    const checks = ['Business name matches registration certificate', 'Owner ID is valid and readable', 'Phone number verified by SMS', 'Business address / location confirmed'];
    return { nav: 'vendors', title: 'Review ' + a.id, html: `
      <div class="crumbs"><a href="#/a/vendors">Vendor approvals</a> › <span>${a.id}</span></div>
      <div class="grid g-main-side">
        <div class="col gap16">
          <div class="card card-pad"><div class="row between"><div class="row"><div class="s-logo" style="background:var(--p500)">${WM.initials(a.business)}</div><div><h2 style="margin:0">${esc(a.business)}</h2><div class="muted small">${a.type} · ${a.region} · ${esc(a.categories)}</div></div></div>${WM.status(a.status)}</div>
            <dl class="kv mt16"><dt>Owner</dt><dd>${esc(a.owner)}</dd><dt>Phone</dt><dd>${a.phone}</dd><dt>Submitted</dt><dd>${WM.dt(a.submitted)}</dd>${a.reason ? `<dt>Rejection reason</dt><dd>${esc(a.reason)}</dd>` : ''}</dl></div>
          <div class="card card-pad"><h3>KYC documents</h3>${a.docs.map(d => `<div class="doc"><div class="ic">${/\.pdf$/.test(d) ? 'PDF' : 'IMG'}</div><div class="grow"><b class="small">${esc(d)}</b><div class="xs muted">Uploaded ${WM.rel(a.submitted)}</div></div><button class="btn btn-outline btn-sm" data-act="viewDoc" data-name="${esc(d)}">${I('eye', 'sm')}Open</button></div>`).join('')}</div>
        </div>
        <div class="card card-pad" style="position:sticky;top:90px"><h3>Verification checklist</h3>${checks.map(c => `<label class="check"><input type="checkbox" ${a.status !== 'Pending' ? 'checked disabled' : ''}> ${c}</label>`).join('')}
          ${a.status === 'Pending' ? `<button class="btn btn-success btn-block btn-lg mt16" data-act="approveApp" data-id="${a.id}">${I('check')}Approve & issue badge</button><button class="btn btn-outline btn-block mt8" data-act="rejectApp" data-id="${a.id}">${I('x', 'sm')}Reject</button>` : `<p class="small muted mt16">Decision recorded in the audit log.</p>`}</div>
      </div>` };
  });
  WM.acts.viewDoc = (el) => WM.modal(esc(el.dataset.name), `<div style="background:var(--bg);border-radius:12px;padding:40px;text-align:center"><div style="background:#fff;max-width:340px;margin:auto;padding:30px;border-radius:8px;box-shadow:var(--shadow);text-align:left"><b>REPUBLIC OF SIERRA LEONE</b><div class="xs muted mb16">Document preview (demo placeholder)</div>${[90, 70, 80, 60, 85].map(w => `<div style="height:8px;background:#e8e3f0;border-radius:4px;margin:10px 0;width:${w}%"></div>`).join('')}<div class="row between mt16"><span class="xs muted">Ref: OARG/${Math.floor(Math.random() * 90000 + 10000)}</span><span style="width:46px;height:46px;border-radius:50%;border:3px solid var(--p300);display:inline-block"></span></div></div></div>`, '', { wide: true });
  WM.acts.approveApp = (el) => {
    const st = S(), a = st.applications.find(x => x.id === el.dataset.id);
    a.status = 'Approved';
    if (a.supplierId) WM.sup(a.supplierId).verified = true;
    else { const id = 's' + (100 + st.seq++); st.suppliers.push({ id, name: a.business, region: a.region, address: a.region, type: a.type, rating: 0, reviews: 0, verified: true, since: new Date().getFullYear(), onTime: 100, responseHrs: 4, phone: a.phone, color: '#0277bd', about: 'Newly approved supplier of ' + a.categories.toLowerCase() + '.' }); a.supplierId = id; }
    const u = st.users.find(x => x.business === a.business); if (u) u.status = 'Active';
    WM.audit(ADMIN(), 'Approved vendor application', a.id + ' ' + a.business);
    WM.save(); WM.toast(`${esc(a.business)} approved – Verified badge is now live in the marketplace`); WM.go('#/a/vendors');
  };
  WM.acts.rejectApp = (el) => {
    const a = S().applications.find(x => x.id === el.dataset.id);
    WM.modal('Reject application', `<div class="field"><label class="lbl">Reason (sent to the applicant by SMS)</label><select class="input" id="rjR"><option>Documents unreadable – please re-upload</option><option>Business not found in registry</option><option>ID does not match owner name</option><option>Other</option></select></div>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-danger" id="doRj">Reject</button>`);
    document.getElementById('doRj').onclick = () => { a.status = 'Rejected'; a.reason = document.getElementById('rjR').value; WM.audit(ADMIN(), 'Rejected vendor application', a.id + ' ' + a.business); WM.save(); WM.closeModal(); WM.toast('Application rejected – applicant notified', 'info'); WM.go('#/a/vendors'); };
  };

  /* ======================== USERS ======================== */
  WM.route('/a/users', 'admin', (p, q) => {
    const role = q.role || 'all', list = S().users.filter(u => role === 'all' || u.role === role);
    return { nav: 'users', title: 'Users', html: `
      <div class="toolbar"><div class="chips">${['all', 'Customer', 'Vendor'].map(r => `<a class="chip ${role === r ? 'on' : ''}" href="#/a/users?role=${r}">${r === 'all' ? 'All users' : r + 's'}</a>`).join('')}</div><button class="btn btn-outline" data-act="exportUsers">${I('download', 'sm')}Export CSV</button></div>
      <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>User</th><th>Business</th><th>Role</th><th>Region</th><th>Joined</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.map(u => `<tr><td><div class="row"><div class="avatar sm">${WM.initials(u.name === 'Unknown' ? u.business : u.name)}</div><div><b>${esc(u.name)}</b><div class="xs muted">${u.id}</div></div></div></td><td>${esc(u.business)}</td><td><span class="pill ${u.role === 'Vendor' ? '' : 'orange'}">${u.role}</span></td><td>${u.region}</td><td class="small">${WM.date(u.joined)}</td><td>${WM.status(u.status)}</td>
          <td class="right">${u.status === 'Suspended' ? `<button class="btn btn-outline btn-sm" data-act="userStatus" data-id="${u.id}" data-s="Active">Reactivate</button>` : u.status === 'Active' ? `<button class="btn btn-ghost btn-sm" data-act="userStatus" data-id="${u.id}" data-s="Suspended">Suspend</button>` : `<a class="btn btn-ghost btn-sm" href="#/a/vendors">Review</a>`}</td></tr>`).join('')}
      </tbody></table></div></div>` };
  });
  WM.acts.userStatus = (el) => { const u = S().users.find(x => x.id === el.dataset.id); u.status = el.dataset.s; WM.audit(ADMIN(), u.status === 'Suspended' ? 'Suspended user' : 'Reactivated user', u.id + ' ' + u.business); WM.save(); WM.toast(`${esc(u.name)} is now ${u.status.toLowerCase()}`, 'info'); WM.render(); };
  WM.acts.exportUsers = () => WM.csv('wanmarkit-users.csv', [['ID', 'Name', 'Business', 'Role', 'Region', 'Joined', 'Status']].concat(S().users.map(u => [u.id, u.name, u.business, u.role, u.region, WM.date(u.joined), u.status])));

  /* ======================== ALL ORDERS ======================== */
  WM.route('/a/orders', 'admin', () => {
    const list = S().orders;
    return { nav: 'orders', title: 'All orders', html: `
      <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>Order</th><th>Buyer</th><th>Supplier</th><th>Amount</th><th>Payment</th><th>Status</th><th>Date</th></tr></thead><tbody>
        ${list.map(o => `<tr><td><b>${o.id}</b>${o.rfq ? `<div class="xs muted">via ${o.rfq}</div>` : ''}</td><td>${esc(o.buyer)}</td><td>${esc(WM.sup(o.supplierId).name)}</td><td><b>${money(o.total)}</b></td><td class="small">${o.payment.method}<div class="xs muted">${o.payment.status}</div></td><td>${WM.status(o.status)}</td><td class="small muted">${WM.date(o.createdAt)}</td></tr>`).join('')}
      </tbody></table></div></div>` };
  });

  /* ======================== DISPUTES & MODERATION ======================== */
  WM.route('/a/disputes', 'admin', (p, q) => {
    const st = S(), tab = q.tab || 'disputes';
    return { nav: 'disputes', title: 'Disputes & moderation', html: `
      <div class="tabs" style="max-width:440px">${[['disputes', 'Disputes (' + st.disputes.filter(d => d.status === 'Open').length + ' open)'], ['flagged', 'Reported content (' + st.flagged.filter(f => f.status === 'Open').length + ')']].map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-act="go" data-href="#/a/disputes?tab=${t[0]}">${t[1]}</button>`).join('')}</div>
      ${tab === 'disputes' ? `<div class="col gap16">${st.disputes.map(d => `<div class="card card-pad"><div class="row between wrap"><div><div class="row"><b>${d.id}</b>${WM.status(d.status)}<span class="small muted">Order ${d.order} · ${WM.rel(d.opened)}</span></div>
          <p class="mt8" style="margin-bottom:4px"><b>${esc(d.by)}</b> vs <b>${esc(d.against)}</b></p><p class="small" style="margin:0">${esc(d.issue)}</p>${d.resolution ? `<p class="small" style="color:var(--green);margin:6px 0 0">${I('check', 'sm')} ${esc(d.resolution)}</p>` : ''}</div>
          ${d.status === 'Open' ? `<div class="row"><button class="btn btn-outline btn-sm" data-act="contactParties">${I('msg', 'sm')}Contact parties</button><button class="btn btn-primary btn-sm" data-act="resolve" data-id="${d.id}">Resolve</button></div>` : ''}</div></div>`).join('')}</div>`
        : `<div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>Type</th><th>Content</th><th>On</th><th>Reason</th><th>Reported</th><th>Status</th><th></th></tr></thead><tbody>
          ${st.flagged.map(f => `<tr><td><span class="pill">${f.kind}</span></td><td class="small">${esc(f.item)}</td><td>${esc(f.on)}</td><td class="small">${esc(f.reason)}</td><td class="small muted">${WM.rel(f.at)}</td><td>${WM.status(f.status)}</td><td class="right nowrap">${f.status === 'Open' ? `<button class="btn btn-danger btn-sm" data-act="moderate" data-id="${f.id}" data-s="Removed">Remove</button><button class="btn btn-ghost btn-sm" data-act="moderate" data-id="${f.id}" data-s="Dismissed">Keep</button>` : ''}</td></tr>`).join('')}</tbody></table></div></div>`}` };
  });
  WM.acts.contactParties = () => WM.toast('Message sent to both buyer and supplier (simulated)', 'info');
  WM.acts.resolve = (el) => {
    const d = S().disputes.find(x => x.id === el.dataset.id);
    WM.modal('Resolve ' + d.id, `<p class="small muted">${esc(d.issue)}</p><div class="field"><label class="lbl">Resolution</label><select class="input" id="rsSel"><option>Supplier to deliver missing items</option><option>Partial refund to buyer</option><option>Full refund to buyer</option><option>No action – claim not supported</option></select></div><div class="field"><label class="lbl">Note</label><textarea class="input" id="rsNote">Both parties agreed.</textarea></div>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doRs">Mark resolved</button>`);
    document.getElementById('doRs').onclick = () => { d.status = 'Resolved'; d.resolution = document.getElementById('rsSel').value + '. ' + document.getElementById('rsNote').value; WM.audit(ADMIN(), 'Resolved dispute', d.id); WM.save(); WM.closeModal(); WM.toast('Dispute resolved – both parties notified'); WM.render(); };
  };
  WM.acts.moderate = (el) => { const f = S().flagged.find(x => x.id === el.dataset.id); f.status = el.dataset.s; WM.audit(ADMIN(), f.status === 'Removed' ? 'Removed content' : 'Dismissed report', f.id + ' on ' + f.on); WM.save(); WM.toast(f.status === 'Removed' ? 'Content removed' : 'Report dismissed', 'info'); WM.render(); };

  /* ======================== BANNERS ======================== */
  WM.route('/a/banners', 'admin', () => {
    const list = S().banners;
    return { nav: 'banners', title: 'Promotional banners', html: `
      <div class="toolbar"><p class="muted" style="margin:0">Active banners rotate on the buyer home page.</p><button class="btn btn-primary" data-act="newBanner">${I('plus', 'sm')}New banner</button></div>
      <div class="grid g2">${list.map(b => `<div class="card"><div class="banner" style="background:linear-gradient(120deg,${b.from},${b.to});border-radius:var(--r) var(--r) 0 0;min-height:150px;padding:22px"><div><h3 style="color:#fff">${esc(b.title)}</h3><p class="small">${esc(b.text)}</p><span class="btn btn-white btn-sm">${esc(b.cta)}</span></div></div>
        <div class="card-body row between" style="padding:14px 18px"><div class="row"><label class="switch"><input type="checkbox" data-ban="${b.id}" ${b.active ? 'checked' : ''}><span></span></label><span class="small">${b.active ? 'Active – shown to buyers' : 'Inactive'}</span></div><div class="row"><a class="btn btn-ghost btn-sm" href="#/c/home">${I('eye', 'sm')}Preview</a><button class="btn btn-ghost btn-sm" data-act="delBanner" data-id="${b.id}">${I('trash', 'sm')}</button></div></div></div>`).join('')}</div>`,
      after: () => document.querySelectorAll('[data-ban]').forEach(c => c.onchange = () => { const b = S().banners.find(x => x.id === c.dataset.ban); b.active = c.checked; WM.audit(ADMIN(), b.active ? 'Activated banner' : 'Deactivated banner', b.title); WM.save(); WM.toast(b.active ? 'Banner is now live' : 'Banner hidden', 'info'); WM.render(); }) };
  });
  WM.acts.delBanner = (el) => { S().banners = S().banners.filter(b => b.id !== el.dataset.id); WM.save(); WM.toast('Banner deleted', 'info'); WM.render(); };
  WM.acts.newBanner = () => {
    WM.modal('New promotional banner', `<div class="field"><label class="lbl">Headline</label><input class="input" id="bnT" value="Ramadan & Christmas stock-up"></div><div class="field"><label class="lbl">Text</label><input class="input" id="bnX" value="Wholesale rice, sugar and oil – compare suppliers and save."></div><div class="grid g2" style="gap:12px"><div class="field"><label class="lbl">Button text</label><input class="input" id="bnC" value="Shop now"></div><div class="field"><label class="lbl">Colour</label><select class="input" id="bnK"><option value="#3B1670|#6D33B5">Purple</option><option value="#C4540A|#F57C1F">Orange</option><option value="#2C1252|#E0650E">Purple → Orange</option></select></div></div>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doBn">Create & publish</button>`);
    document.getElementById('doBn').onclick = () => { const [f, t] = document.getElementById('bnK').value.split('|'); S().banners.unshift({ id: 'B' + Date.now(), title: document.getElementById('bnT').value, text: document.getElementById('bnX').value, cta: document.getElementById('bnC').value, link: '#/c/browse?cat=grains', img: 'sugar-50', from: f, to: t, active: true }); WM.audit(ADMIN(), 'Created banner', document.getElementById('bnT').value); WM.save(); WM.closeModal(); WM.toast('Banner published to buyer home page'); WM.render(); };
  };

  /* ======================== CATEGORIES & SETTINGS ======================== */
  WM.route('/a/categories', 'admin', () => {
    const st = S(), cats = D.categories.concat(st.extraCategories), set = st.settings;
    return { nav: 'categories', title: 'Categories & settings', html: `
      <div class="grid g2">
        <div class="card"><div class="card-head"><h3>Product categories</h3><button class="btn btn-primary btn-sm" data-act="addCat">${I('plus', 'sm')}Add</button></div>
          <div class="table-wrap"><table class="tbl"><tbody>${cats.map(c => `<tr><td><div class="row"><div class="kpi" style="padding:0"><div class="ic" style="width:36px;height:36px">${I(c.icon)}</div></div><b>${c.name}</b></div></td><td class="small muted">${st.products.filter(p => p.category === c.id).length} products</td><td class="right">${st.extraCategories.includes(c) ? `<button class="btn btn-ghost btn-sm" data-act="delCat" data-id="${c.id}">${I('trash', 'sm')}</button>` : '<span class="xs muted">core</span>'}</td></tr>`).join('')}</tbody></table></div></div>
        <div class="card card-pad"><h3>Platform settings</h3>
          ${[['smsOtp', 'Allow login with SMS code (OTP)', 'For traders without email (FR-003)'], ['guestBrowsing', 'Allow guests to browse before login', 'Visitors can search and compare without an account'], ['autoApproveReviews', 'Publish reviews without moderation', 'Off = admin checks reported reviews'], ['maintenance', 'Maintenance mode', 'Shows a notice to all users']].map(s => `<div class="row between" style="padding:12px 0;border-bottom:1px solid var(--line)"><div><b class="small">${s[1]}</b><div class="xs muted">${s[2]}</div></div><label class="switch"><input type="checkbox" data-set="${s[0]}" ${set[s[0]] ? 'checked' : ''}><span></span></label></div>`).join('')}
          <div class="field mt16"><label class="lbl">Currency</label><input class="input" value="${set.currency}" disabled></div>
          <div class="field"><label class="lbl">Minimum supplier rating to appear in "Featured"</label><input class="input" type="number" step="0.5" value="${set.minRating}"></div>
          <button class="btn btn-primary" data-act="saveSettings">Save settings</button></div>
      </div>`,
      after: () => document.querySelectorAll('[data-set]').forEach(c => c.onchange = () => { st.settings[c.dataset.set] = c.checked; WM.save(); WM.toast('Setting updated', 'info'); }) };
  });
  WM.acts.saveSettings = () => { WM.audit(ADMIN(), 'Updated platform settings', ''); WM.toast('Settings saved'); };
  WM.acts.addCat = () => {
    WM.modal('Add category', `<div class="field"><label class="lbl">Category name</label><input class="input" id="ctN" value="Fish & Seafood"></div>`, `<button class="btn btn-outline" data-act="closeModal">Cancel</button><button class="btn btn-primary" id="doCt">Add category</button>`);
    document.getElementById('doCt').onclick = () => { const n = document.getElementById('ctN').value.trim(); if (!n) return; S().extraCategories.push({ id: 'c' + Date.now(), name: n, icon: 'tag' }); S().commissions['c' + Date.now()] = 2; WM.audit(ADMIN(), 'Added category', n); WM.save(); WM.closeModal(); WM.toast('Category added – vendors can now use it'); WM.render(); };
  };
  WM.acts.delCat = (el) => { S().extraCategories = S().extraCategories.filter(c => c.id !== el.dataset.id); WM.save(); WM.render(); };

  /* ======================== COMMISSIONS ======================== */
  WM.route('/a/commissions', 'admin', () => {
    const st = S();
    return { nav: 'commissions', title: 'Commission rates', html: `
      <div class="info-box mb16">${I('info')}<span>SaloneSupply earns a small commission on each completed order. It is deducted automatically before the supplier's money is released from escrow.</span></div>
      <form class="card" id="cmForm"><div class="table-wrap"><table class="tbl"><thead><tr><th>Category</th><th>Commission rate</th><th>Example on Le 10,000 order</th></tr></thead><tbody>
        ${D.categories.map(c => `<tr><td><b>${c.name}</b></td><td><div class="input-group" style="max-width:140px"><input class="input" type="number" step="0.5" min="0" max="10" data-cm="${c.id}" value="${st.commissions[c.id]}"><span class="addon">%</span></div></td><td class="small" data-ex="${c.id}">Platform ${money(st.commissions[c.id] * 100)} · Supplier ${money(10000 - st.commissions[c.id] * 100)}</td></tr>`).join('')}
      </tbody></table></div><div class="card-body right"><button class="btn btn-primary">${I('check', 'sm')}Save commission rates</button></div></form>`,
      after: () => {
        document.querySelectorAll('[data-cm]').forEach(i => i.oninput = () => { document.querySelector(`[data-ex="${i.dataset.cm}"]`).textContent = `Platform ${money(+i.value * 100)} · Supplier ${money(10000 - i.value * 100)}`; });
        document.getElementById('cmForm').onsubmit = (e) => { e.preventDefault(); document.querySelectorAll('[data-cm]').forEach(i => st.commissions[i.dataset.cm] = +i.value); WM.audit(ADMIN(), 'Commission rates updated', ''); WM.save(); WM.toast('Commission rates saved'); };
      } };
  });

  /* ======================== PAYOUTS ======================== */
  WM.route('/a/payouts', 'admin', () => {
    const list = S().payouts, pend = list.filter(p => p.status === 'Pending');
    return { nav: 'payouts', title: 'Payout approvals', html: `
      <div class="grid g3 mb16">
        <div class="card kpi o"><div class="ic">${I('clock')}</div><div><div class="l">Pending requests</div><div class="v">${pend.length}</div></div></div>
        <div class="card kpi"><div class="ic">${I('wallet')}</div><div><div class="l">Pending amount</div><div class="v">${money(pend.reduce((s, p) => s + p.amount, 0))}</div></div></div>
        <div class="card kpi g"><div class="ic">${I('check')}</div><div><div class="l">Paid this month</div><div class="v">${money(list.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0))}</div></div></div></div>
      <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>Reference</th><th>Vendor</th><th>Amount</th><th>Method</th><th>Account</th><th>Requested</th><th>Status</th><th></th></tr></thead><tbody>
        ${list.map(p => `<tr><td><b>${p.id}</b></td><td>${esc(WM.sup(p.supplierId).name)}</td><td><b>${money(p.amount)}</b></td><td>${p.method}</td><td class="small">${p.account}</td><td class="small muted">${WM.rel(p.at)}</td><td>${WM.status(p.status)}</td>
          <td class="right nowrap">${p.status === 'Pending' ? `<button class="btn btn-success btn-sm" data-act="payout" data-id="${p.id}" data-s="Paid">Approve & pay</button><button class="btn btn-ghost btn-sm" data-act="payout" data-id="${p.id}" data-s="Rejected">Reject</button>` : ''}</td></tr>`).join('')}
      </tbody></table></div></div>
      <p class="small muted mt8">${I('info', 'sm')} Transfers are simulated. In the full system this will call the Monime payment gateway.</p>` };
  });
  WM.acts.payout = (el) => {
    const p = S().payouts.find(x => x.id === el.dataset.id); p.status = el.dataset.s;
    if (p.supplierId === D.demoUsers.vendor.supplierId) WM.notify('vendor', `Payout ${p.id} of ${money(p.amount)} ${p.status === 'Paid' ? 'was sent to your ' + p.method : 'was rejected – contact support'}`, 'wallet', '#/v/payouts');
    WM.audit(ADMIN(), p.status === 'Paid' ? 'Approved payout' : 'Rejected payout', p.id + ' ' + WM.sup(p.supplierId).name + ' – ' + money(p.amount));
    WM.save(); WM.toast(p.status === 'Paid' ? `${money(p.amount)} sent to ${esc(WM.sup(p.supplierId).name)} (simulated)` : 'Payout rejected', p.status === 'Paid' ? '' : 'info'); WM.render();
  };

  /* ======================== FINANCIAL REPORTS ======================== */
  WM.route('/a/finance', 'admin', () => {
    const st = S(), ords = st.orders.filter(o => o.status !== 'Cancelled');
    const rows = ords.map(o => { const g = o.subtotal + o.deliveryFee, r = rateOf(o); return { o, g, c: g * r, n: g * (1 - r), fee: o.serviceFee }; });
    const tg = rows.reduce((s, r) => s + r.g, 0), tc = rows.reduce((s, r) => s + r.c + r.fee, 0);
    const months = WM.months(6), comm = [8650, 9840, 9560, 10960, 12350, Math.round(tc + 6200)];
    const byCat = {}; ords.forEach(o => o.items.forEach(i => { const p = WM.prod(i.pid); const c = p ? WM.cat(p.category).name : 'Other'; byCat[c] = (byCat[c] || 0) + i.qty * i.unitPrice; }));
    return { nav: 'finance', title: 'Financial reports', html: `
      <div class="toolbar"><div class="chips"><span class="chip on">Last 6 months</span><span class="chip">This year</span><span class="chip">Custom…</span></div><button class="btn btn-outline" data-act="exportLedger">${I('download', 'sm')}Export ledger (CSV)</button></div>
      <div class="grid g4">
        <div class="card kpi o"><div class="ic">${I('trend')}</div><div><div class="l">Gross order value (demo)</div><div class="v">${money(tg)}</div></div></div>
        <div class="card kpi"><div class="ic">${I('percent')}</div><div><div class="l">Platform revenue</div><div class="v">${money(tc)}</div><div class="xs muted">commission + service fees</div></div></div>
        <div class="card kpi b"><div class="ic">${I('lock')}</div><div><div class="l">Held in escrow</div><div class="v">${money(rows.filter(r => r.o.status !== 'Delivered').reduce((s, r) => s + r.g, 0))}</div></div></div>
        <div class="card kpi g"><div class="ic">${I('wallet')}</div><div><div class="l">Paid out to vendors</div><div class="v">${money(st.payouts.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0))}</div></div></div></div>
      <div class="grid g-main-side mt24">
        <div class="card"><div class="card-head"><h3>Platform revenue by month</h3></div><div class="card-body">${WM.lineChart(months, comm, { title: 'Platform revenue' })}</div></div>
        <div class="card"><div class="card-head"><h3>Sales by category</h3></div><div class="card-body">${WM.hbars(Object.entries(byCat).sort((a, b) => b[1] - a[1]))}</div></div></div>
      <div class="card mt24"><div class="card-head"><h3>Transaction ledger</h3><span class="small muted">Immutable record of every order (FR-021/022)</span></div><div class="table-wrap"><table class="tbl"><thead><tr><th>Date</th><th>Order</th><th>Vendor</th><th class="right">Gross</th><th class="right">Commission</th><th class="right">Service fee</th><th class="right">Vendor net</th><th>Funds</th></tr></thead><tbody>
        ${rows.map(r => `<tr><td class="small">${WM.date(r.o.createdAt)}</td><td><b>${r.o.id}</b></td><td class="small">${esc(WM.sup(r.o.supplierId).name)}</td><td class="right">${money(r.g)}</td><td class="right">${money(r.c)}</td><td class="right">${money(r.fee)}</td><td class="right"><b>${money(r.n)}</b></td><td>${WM.status(r.o.status === 'Delivered' ? 'Released' : 'Held')}</td></tr>`).join('')}
      </tbody></table></div></div>` };
  });
  WM.acts.exportLedger = () => WM.csv('wanmarkit-ledger.csv', [['Date', 'Order', 'Vendor', 'Buyer', 'Gross (Le)', 'Commission (Le)', 'Service fee (Le)', 'Vendor net (Le)', 'Status']].concat(S().orders.filter(o => o.status !== 'Cancelled').map(o => { const g = o.subtotal + o.deliveryFee, r = rateOf(o); return [WM.date(o.createdAt), o.id, WM.sup(o.supplierId).name, o.buyer, g, Math.round(g * r), o.serviceFee, Math.round(g * (1 - r)), o.status]; })));

  /* ======================== AUDIT LOG ======================== */
  WM.route('/a/audit', 'admin', (p, q) => {
    const who = q.who || '', list = S().audit.filter(a => !who || a.who === who);
    const people = [...new Set(S().audit.map(a => a.who))];
    return { nav: 'audit', title: 'Audit logs', html: `
      <div class="toolbar"><div class="chips"><a class="chip ${who ? '' : 'on'}" href="#/a/audit">Everyone</a>${people.map(w => `<a class="chip ${who === w ? 'on' : ''}" href="#/a/audit?who=${encodeURIComponent(w)}">${esc(w)}</a>`).join('')}</div><span class="small muted">${list.length} entries</span></div>
      <div class="card"><div class="table-wrap"><table class="tbl"><thead><tr><th>When</th><th>User</th><th>Action</th><th>Details</th></tr></thead><tbody>
        ${list.map(a => `<tr><td class="small nowrap">${WM.dt(a.at)}</td><td><div class="row"><div class="avatar sm">${WM.initials(a.who)}</div>${esc(a.who)}</div></td><td><b>${esc(a.action)}</b></td><td class="small muted">${esc(a.detail)}</td></tr>`).join('')}
      </tbody></table></div></div>
      <p class="small muted mt8">${I('lock', 'sm')} Audit entries cannot be edited or deleted.</p>` };
  });
  WM.route('/a/notifications', 'admin', () => ({ nav: '', title: 'Notifications', html: WM.notifPage('admin') }));
})(window.WM);
