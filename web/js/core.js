/* =====================================================================
   SaloneSupply – CORE (icons, demo memory, helpers, router, shared parts)
   You normally don't need to edit this file.
   ===================================================================== */
window.WM = window.WM || {};
(function (WM) {
  const D = WM.DATA;

  /* ------------------------------------------------------------------
     ICONS – small line drawings used on buttons and menus
     ------------------------------------------------------------------ */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3.2 4 1.8 4.5 4.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6.5 8-6.5s7 2.5 8 6.5"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2.5 3.5h3l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L21 8H6.3"/>',
    heart: '<path d="M12 20s-7.5-4.6-9.2-9.3C1.6 7.4 3.8 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.4 0 5.6 3.4 4.4 6.7C19.5 15.4 12 20 12 20Z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    msg: '<path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    file: '<path d="M14 3H6v18h12V7Z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
    scale: '<path d="M12 3v18M5 21h14"/><path d="M5 7h14"/><path d="m5 7-3 7a3.5 3.5 0 0 0 6 0Z"/><path d="m19 7-3 7a3.5 3.5 0 0 0 6 0Z"/>',
    chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
    logout: '<path d="M15 4h4v16h-4"/><path d="M10 8 6 12l4 4"/><path d="M6 12h11"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v4h16v-4"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9Z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    truck: '<path d="M2 6h12v10H2Z"/><path d="M14 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    wallet: '<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 7V6a2 2 0 0 1 2-2h11"/><circle cx="16.5" cy="13.5" r="1.3"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    chevr: '<path d="m9 6 6 6-6 6"/>',
    filter: '<path d="M3 5h18l-7 8.5V20l-4-2v-4.5Z"/>',
    store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M10 20v-5h4v5"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    log: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    send: '<path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5Z"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M12 3 2 20h20Z"/><path d="M12 10v4M12 17h.01"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4v-3M14 20v.01"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5Z"/>',
    grain: '<path d="M12 21V8"/><path d="M12 8c-2.5 0-4-2-4-5 2.5 0 4 2 4 5Zm0 0c2.5 0 4-2 4-5-2.5 0-4 2-4 5Z"/><path d="M12 13c-2.5 0-4-2-4-4.5 2.5 0 4 2 4 4.5Zm0 0c2.5 0 4-2 4-4.5-2.5 0-4 2-4 4.5Z"/><path d="M12 18c-2.5 0-4-2-4-4.5 2.5 0 4 2 4 4.5Zm0 0c2.5 0 4-2 4-4.5-2.5 0-4 2-4 4.5Z"/>',
    drop: '<path d="M12 3s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11Z"/>',
    bottle: '<path d="M10 2.5h4V6l1.5 3v12h-7V9L10 6Z"/><path d="M8.5 13h7"/>',
    brick: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 9.7v4.6M9 14.3V19"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    bean: '<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(30 12 12)"/><path d="M9 6c3 3 3 9 6 12"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>'
  };
  WM.icon = (name, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || P.info}</svg>`;
  const I = WM.icon;

  /* ------------------------------------------------------------------
     DEMO MEMORY (state) – remembers clicks while you present.
     Saved in the browser so a page refresh doesn't lose it.
     "Reset demo data" in the Demo menu wipes it back to the start.
     ------------------------------------------------------------------ */
  const KEY = 'salonesupply_demo_v1';
  const now = Date.now();
  const ago = (d, h) => new Date(now - (d * 24 + (h || 0)) * 3600e3).toISOString();
  WM.ago = ago;
  const clone = (o) => JSON.parse(JSON.stringify(o));

  function seed() {
    const C = D.demoUsers.customer;
    const buyer = C.business + ', ' + C.region;
    return {
      v: 1, seq: 3000,
      role: null, guest: false,
      buyerRegion: C.region,
      cart: [{ pid: 'p1', qty: 20 }, { pid: 'p27', qty: 20 }],
      compare: ['p1', 'p2', 'p3'],
      favourites: ['s1', 's4'],
      products: clone(D.products),
      suppliers: clone(D.suppliers),
      reviews: clone(D.reviews),
      rfqs: [
        { id: 'RFQ-1042', mine: true, buyer, title: 'Parboiled Rice (50kg bag)', type: 'rice-50', qty: 100, unit: 'bag', deliverTo: 'Freetown', neededBy: ago(-7), notes: 'Need delivery to Kissy Road shop. Bags must be sealed.', createdAt: ago(0, 5), status: 'Quoted',
          quotes: [
            { supplierId: 's4', unitPrice: 880, moq: 50, lead: 1, deliveryFee: 0, note: 'Free delivery within Freetown.', status: 'Submitted', at: ago(0, 3) },
            { supplierId: 's5', unitPrice: 805, moq: 30, lead: 3, deliveryFee: 2500, note: 'Price includes 1 free bag per 50.', status: 'Submitted', at: ago(0, 2) },
            { supplierId: 's1', status: 'Pending' }
          ] },
        { id: 'RFQ-1038', mine: true, buyer, title: 'Portland Cement (50kg bag)', type: 'cement-50', qty: 200, unit: 'bag', deliverTo: 'Freetown', neededBy: ago(-10), notes: 'For shop extension at Wellington.', createdAt: ago(2), status: 'Quoted',
          quotes: [
            { supplierId: 's2', unitPrice: 162, moq: 50, lead: 3, deliveryFee: 3000, note: 'Can deliver in 2 trips.', status: 'Submitted', at: ago(2, -3) },
            { supplierId: 's7', unitPrice: 155, moq: 100, lead: 4, deliveryFee: 2800, note: '', status: 'Submitted', at: ago(1, 20) },
            { supplierId: 's11', unitPrice: 170, moq: 40, lead: 5, deliveryFee: 4000, note: 'Stock arriving next week.', status: 'Submitted', at: ago(1, 10) }
          ] },
        { id: 'RFQ-1031', mine: true, buyer, title: 'Red Palm Oil (20L jerrycan)', type: 'palmoil-20', qty: 40, unit: 'jerrycan', deliverTo: 'Freetown', neededBy: ago(-2), notes: '', createdAt: ago(6), status: 'Accepted', orderId: 'ORD-2051',
          quotes: [
            { supplierId: 's1', unitPrice: 405, moq: 10, lead: 2, deliveryFee: 1500, note: 'Fresh stock from Makeni.', status: 'Accepted', at: ago(6, -4) },
            { supplierId: 's6', unitPrice: 395, moq: 20, lead: 5, deliveryFee: 2500, note: '', status: 'Declined', at: ago(5, 20) }
          ] },
        { id: 'RFQ-1040', buyer: 'Tonkolili Foods, Makeni', title: 'Local Country Rice (50kg bag)', type: 'local-rice-50', qty: 60, unit: 'bag', deliverTo: 'Makeni', neededBy: ago(-5), notes: 'Weekly supply for restaurant chain.', createdAt: ago(1, 4), status: 'Open',
          quotes: [{ supplierId: 's1', status: 'Pending' }, { supplierId: 's5', unitPrice: 770, moq: 20, lead: 3, deliveryFee: 1800, status: 'Submitted', at: ago(1) }] },
        { id: 'RFQ-1036', buyer: 'Lungi Provision Store, Port Loko', title: 'NPK Fertilizer 15-15-15 (50kg)', type: 'fert-npk', qty: 30, unit: 'bag', deliverTo: 'Port Loko', neededBy: ago(-3), notes: '', createdAt: ago(3), status: 'Quoted',
          quotes: [{ supplierId: 's1', unitPrice: 795, moq: 10, lead: 2, deliveryFee: 1200, note: 'Can deliver on Thursday.', status: 'Submitted', at: ago(2, 20) }] }
      ],
      orders: [
        mkOrder('ORD-2051', true, buyer, 's1', [['p7', 40, 405]], 1500, 'Dispatched', 'RFQ-1031', 4, 'Orange Money'),
        mkOrder('ORD-2053', true, buyer, 's5', [['p5', 20, 780]], 2000, 'Processing', null, 2, 'Afrimoney'),
        mkOrder('ORD-2047', true, buyer, 's4', [['p12', 20, 1150], ['p19', 20, 345]], 0, 'Delivered', null, 12, 'Bank Card', false),
        mkOrder('ORD-2039', true, buyer, 's8', [['p27', 30, 180]], 0, 'Delivered', null, 21, 'Orange Money', true),
        mkOrder('ORD-2054', false, 'Tonkolili Foods, Makeni', 's1', [['p1', 50, 850]], 800, 'Pending', null, 0.2, 'Orange Money'),
        mkOrder('ORD-2052', false, 'Port Loko Eatery, Port Loko', 's1', [['p6', 15, 800]], 1200, 'Confirmed', null, 1, 'Afrimoney'),
        mkOrder('ORD-2049', false, "Bintu's Mini-Mart, Freetown", 's1', [['p15', 10, 380], ['p16', 10, 520]], 1500, 'Delivered', null, 9, 'Orange Money', true),
        mkOrder('ORD-2044', false, 'Lungi Provision Store, Port Loko', 's1', [['p7', 15, 420]], 1200, 'Delivered', null, 15, 'Bank Card', true)
      ],
      threads: [
        { id: 'T1', supplierId: 's1', buyer: C.name + ' (' + C.business + ')', mine: true, unreadBuyer: 1, unreadVendor: 0, msgs: [
          { from: 'buyer', text: 'Good morning. Do you have 100 bags of parboiled rice available this week?', at: ago(0, 6) },
          { from: 'supplier', text: 'Good morning Madam Kamara. Yes, we have over 600 bags in our Makeni warehouse. I will send you a quotation shortly.', at: ago(0, 5) }] },
        { id: 'T2', supplierId: 's4', buyer: C.name + ' (' + C.business + ')', mine: true, unreadBuyer: 0, unreadVendor: 0, msgs: [
          { from: 'buyer', text: 'Can I pick up the sugar order myself?', at: ago(12) },
          { from: 'supplier', text: 'Yes, pickup is free from our Kissy Road warehouse, 8am–5pm.', at: ago(12, -1) }] },
        { id: 'T3', supplierId: 's2', buyer: C.name + ' (' + C.business + ')', mine: true, unreadBuyer: 0, unreadVendor: 0, msgs: [
          { from: 'buyer', text: 'Is the cement price negotiable for 200 bags?', at: ago(2) },
          { from: 'supplier', text: 'For 200 bags we can do Le 162 per bag. Please send an RFQ so it is recorded.', at: ago(2, -1) }] },
        { id: 'T4', supplierId: 's1', buyer: 'Ibrahim Koroma (Tonkolili Foods)', unreadBuyer: 0, unreadVendor: 2, msgs: [
          { from: 'buyer', text: 'Hello, we sent an RFQ for 60 bags of local rice.', at: ago(1, 3) },
          { from: 'buyer', text: 'Can you deliver to Magburaka by Friday?', at: ago(1, 2) }] }
      ],
      notifications: {
        customer: [
          n('New quotation from Sewa Valley Rice Mills for RFQ-1042', 'file', '#/c/rfq/RFQ-1042', ago(0, 2)),
          n('New quotation from Freetown Wholesale Depot for RFQ-1042', 'file', '#/c/rfq/RFQ-1042', ago(0, 3)),
          n('Kambia Agro Ltd sent you a message', 'msg', '#/c/messages/T1', ago(0, 5)),
          n('Order ORD-2051 has been dispatched from Makeni', 'truck', '#/c/order/ORD-2051', ago(1), true),
          n('Order ORD-2047 was delivered. Rate your supplier!', 'star', '#/c/order/ORD-2047', ago(11), true)],
        vendor: [
          n('New order ORD-2054 from Tonkolili Foods (50 bags)', 'box', '#/v/orders', ago(0, 5)),
          n('New RFQ-1042 from Kamara General Store (100 bags rice)', 'file', '#/v/rfqs', ago(0, 5)),
          n('New RFQ-1040 from Tonkolili Foods', 'file', '#/v/rfqs', ago(1, 4)),
          n('Payout PO-0088 is waiting for admin approval', 'wallet', '#/v/payouts', ago(2), true)],
        admin: [
          n('New vendor application: Moyamba Fish Traders', 'store', '#/a/vendors', ago(0, 4)),
          n('Dispute D-306 opened by Bo Builders Ltd', 'flag', '#/a/disputes', ago(1)),
          n('3 payout requests waiting for approval', 'wallet', '#/a/payouts', ago(1, 3)),
          n('A review was reported as spam', 'alert', '#/a/disputes', ago(2), true)]
      },
      applications: [
        { id: 'VA-118', business: 'Moyamba Fish Traders', owner: 'Hawa Bangura', region: 'Bo', type: 'Wholesaler', phone: '+232 77 402 119', submitted: ago(0, 4), status: 'Pending', categories: 'Dried & smoked fish', docs: ['Business Registration Certificate (OARG).pdf', 'National ID – Owner.jpg', 'NRA Tax Clearance 2026.pdf'] },
        { id: 'VA-117', business: 'Bombali Building Supplies', owner: 'Alhaji Kamara', region: 'Makeni', type: 'Distributor', phone: '+232 75 120 774', submitted: ago(2), status: 'Pending', supplierId: 's7', categories: 'Cement, iron rods', docs: ['Business Registration Certificate.pdf', 'National ID – Owner.jpg', 'Warehouse photo.jpg'] },
        { id: 'VA-116', business: 'Kono Hardware & General Merchandise', owner: 'Sahr Fillie', region: 'Kono', type: 'Wholesaler', phone: '+232 76 515 333', submitted: ago(3), status: 'Pending', supplierId: 's11', categories: 'Hardware, household', docs: ['Business Registration Certificate.pdf', 'Passport – Owner.pdf'] },
        { id: 'VA-112', business: 'Kabala Vegetable Growers', owner: 'Musa Mansaray', region: 'Makeni', type: 'Cooperative', phone: '+232 78 301 101', submitted: ago(9), status: 'Approved', categories: 'Fresh vegetables', docs: ['Cooperative Certificate.pdf'] },
        { id: 'VA-109', business: 'Quick Cash Imports', owner: 'Unknown', region: 'Freetown', type: 'Wholesaler', phone: '+232 30 000 000', submitted: ago(14), status: 'Rejected', categories: 'Electronics', docs: ['blurry_id.jpg'], reason: 'Documents unreadable; business not registered.' }
      ],
      users: [
        { id: 'U-1001', name: 'Aminata Kamara', business: 'Kamara General Store', role: 'Customer', region: 'Freetown', joined: ago(120), status: 'Active' },
        { id: 'U-1002', name: 'Mohamed Sesay', business: 'Kambia Agro Ltd', role: 'Vendor', region: 'Makeni', joined: ago(200), status: 'Active' },
        { id: 'U-1003', name: 'Ibrahim Koroma', business: 'Tonkolili Foods', role: 'Customer', region: 'Makeni', joined: ago(90), status: 'Active' },
        { id: 'U-1004', name: 'Bintu Jalloh', business: "Bintu's Mini-Mart", role: 'Customer', region: 'Freetown', joined: ago(75), status: 'Active' },
        { id: 'U-1005', name: 'Joseph Lahai', business: 'Bo Hardware Hub', role: 'Vendor', region: 'Bo', joined: ago(180), status: 'Active' },
        { id: 'U-1006', name: 'Kadiatu Turay', business: 'Lungi Provision Store', role: 'Customer', region: 'Port Loko', joined: ago(60), status: 'Active' },
        { id: 'U-1007', name: 'Sahr Fillie', business: 'Kono Hardware & General Merchandise', role: 'Vendor', region: 'Kono', joined: ago(3), status: 'Pending' },
        { id: 'U-1008', name: 'Abu Bakarr Kanu', business: 'Waterloo Supermarket', role: 'Customer', region: 'Freetown', joined: ago(40), status: 'Active' },
        { id: 'U-1009', name: 'Christiana Gbla', business: 'Kenema Trading Co.', role: 'Vendor', region: 'Kenema', joined: ago(160), status: 'Active' },
        { id: 'U-1010', name: 'Unknown', business: 'Quick Cash Imports', role: 'Vendor', region: 'Freetown', joined: ago(14), status: 'Suspended' }
      ],
      disputes: [
        { id: 'D-306', by: 'Bo Builders Ltd', against: 'Kono Hardware & General Merchandise', order: 'ORD-1988', issue: 'Received 190 bags of cement instead of 200.', opened: ago(1), status: 'Open' },
        { id: 'D-305', by: 'Waterloo Supermarket', against: 'Kenema Trading Co.', order: 'ORD-2011', issue: 'Delivery arrived 3 days late; some noodles cartons damaged.', opened: ago(4), status: 'Open' },
        { id: 'D-301', by: 'Lungi Provision Store', against: 'Kambia Agro Ltd', order: 'ORD-2044', issue: 'One palm oil jerrycan leaking.', opened: ago(14), status: 'Resolved', resolution: 'Vendor replaced the jerrycan.' }
      ],
      flagged: [
        { id: 'F-21', kind: 'Review', item: '"Best prices!!! call 0777… for cheap rice"', on: 'Freetown Wholesale Depot', reason: 'Spam / advertising', at: ago(2), status: 'Open' },
        { id: 'F-20', kind: 'Product', item: 'Iron Rods 12mm listed at Le 12', on: 'Bombali Building Supplies', reason: 'Price looks wrong', at: ago(3), status: 'Open' }
      ],
      banners: [
        { id: 'B1', title: 'Rainy-season stock-up', text: 'Cement, iron rods and zinc sheets from verified suppliers in Bo and Makeni – compare and save.', cta: 'Shop building materials', link: '#/c/browse?cat=building', img: 'cement-50', from: '#3B1670', to: '#6D33B5', active: true },
        { id: 'B2', title: 'Buy local rice direct from the mills', text: 'Sewa Valley and Kambia Agro now deliver 50kg bags to Freetown in 2–3 days.', cta: 'See rice offers', link: '#/c/browse?q=rice', img: 'local-rice-50', from: '#C4540A', to: '#F57C1F', active: true },
        { id: 'B3', title: 'New: Smart Supplier Score', text: 'Tell us what matters most – price, distance, stock – and we rank suppliers for you.', cta: 'Try the comparison tool', link: '#/c/compare', img: 'palmoil-20', from: '#2C1252', to: '#E0650E', active: true },
        { id: 'B4', title: 'Christmas FMCG deals', text: 'Beverages and provisions at wholesale prices for the festive season.', cta: 'Browse beverages', link: '#/c/browse?cat=beverage', img: 'softdrink-crate', from: '#53239A', to: '#C4540A', active: false }
      ],
      commissions: { grains: 2, oils: 2, provision: 2.5, beverage: 2.5, building: 1.5, agro: 1.5, household: 2.5, produce: 2 },
      settings: { smsOtp: true, guestBrowsing: true, autoApproveReviews: false, maintenance: false, minRating: 3, currency: 'Le (New Leone)' },
      extraCategories: [],
      payouts: [
        { id: 'PO-0088', supplierId: 's1', amount: 15000, method: 'Orange Money', account: '+232 76 410 220', at: ago(2), status: 'Pending' },
        { id: 'PO-0087', supplierId: 's2', amount: 32000, method: 'Bank Transfer', account: 'Rokel Commercial Bank ••• 4471', at: ago(2, 5), status: 'Pending' },
        { id: 'PO-0086', supplierId: 's8', amount: 18500, method: 'Afrimoney', account: '+232 30 700 345', at: ago(3), status: 'Pending' },
        { id: 'PO-0081', supplierId: 's1', amount: 20000, method: 'Orange Money', account: '+232 76 410 220', at: ago(18), status: 'Paid' },
        { id: 'PO-0077', supplierId: 's4', amount: 54000, method: 'Bank Transfer', account: 'Sierra Leone Commercial Bank ••• 0921', at: ago(25), status: 'Paid' }
      ],
      vendorEarlierEarnings: 61250,
      verification: { status: 'Verified', docs: ['Business Registration Certificate (OARG).pdf', 'NRA Tax Clearance 2026.pdf', 'National ID – Mohamed Sesay.jpg'], verifiedOn: ago(150) },
      audit: [
        a('Fatmata Conteh', 'Approved vendor application', 'VA-112 Kabala Vegetable Growers', ago(9)),
        a('Fatmata Conteh', 'Rejected vendor application', 'VA-109 Quick Cash Imports', ago(14)),
        a('System', 'Commission rate updated', 'Building Materials 2% → 1.5%', ago(16)),
        a('Fatmata Conteh', 'Approved payout', 'PO-0081 Kambia Agro Ltd – Le 20,000', ago(17)),
        a('Fatmata Conteh', 'Suspended user', 'U-1010 Quick Cash Imports', ago(14)),
        a('Mohamed Sesay', 'Updated product stock', 'Parboiled Rice (50kg) → 640', ago(1)),
        a('Aminata Kamara', 'Placed order', 'ORD-2053 Sewa Valley Rice Mills', ago(2))
      ]
    };
    function n(text, icon, link, at, read) { return { id: 'N' + Math.random().toString(36).slice(2, 8), text, icon, link, at, read: !!read }; }
    function a(who, action, detail, at) { return { who, action, detail, at }; }
  }
  function mkOrder(id, mine, buyer, supplierId, lines, deliveryFee, status, rfq, daysAgo, pay, reviewed) {
    const items = lines.map(([pid, qty, unitPrice]) => {
      const p = D.products.find(x => x.id === pid);
      return { pid, name: p.name, img: p.img, qty, unitPrice };
    });
    const subtotal = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
    const steps = ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered'];
    const timeline = [];
    steps.slice(0, steps.indexOf(status) + 1).forEach((s, k) => timeline.push({ s, at: ago(Math.max(0, daysAgo - k * 0.8)) }));
    return { id, mine, buyer, supplierId, items, subtotal, deliveryFee, serviceFee: Math.round(subtotal * 0.01), total: subtotal + deliveryFee + Math.round(subtotal * 0.01),
      status, rfq, createdAt: ago(daysAgo), payment: { method: pay, status: 'Paid (simulated)' }, deliverTo: mine ? '102 Kissy Road, Freetown' : buyer.split(', ')[1], delivery: 'Supplier delivery', timeline, reviewed: !!reviewed };
  }

  let S;
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) { S = JSON.parse(raw); if (S.v === 1) return; } } catch (e) { /* storage blocked – use memory */ }
    S = seed();
  }
  WM.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  WM.reset = () => { try { localStorage.removeItem(KEY); } catch (e) { } S = seed(); WM.save(); };
  load();
  WM.S = () => S;
  WM.nextId = (prefix) => prefix + '-' + (++S.seq);

  /* ------------------------------------------------------------------
     HELPERS
     ------------------------------------------------------------------ */
  WM.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  WM.money = (n) => 'Le ' + Math.round(n).toLocaleString('en-US');
  WM.num = (n) => Math.round(n).toLocaleString('en-US');
  WM.date = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  WM.dt = (iso) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  WM.rel = (iso) => {
    const m = Math.round((Date.now() - new Date(iso)) / 60000);
    if (m < 0) return 'in ' + Math.round(-m / 1440) + ' days';
    if (m < 1) return 'just now'; if (m < 60) return m + ' min ago';
    const h = Math.round(m / 60); if (h < 24) return h + ' hr ago';
    const d = Math.round(h / 24); return d === 1 ? 'yesterday' : d + ' days ago';
  };
  WM.sup = (id) => S.suppliers.find(s => s.id === id);
  WM.prod = (id) => S.products.find(p => p.id === id);
  WM.cat = (id) => D.categories.concat(S.extraCategories).find(c => c.id === id) || { name: id, icon: 'box' };
  WM.dist = (a, b) => (D.distances[a] && D.distances[a][b]) || 200;
  WM.initials = (name) => name.split(/\s+/).filter(w => /[A-Za-z]/.test(w[0])).slice(0, 2).map(w => w[0]).join('').toUpperCase();

  /* Picture loader: tries images/products/NAME.jpg → .png → .svg (drawn illustration).
     So to use a real photo, just drop "NAME.jpg" into images/products. */
  WM.img = (name, alt, extra) => {
    if (name && name.indexOf('data:') === 0) return `<img src="${name}" alt="${WM.esc(alt || '')}" ${extra || ''}>`;
    const base = 'images/products/' + (name || 'placeholder');
    return `<img src="${base}.jpg" data-fb="${base}.png|${base}.svg" alt="${WM.esc(alt || '')}" loading="lazy" onerror="WM.imgFallback(this)" ${extra || ''}>`;
  };
  WM.imgFallback = (el) => {
    const list = (el.getAttribute('data-fb') || '').split('|').filter(Boolean);
    if (!list.length) { el.onerror = null; el.src = 'images/products/placeholder.svg'; return; }
    el.setAttribute('data-fb', list.slice(1).join('|'));
    el.src = list[0];
  };

  WM.stars = (r) => { let s = ''; for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? '★' : '<span class="e">★</span>'; return `<span class="stars">${s}</span>`; };
  WM.verified = (s, txt) => s.verified ? `<span class="verified" title="Verified by SaloneSupply">${I('shield')}${txt === false ? '' : 'Verified'}</span>` : `<span class="pill grey">Unverified</span>`;
  WM.sLogo = (s, cls) => `<div class="s-logo ${cls || ''}" style="background:${s.color}">${WM.initials(s.name)}</div>`;
  WM.stockTag = (p) => p.stock <= 0 ? '<span class="stock out">Out of stock</span>' : p.stock < 100 ? `<span class="stock low">Low stock · ${WM.num(p.stock)}</span>` : `<span class="stock">In stock · ${WM.num(p.stock)}</span>`;
  const STATUS = { Pending: 'amber', Confirmed: 'blue', Processing: 'blue', Dispatched: 'orange', Delivered: 'green', Cancelled: 'red', Open: 'amber', Quoted: 'blue', Accepted: 'green', Closed: 'grey', Submitted: 'blue', Declined: 'red', Approved: 'green', Rejected: 'red', Paid: 'green', Active: 'green', Suspended: 'red', Resolved: 'green', Verified: 'green', 'Under review': 'amber', Draft: 'grey', Removed: 'grey', Dismissed: 'grey' };
  WM.status = (s) => `<span class="pill ${STATUS[s] || ''}">${WM.esc(s)}</span>`;

  /* ------------------------------------------------------------------
     TOASTS, MODALS, TOOLTIP
     ------------------------------------------------------------------ */
  WM.toast = (msg, kind) => {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.innerHTML = I(kind === 'warn' ? 'alert' : kind === 'info' ? 'info' : 'check') + `<span>${msg}</span>`;
    box.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = '.3s'; }, 2800);
    setTimeout(() => t.remove(), 3200);
  };
  WM.modal = (title, body, foot, opts) => {
    WM.closeModal();
    const bg = document.createElement('div');
    bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${opts && opts.wide ? 'wide' : ''}"><div class="modal-head"><h3>${title}</h3><button class="icon-btn" data-act="closeModal">${I('x')}</button></div><div class="modal-body">${body}</div>${foot ? `<div class="modal-foot">${foot}</div>` : ''}</div>`;
    bg.addEventListener('click', e => { if (e.target === bg) WM.closeModal(); });
    document.body.appendChild(bg);
    return bg;
  };
  WM.closeModal = () => document.querySelectorAll('.modal-bg').forEach(m => m.remove());
  const tip = document.createElement('div'); tip.className = 'tip';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(tip));
  document.addEventListener('mousemove', e => {
    const t = e.target.closest && e.target.closest('[data-tip]');
    if (t) { tip.innerHTML = t.getAttribute('data-tip'); tip.style.display = 'block'; tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY - 10) + 'px'; }
    else tip.style.display = 'none';
  });

  /* ------------------------------------------------------------------
     CHARTS (simple SVG bar & line charts, with hover tooltips)
     ------------------------------------------------------------------ */
  WM.barChart = (labels, values, opts) => {
    opts = opts || {};
    const W = 640, H = opts.h || 240, pl = 56, pb = 28, pt = 12, pr = 8;
    const max = Math.max(...values) * 1.15 || 1;
    const step = niceStep(max);
    const top = Math.ceil(max / step) * step;
    const bw = (W - pl - pr) / values.length;
    let g = '';
    for (let v = 0; v <= top; v += step) {
      const y = pt + (H - pt - pb) * (1 - v / top);
      g += `<line class="gl" x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}"/><text class="ax" x="${pl - 8}" y="${y + 4}" text-anchor="end">${short(v)}</text>`;
    }
    values.forEach((v, i) => {
      const h = (H - pt - pb) * (v / top), x = pl + i * bw + bw * 0.22, w = bw * 0.56, y = H - pb - h;
      const col = opts.highlightLast && i === values.length - 1 ? 'var(--o500)' : (opts.color || 'var(--p500)');
      g += `<path class="bar-r" d="M${x} ${H - pb} V${y + 4} Q${x} ${y} ${x + 4} ${y} H${x + w - 4} Q${x + w} ${y} ${x + w} ${y + 4} V${H - pb} Z" fill="${col}" data-tip="<b>${labels[i]}</b><br>${opts.money === false ? WM.num(v) + (opts.unit || '') : WM.money(v)}"/>`;
      g += `<text class="ax" x="${x + w / 2}" y="${H - 8}" text-anchor="middle">${labels[i]}</text>`;
    });
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${WM.esc(opts.title || 'Bar chart')}">${g}</svg></div>`;
  };
  WM.lineChart = (labels, values, opts) => {
    opts = opts || {};
    const W = 640, H = opts.h || 240, pl = 56, pb = 28, pt = 12, pr = 12;
    const max = Math.max(...values) * 1.15 || 1, step = niceStep(max), top = Math.ceil(max / step) * step;
    const x = i => pl + (W - pl - pr) * (i / (values.length - 1)), y = v => pt + (H - pt - pb) * (1 - v / top);
    let g = '';
    for (let v = 0; v <= top; v += step) g += `<line class="gl" x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${pl - 8}" y="${y(v) + 4}" text-anchor="end">${short(v)}</text>`;
    const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    g += `<polygon points="${pl},${H - pb} ${pts} ${x(values.length - 1)},${H - pb}" fill="var(--p500)" opacity=".08"/>`;
    g += `<polyline points="${pts}" fill="none" stroke="var(--p500)" stroke-width="2.5" stroke-linejoin="round"/>`;
    values.forEach((v, i) => {
      g += `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="#fff" stroke="var(--p500)" stroke-width="2"/><circle cx="${x(i)}" cy="${y(v)}" r="14" fill="transparent" data-tip="<b>${labels[i]}</b><br>${opts.money === false ? WM.num(v) : WM.money(v)}"/>`;
      g += `<text class="ax" x="${x(i)}" y="${H - 8}" text-anchor="middle">${labels[i]}</text>`;
    });
    return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${WM.esc(opts.title || 'Line chart')}">${g}</svg></div>`;
  };
  WM.hbars = (rows, money) => {
    const max = Math.max(...rows.map(r => r[1])) || 1;
    return rows.map(r => `<div class="hbar"><div class="lab">${WM.esc(r[0])}</div><div class="track2"><i style="width:${(r[1] / max * 100).toFixed(1)}%"></i></div><div class="val">${money === false ? WM.num(r[1]) : WM.money(r[1])}</div></div>`).join('');
  };
  function niceStep(max) { const raw = max / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))); const n = raw / mag; return (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * mag; }
  function short(v) { return v >= 1e6 ? (v / 1e6).toFixed(1).replace('.0', '') + 'M' : v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0).replace('.0', '') + 'k' : v; }
  WM.months = (n) => { const out = []; const d = new Date(); for (let i = n - 1; i >= 0; i--) { const m = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(m.toLocaleDateString('en-GB', { month: 'short' })); } return out; };

  /* ------------------------------------------------------------------
     DSS – Weighted scoring engine (the "Smart Supplier Score")
     Each option gets 0–1 per criterion, then weighted average → 0–100%.
       Cost criteria (lower is better):   score = lowest ÷ this value
       Benefit criteria (higher is better): score = this value ÷ highest
     ------------------------------------------------------------------ */
  WM.CRITERIA = [
    { key: 'price', name: 'Price', short: 'Price',  kind: 'cost', color: '#6D33B5', hint: 'Lower unit price is better' },
    { key: 'distance', name: 'Proximity', short: 'Proximity',  kind: 'cost', color: '#F57C1F', hint: 'Closer supplier = cheaper & faster transport' },
    { key: 'stock', name: 'Stock availability', short: 'Stock',  kind: 'benefit', color: '#2B8A8A', hint: 'More stock = more reliable supply' },
    { key: 'moq', name: 'Min. order qty (MOQ)', short: 'MOQ',  kind: 'cost', color: '#B7791F', hint: 'Smaller MOQ = more flexible' },
    { key: 'rating', name: 'Supplier rating', short: 'Rating',  kind: 'benefit', color: '#C2417A', hint: 'Higher rating = more trusted' },
    { key: 'reliability', name: 'AI on-time reliability', short: 'AI reliability', kind: 'benefit', color: '#1E88E5', hint: 'ML-predicted chance the order arrives on time' }
  ];
  /* ML on-time reliability (0-100) from ml/train_reliability_model.py -> js/ml-scores.js.
     Depends on the supplier AND where the buyer is (same-region suppliers score higher). */
  WM.mlScore = (supplierId, buyerRegion) => {
    const t = WM.ML && WM.ML.scores && (WM.ML.scores[buyerRegion] || WM.ML.scores.Freetown);
    return t && t[supplierId] != null ? t[supplierId] : 50;
  };
  WM.mlBadge = (supplierId, buyerRegion) => { const v = WM.mlScore(supplierId, buyerRegion); const c = v >= 65 ? 'green' : v >= 50 ? 'orange' : 'red';
    return `<span class="pill ${c}" title="Machine-learning prediction (${WM.ML ? WM.ML.model : 'model'}) that a typical order reaches ${buyerRegion} on time">AI on-time: ${Math.round(v)}%</span>`; };
  WM.dss = (options, weights) => {
    const total = WM.CRITERIA.reduce((s, c) => s + (+weights[c.key] || 0), 0) || 1;
    const region = (S && S.buyerRegion) || 'Freetown';
    options.forEach(o => { if (o.reliability == null) o.reliability = WM.mlScore(o.supplierId || o.id, o.deliverTo || region); });
    const ext = {};
    WM.CRITERIA.forEach(c => { const vals = options.map(o => o[c.key]); ext[c.key] = { min: Math.min(...vals), max: Math.max(...vals) }; });
    const scored = options.map(o => {
      const parts = {};
      let score = 0;
      WM.CRITERIA.forEach(c => {
        const v = o[c.key];
        const n = c.kind === 'cost' ? (v > 0 ? ext[c.key].min / v : 1) : (ext[c.key].max > 0 ? v / ext[c.key].max : 1);
        parts[c.key] = n * (+weights[c.key] || 0) / total;
        score += parts[c.key];
      });
      return Object.assign({}, o, { score: Math.round(score * 1000) / 10, parts });
    });
    scored.sort((a, b) => b.score - a.score);
    scored.forEach((o, i) => o.rank = i + 1);
    return { list: scored, ext };
  };
  WM.defaultWeights = () => ({ price: 30, distance: 15, stock: 15, moq: 10, rating: 10, reliability: 20 });

  /* ------------------------------------------------------------------
     CART / COMPARE / NOTIFY helpers
     ------------------------------------------------------------------ */
  WM.cartCount = () => S.cart.length;
  WM.addToCart = (pid, qty) => {
    const p = WM.prod(pid); qty = Math.max(qty || p.moq, p.moq);
    const ex = S.cart.find(c => c.pid === pid);
    if (ex) ex.qty += qty; else S.cart.push({ pid, qty });
    WM.save(); WM.toast(`Added ${qty} ${p.unit}${qty > 1 ? 's' : ''} of ${p.name} to cart`); WM.refreshHeader();
  };
  WM.toggleCompare = (pid) => {
    const i = S.compare.indexOf(pid);
    if (i >= 0) S.compare.splice(i, 1);
    else {
      if (S.compare.length >= 4) { WM.toast('You can compare up to 4 offers at a time', 'warn'); return; }
      S.compare.push(pid); WM.toast('Added to comparison', 'info');
    }
    WM.save(); WM.render();
  };
  WM.notify = (role, text, icon, link) => {
    S.notifications[role].unshift({ id: 'N' + Math.random().toString(36).slice(2, 8), text, icon: icon || 'bell', link: link || '', at: new Date().toISOString(), read: false });
    WM.save();
  };
  WM.audit = (who, action, detail) => { S.audit.unshift({ who, action, detail, at: new Date().toISOString() }); WM.save(); };
  WM.unread = (role) => S.notifications[role].filter(n => !n.read).length;

  /* ------------------------------------------------------------------
     ROUTER – the address after "#" decides which page shows
     e.g.  index.html#/c/home   → customer home page
     ------------------------------------------------------------------ */
  const routes = [];
  WM.route = (pattern, role, fn) => {
    const keys = [];
    const rx = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => { keys.push(k); return '([^/]+)'; }) + '$');
    routes.push({ rx, keys, role, fn });
  };
  WM.go = (hash) => { if (location.hash === hash) WM.render(); else location.hash = hash; };
  WM.query = () => { const q = {}; const s = (location.hash.split('?')[1] || ''); s.split('&').filter(Boolean).forEach(kv => { const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' ')); }); return q; };
  WM.render = () => {
    const raw = (location.hash || '#/').slice(1);
    const path = raw.split('?')[0] || '/';
    let match = null, params = {};
    for (const r of routes) { const m = path.match(r.rx); if (m) { match = r; r.keys.forEach((k, i) => params[k] = decodeURIComponent(m[i + 1])); break; } }
    if (!match) { location.hash = '#/'; return; }
    // Role switching: opening a customer/vendor/admin page sets that role (no real login in the demo)
    if (match.role && match.role !== 'public') {
      if (S.role !== match.role) { S.role = match.role; if (match.role !== 'customer') S.guest = false; WM.save(); }
    }
    WM.closeModal();
    const out = match.fn(params, WM.query()) || {};
    const app = document.getElementById('app');
    const shell = match.role === 'customer' ? WM.customerShell : match.role === 'vendor' ? WM.vendorShell : match.role === 'admin' ? WM.adminShell : (out.bare ? (h => h) : WM.publicShell);
    app.innerHTML = shell(out.html || '', out.nav || path, out.title || '');
    document.title = (out.title ? out.title + ' · ' : '') + 'SaloneSupply – Smart B2B Sourcing';
    if (!out.keepScroll) window.scrollTo(0, 0);
    if (out.after) out.after(app);
    WM.renderPresenter();
  };
  window.addEventListener('hashchange', WM.render);

  /* ------------------------------------------------------------------
     CLICK HANDLER – any element with data-act="name" runs WM.acts.name
     ------------------------------------------------------------------ */
  WM.acts = {
    closeModal: () => WM.closeModal(),
    go: (el) => WM.go(el.dataset.href),
    addCart: (el) => { const qi = document.getElementById('qty'); WM.addToCart(el.dataset.pid, el.dataset.useqty && qi ? +qi.value : null); },
    cmp: (el) => WM.toggleCompare(el.dataset.pid),
    menu: (el) => { const m = el.parentElement.querySelector('.menu'); const open = m.classList.contains('open'); document.querySelectorAll('.menu.open').forEach(x => x.classList.remove('open')); if (!open) m.classList.add('open'); },
    sidebar: () => document.querySelector('.sidebar').classList.toggle('open'),
    fav: (el) => { const id = el.dataset.sid, i = S.favourites.indexOf(id); if (i >= 0) { S.favourites.splice(i, 1); WM.toast('Removed from saved suppliers', 'info'); } else { S.favourites.push(id); WM.toast('Supplier saved'); } WM.save(); WM.render(); },
    logout: () => { S.role = null; S.guest = false; WM.save(); WM.toast('You have been logged out', 'info'); WM.go('#/'); },
    readAll: (el) => { S.notifications[el.dataset.role].forEach(n => n.read = true); WM.save(); WM.render(); },
    notif: (el) => { const n = S.notifications[el.dataset.role].find(x => x.id === el.dataset.id); if (n) { n.read = true; WM.save(); if (n.link) WM.go(n.link); else WM.render(); } }
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!e.target.closest('.dropdown')) document.querySelectorAll('.menu.open').forEach(x => x.classList.remove('open'));
    if (!e.target.closest('.presenter')) { const p = document.querySelector('.presenter'); if (p) p.classList.remove('open'); }
    if (el && WM.acts[el.dataset.act]) { e.preventDefault(); WM.acts[el.dataset.act](el, e); }
  });

  /* ------------------------------------------------------------------
     SHARED PIECES OF PAGES
     ------------------------------------------------------------------ */
  WM.logo = (white) => `<a class="logo" href="#/" title="SaloneSupply home"><img src="images/brand/${white ? 'logo-white' : 'logo'}.svg" alt="SaloneSupply – Smart B2B Sourcing"></a>`;
  WM.empty = (icon, title, text, btn) => `<div class="empty"><div class="ic">${I(icon, 'xl')}</div><h3>${title}</h3><p>${text || ''}</p>${btn || ''}</div>`;

  WM.productCard = (p, opts) => {
    const s = WM.sup(p.supplierId), on = S.compare.includes(p.id), base = opts && opts.vendor ? '#/v' : '#/c';
    return `<div class="p-card">
      <button class="cmp-toggle ${on ? 'on' : ''}" data-act="cmp" data-pid="${p.id}" title="Add to comparison">${I(on ? 'check' : 'scale', 'sm')}${on ? 'Comparing' : 'Compare'}</button>
      <div class="img" data-act="go" data-href="${base}/product/${p.id}">${WM.img(p.img, p.name)}</div>
      <div class="body">
        <div class="name" data-act="go" data-href="${base}/product/${p.id}">${WM.esc(p.name)}</div>
        <div class="sup"><a href="#/c/supplier/${s.id}">${WM.esc(s.name)}</a> ${s.verified ? WM.verified(s, false) : ''}</div>
        <div class="sup">${I('pin', 'sm')}${s.region} · ${WM.stars(s.rating)} ${s.rating}</div>
        <div class="price">${WM.money(p.price)} <small>/ ${p.unit}</small></div>
        <div class="meta"><span>MOQ: <b>${p.moq} ${p.unit}s</b></span>${WM.stockTag(p)}</div>
        <div class="actions">
          <button class="btn btn-outline-p btn-sm" data-act="go" data-href="#/c/rfq/new?pid=${p.id}">${I('file', 'sm')}Quote</button>
          <button class="btn btn-primary btn-sm" data-act="addCart" data-pid="${p.id}">${I('cart', 'sm')}Add</button>
        </div>
      </div></div>`;
  };
  WM.supplierCard = (s) => {
    const n = S.products.filter(p => p.supplierId === s.id).length;
    return `<div class="s-card">
      <div class="row">${WM.sLogo(s)}<div class="grow"><a href="#/c/supplier/${s.id}"><h4 class="mt0" style="margin:0">${WM.esc(s.name)}</h4></a>
      <div class="small muted">${s.type} · ${I('pin', 'sm')} ${s.region}</div></div></div>
      <div class="row between small"><span>${WM.stars(s.rating)} <b>${s.rating}</b> <span class="muted">(${s.reviews})</span></span>${WM.verified(s)}</div>
      <div class="row between small muted"><span>${n} products</span><span>${s.onTime}% on-time</span><span>Replies ~${s.responseHrs}h</span></div>
      <div class="row"><button class="btn btn-outline btn-sm grow" data-act="go" data-href="#/c/supplier/${s.id}">View profile</button><button class="btn btn-purple btn-sm grow" data-act="go" data-href="#/c/rfq/new?sid=${s.id}">Request quote</button></div>
    </div>`;
  };
  WM.trackBar = (status) => {
    const st = ['Pending', 'Confirmed', 'Processing', 'Dispatched', 'Delivered'], ic = ['file', 'check', 'box', 'truck', 'home'];
    const k = st.indexOf(status);
    return `<div class="track"><div class="fill" style="width:${Math.max(0, k) / 4 * 88}%"></div>${st.map((s, i) => `<div class="st ${i <= k ? 'done' : ''}"><div class="c">${I(ic[i], 'sm')}</div>${s === 'Pending' ? 'Placed' : s}</div>`).join('')}</div>`;
  };

  /* QR-style verification badge (decorative – real QR comes with the mobile app) */
  WM.qr = (seedStr) => {
    let h = 0; for (const c of seedStr) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => (h = (h * 1103515245 + 12345) >>> 0) / 4294967296;
    const N = 25; let r = '';
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#1F0D38"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#1F0D38"/>`;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if ((x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9)) continue;
      if (rnd() > 0.52) r += `<rect x="${x}" y="${y}" width="1" height="1" fill="#1F0D38"/>`;
    }
    return `<svg class="qr" viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges">${r}${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}<rect x="10" y="10" width="5" height="5" rx="1" fill="#F57C1F"/></svg>`;
  };
})(window.WM);
