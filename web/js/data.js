/* =====================================================================
   SaloneSupply – DEMO DATA
   ---------------------------------------------------------------------
   Everything you see in the demo (suppliers, products, prices, orders…)
   comes from THIS file. There is no database yet – this is "pretend"
   data for the frontend presentation.

   ✏️  You can safely edit names, prices, stock numbers, etc. below.
       Keep the commas and quotation marks exactly as they are.
   💰 Prices are in NEW Leones (Le), e.g. 850 = Le 850.
   🖼️  "img" is the picture name inside images/products/ (see GUIDE).
   ===================================================================== */
window.WM = window.WM || {};

WM.DATA = {
  appName: "SaloneSupply",
  tagline: "Smart B2B Sourcing",

  /* ---------- Regions / districts the platform covers ---------- */
  regions: ["Freetown", "Bo", "Kenema", "Makeni", "Port Loko", "Kono"],

  /* Approximate road distance in km between towns (used by the DSS "Proximity" score) */
  distances: {
    "Freetown":  { "Freetown": 15,  "Bo": 250, "Kenema": 300, "Makeni": 185, "Port Loko": 120, "Kono": 330 },
    "Bo":        { "Freetown": 250, "Bo": 10,  "Kenema": 70,  "Makeni": 190, "Port Loko": 220, "Kono": 180 },
    "Kenema":    { "Freetown": 300, "Bo": 70,  "Kenema": 10,  "Makeni": 230, "Port Loko": 270, "Kono": 120 },
    "Makeni":    { "Freetown": 185, "Bo": 190, "Kenema": 230, "Makeni": 10,  "Port Loko": 85,  "Kono": 160 },
    "Port Loko": { "Freetown": 120, "Bo": 220, "Kenema": 270, "Makeni": 85,  "Port Loko": 10,  "Kono": 240 },
    "Kono":      { "Freetown": 330, "Bo": 180, "Kenema": 120, "Makeni": 160, "Port Loko": 240, "Kono": 10 }
  },

  /* ---------- Product categories ---------- */
  categories: [
    { id: "grains",    name: "Rice & Grains",        icon: "grain" },
    { id: "oils",      name: "Cooking Oils",         icon: "drop" },
    { id: "provision", name: "Provisions (FMCG)",    icon: "box" },
    { id: "beverage",  name: "Beverages",            icon: "bottle" },
    { id: "building",  name: "Building Materials",   icon: "brick" },
    { id: "agro",      name: "Agro Inputs",          icon: "leaf" },
    { id: "household", name: "Household & Cleaning", icon: "spark" },
    { id: "produce",   name: "Cash Crops & Produce", icon: "bean" }
  ],

  businessTypes: ["Wholesaler", "Distributor", "Manufacturer", "Cooperative"],

  /* ---------- Suppliers (vendors) ---------- */
  suppliers: [
    { id: "s1",  name: "Kambia Agro Ltd",                  region: "Makeni",    address: "12 Azzolini Highway, Makeni", type: "Wholesaler",   rating: 4.9, reviews: 42, verified: true,  since: 2014, onTime: 97, responseHrs: 2,  phone: "+232 76 410 220", color: "#2e7d32", about: "Leading Northern Province wholesaler of rice, grains and palm oil, supplying shops and restaurants across Bombali, Tonkolili and Freetown." },
    { id: "s2",  name: "Bo Hardware Hub",                  region: "Bo",        address: "45 Dambara Road, Bo",         type: "Distributor",  rating: 4.7, reviews: 31, verified: true,  since: 2012, onTime: 93, responseHrs: 3,  phone: "+232 78 220 114", color: "#ef6c00", about: "Authorised distributor of cement, iron rods, roofing sheets and paint for contractors in the Southern Province." },
    { id: "s3",  name: "Kenema Trading Co.",               region: "Kenema",    address: "8 Hangha Road, Kenema",       type: "Wholesaler",   rating: 4.5, reviews: 27, verified: true,  since: 2016, onTime: 90, responseHrs: 4,  phone: "+232 77 301 560", color: "#1565c0", about: "Fast-moving consumer goods (FMCG) wholesaler serving retailers across Kenema, Kailahun and Kono." },
    { id: "s4",  name: "Freetown Wholesale Depot",         region: "Freetown",  address: "102 Kissy Road, Freetown",    type: "Wholesaler",   rating: 4.6, reviews: 58, verified: true,  since: 2010, onTime: 95, responseHrs: 1,  phone: "+232 76 999 010", color: "#c62828", about: "Bulk importer and wholesaler of rice, sugar, flour, oil and provisions with a large warehouse in the East End." },
    { id: "s5",  name: "Sewa Valley Rice Mills",           region: "Bo",        address: "Tikonko Road, Bo",            type: "Manufacturer", rating: 4.8, reviews: 36, verified: true,  since: 2015, onTime: 96, responseHrs: 3,  phone: "+232 79 445 230", color: "#558b2f", about: "Mills and packages locally grown Sierra Leonean rice and supplies improved rice seed to farmer groups." },
    { id: "s6",  name: "Gola Palm Oil Cooperative",        region: "Kenema",    address: "Blama Road, Kenema",          type: "Cooperative",  rating: 4.4, reviews: 19, verified: true,  since: 2018, onTime: 88, responseHrs: 6,  phone: "+232 30 552 818", color: "#d84315", about: "Farmer-owned cooperative producing red palm oil from smallholder plantations in the Gola forest area." },
    { id: "s7",  name: "Bombali Building Supplies",        region: "Makeni",    address: "Teko Barracks Road, Makeni",  type: "Distributor",  rating: 4.3, reviews: 22, verified: false, since: 2019, onTime: 89, responseHrs: 5,  phone: "+232 75 120 774", color: "#6d4c41", about: "Cement, iron rods and building materials for the Northern Province. Verification documents under review." },
    { id: "s8",  name: "Wellington Beverages Distributors",region: "Freetown",  address: "Wellington Industrial Estate, Freetown", type: "Distributor", rating: 4.6, reviews: 44, verified: true, since: 2013, onTime: 94, responseHrs: 2, phone: "+232 76 700 345", color: "#00838f", about: "Distributor of soft drinks, malt drinks and bottled water to shops, bars and supermarkets." },
    { id: "s9",  name: "Port Loko Farm Inputs",            region: "Port Loko", address: "Lunsar Road, Port Loko",      type: "Distributor",  rating: 4.2, reviews: 14, verified: true,  since: 2020, onTime: 86, responseHrs: 8,  phone: "+232 78 640 012", color: "#2e7d32", about: "Fertilizers, seeds and farm tools for farmers and agro-dealers in the North-West." },
    { id: "s10", name: "Eastern Cocoa & Coffee Traders",   region: "Kenema",    address: "Dama Road, Kenema",           type: "Wholesaler",   rating: 4.5, reviews: 17, verified: true,  since: 2011, onTime: 92, responseHrs: 5,  phone: "+232 77 880 901", color: "#5d4037", about: "Buyers and bulk sellers of dried cocoa, robusta coffee and ginger from Kenema, Kailahun and Kono districts." },
    { id: "s11", name: "Kono Hardware & General Merchandise", region: "Kono",   address: "Main Motor Road, Koidu",      type: "Wholesaler",   rating: 4.1, reviews: 11, verified: false, since: 2021, onTime: 84, responseHrs: 10, phone: "+232 76 515 333", color: "#455a64", about: "General merchandise and hardware wholesaler serving Koidu town and surrounding chiefdoms." },
    { id: "s12", name: "Lumley CleanHome Distributors",    region: "Freetown",  address: "Lumley Beach Road, Freetown", type: "Distributor",  rating: 4.4, reviews: 25, verified: true,  since: 2017, onTime: 91, responseHrs: 3,  phone: "+232 79 222 678", color: "#00897b", about: "Soap, detergent and household cleaning products for retailers, hotels and institutions." }
  ],

  /* ---------- Products (each row = one supplier's offer) ----------
     type  = product group. Offers with the same type can be compared in the DSS.
     price = Le per unit, moq = minimum order quantity, lead = delivery days */
  products: [
    { id: "p1",  type: "rice-50",        supplierId: "s1",  name: "Parboiled Rice (50kg bag)",           category: "grains",    unit: "bag",    price: 850,  moq: 20,  stock: 640,  lead: 2, img: "rice-50" },
    { id: "p2",  type: "rice-50",        supplierId: "s4",  name: "Parboiled Rice (50kg bag)",           category: "grains",    unit: "bag",    price: 890,  moq: 50,  stock: 1200, lead: 1, img: "rice-50" },
    { id: "p3",  type: "rice-50",        supplierId: "s5",  name: "Parboiled Rice (50kg bag)",           category: "grains",    unit: "bag",    price: 820,  moq: 30,  stock: 380,  lead: 3, img: "rice-50" },
    { id: "p4",  type: "rice-50",        supplierId: "s3",  name: "Parboiled Rice (50kg bag)",           category: "grains",    unit: "bag",    price: 870,  moq: 25,  stock: 150,  lead: 3, img: "rice-50" },
    { id: "p5",  type: "local-rice-50",  supplierId: "s5",  name: "Local Country Rice (50kg bag)",       category: "grains",    unit: "bag",    price: 780,  moq: 20,  stock: 260,  lead: 3, img: "local-rice-50" },
    { id: "p6",  type: "local-rice-50",  supplierId: "s1",  name: "Local Country Rice (50kg bag)",       category: "grains",    unit: "bag",    price: 800,  moq: 15,  stock: 190,  lead: 2, img: "local-rice-50" },
    { id: "p7",  type: "palmoil-20",     supplierId: "s1",  name: "Red Palm Oil (20L jerrycan)",         category: "oils",      unit: "jerrycan", price: 420, moq: 10, stock: 310, lead: 2, img: "palmoil-20" },
    { id: "p8",  type: "palmoil-20",     supplierId: "s6",  name: "Red Palm Oil (20L jerrycan)",         category: "oils",      unit: "jerrycan", price: 395, moq: 20, stock: 520, lead: 4, img: "palmoil-20" },
    { id: "p9",  type: "palmoil-20",     supplierId: "s3",  name: "Red Palm Oil (20L jerrycan)",         category: "oils",      unit: "jerrycan", price: 440, moq: 10, stock: 90,  lead: 3, img: "palmoil-20" },
    { id: "p10", type: "vegoil-20",      supplierId: "s4",  name: "Vegetable Oil (20L jerrycan)",        category: "oils",      unit: "jerrycan", price: 690, moq: 10, stock: 400, lead: 1, img: "vegoil-20" },
    { id: "p11", type: "vegoil-20",      supplierId: "s3",  name: "Vegetable Oil (20L jerrycan)",        category: "oils",      unit: "jerrycan", price: 710, moq: 5,  stock: 120, lead: 3, img: "vegoil-20" },
    { id: "p12", type: "sugar-50",       supplierId: "s4",  name: "Granulated Sugar (50kg bag)",         category: "grains",    unit: "bag",    price: 1150, moq: 20,  stock: 520,  lead: 1, img: "sugar-50" },
    { id: "p13", type: "sugar-50",       supplierId: "s3",  name: "Granulated Sugar (50kg bag)",         category: "grains",    unit: "bag",    price: 1180, moq: 10,  stock: 140,  lead: 3, img: "sugar-50" },
    { id: "p14", type: "flour-50",       supplierId: "s4",  name: "Wheat Flour (50kg bag)",              category: "grains",    unit: "bag",    price: 820,  moq: 20,  stock: 450,  lead: 1, img: "flour-50" },
    { id: "p15", type: "onions-25",      supplierId: "s1",  name: "Onions (25kg mesh bag)",              category: "produce",   unit: "bag",    price: 380,  moq: 10,  stock: 120,  lead: 2, img: "onions-25" },
    { id: "p16", type: "groundnut-25",   supplierId: "s1",  name: "Groundnuts (25kg bag)",               category: "produce",   unit: "bag",    price: 520,  moq: 10,  stock: 85,   lead: 2, img: "groundnut-25" },
    { id: "p17", type: "garri-25",       supplierId: "s5",  name: "Garri – Cassava Flakes (25kg)",       category: "grains",    unit: "bag",    price: 300,  moq: 20,  stock: 230,  lead: 3, img: "garri-25" },
    { id: "p18", type: "tomato-ctn",     supplierId: "s3",  name: "Tomato Paste (carton of 50 tins)",    category: "provision", unit: "carton", price: 360,  moq: 10,  stock: 300,  lead: 3, img: "tomato-ctn" },
    { id: "p19", type: "tomato-ctn",     supplierId: "s4",  name: "Tomato Paste (carton of 50 tins)",    category: "provision", unit: "carton", price: 345,  moq: 20,  stock: 600,  lead: 1, img: "tomato-ctn" },
    { id: "p20", type: "milk-ctn",       supplierId: "s3",  name: "Powdered Milk Sachets (carton)",      category: "provision", unit: "carton", price: 610,  moq: 5,   stock: 160,  lead: 3, img: "milk-ctn" },
    { id: "p21", type: "noodles-ctn",    supplierId: "s3",  name: "Instant Noodles (carton of 40)",      category: "provision", unit: "carton", price: 150,  moq: 20,  stock: 800,  lead: 3, img: "noodles-ctn" },
    { id: "p22", type: "noodles-ctn",    supplierId: "s4",  name: "Instant Noodles (carton of 40)",      category: "provision", unit: "carton", price: 145,  moq: 50,  stock: 1500, lead: 1, img: "noodles-ctn" },
    { id: "p23", type: "seasoning-ctn",  supplierId: "s3",  name: "Seasoning Cubes (carton)",            category: "provision", unit: "carton", price: 230,  moq: 10,  stock: 420,  lead: 3, img: "seasoning-ctn" },
    { id: "p24", type: "soap-ctn",       supplierId: "s12", name: "Bar Soap (carton of 36)",             category: "household", unit: "carton", price: 270,  moq: 10,  stock: 350,  lead: 2, img: "soap-ctn" },
    { id: "p25", type: "soap-ctn",       supplierId: "s11", name: "Bar Soap (carton of 36)",             category: "household", unit: "carton", price: 285,  moq: 5,   stock: 80,   lead: 4, img: "soap-ctn" },
    { id: "p26", type: "detergent-ctn",  supplierId: "s12", name: "Detergent Powder (20 x 1kg carton)",  category: "household", unit: "carton", price: 330,  moq: 10,  stock: 260,  lead: 2, img: "detergent-ctn" },
    { id: "p27", type: "softdrink-crate",supplierId: "s8",  name: "Soft Drinks (crate of 24)",           category: "beverage",  unit: "crate",  price: 180,  moq: 20,  stock: 900,  lead: 1, img: "softdrink-crate" },
    { id: "p28", type: "softdrink-crate",supplierId: "s3",  name: "Soft Drinks (crate of 24)",           category: "beverage",  unit: "crate",  price: 190,  moq: 10,  stock: 240,  lead: 3, img: "softdrink-crate" },
    { id: "p29", type: "water-pack",     supplierId: "s8",  name: "Bottled Water (12 x 1.5L pack)",      category: "beverage",  unit: "pack",   price: 75,   moq: 50,  stock: 2000, lead: 1, img: "water-pack" },
    { id: "p30", type: "malt-crate",     supplierId: "s8",  name: "Malt Drink (crate of 24)",            category: "beverage",  unit: "crate",  price: 260,  moq: 10,  stock: 380,  lead: 1, img: "malt-crate" },
    { id: "p31", type: "cement-50",      supplierId: "s2",  name: "Portland Cement (50kg bag)",          category: "building",  unit: "bag",    price: 165,  moq: 50,  stock: 2400, lead: 2, img: "cement-50" },
    { id: "p32", type: "cement-50",      supplierId: "s7",  name: "Portland Cement (50kg bag)",          category: "building",  unit: "bag",    price: 158,  moq: 100, stock: 1800, lead: 3, img: "cement-50" },
    { id: "p33", type: "cement-50",      supplierId: "s11", name: "Portland Cement (50kg bag)",          category: "building",  unit: "bag",    price: 172,  moq: 40,  stock: 600,  lead: 4, img: "cement-50" },
    { id: "p34", type: "rods-12",        supplierId: "s2",  name: "Iron Rods 12mm (bundle of 10)",       category: "building",  unit: "bundle", price: 1250, moq: 5,   stock: 300,  lead: 2, img: "rods-12" },
    { id: "p35", type: "rods-12",        supplierId: "s7",  name: "Iron Rods 12mm (bundle of 10)",       category: "building",  unit: "bundle", price: 1180, moq: 10,  stock: 140,  lead: 3, img: "rods-12" },
    { id: "p36", type: "roofing",        supplierId: "s2",  name: "Zinc Roofing Sheets (bundle of 10)",  category: "building",  unit: "bundle", price: 950,  moq: 5,   stock: 210,  lead: 2, img: "roofing" },
    { id: "p37", type: "roofing",        supplierId: "s11", name: "Zinc Roofing Sheets (bundle of 10)",  category: "building",  unit: "bundle", price: 990,  moq: 3,   stock: 60,   lead: 4, img: "roofing" },
    { id: "p38", type: "paint-20",       supplierId: "s2",  name: "Emulsion Paint (20L bucket)",         category: "building",  unit: "bucket", price: 680,  moq: 5,   stock: 150,  lead: 2, img: "paint-20" },
    { id: "p39", type: "nails-ctn",      supplierId: "s2",  name: "Roofing Nails (25kg carton)",         category: "building",  unit: "carton", price: 540,  moq: 2,   stock: 90,   lead: 2, img: "nails-ctn" },
    { id: "p40", type: "fert-npk",       supplierId: "s9",  name: "NPK Fertilizer 15-15-15 (50kg)",      category: "agro",      unit: "bag",    price: 780,  moq: 10,  stock: 400,  lead: 3, img: "fert-npk" },
    { id: "p41", type: "fert-npk",       supplierId: "s1",  name: "NPK Fertilizer 15-15-15 (50kg)",      category: "agro",      unit: "bag",    price: 810,  moq: 10,  stock: 120,  lead: 2, img: "fert-npk" },
    { id: "p42", type: "urea-50",        supplierId: "s9",  name: "Urea Fertilizer 46% N (50kg)",        category: "agro",      unit: "bag",    price: 720,  moq: 10,  stock: 260,  lead: 3, img: "urea-50" },
    { id: "p43", type: "seed-rice",      supplierId: "s9",  name: "Improved Rice Seed (25kg)",           category: "agro",      unit: "bag",    price: 450,  moq: 5,   stock: 140,  lead: 3, img: "seed-rice" },
    { id: "p44", type: "seed-rice",      supplierId: "s5",  name: "Improved Rice Seed (25kg)",           category: "agro",      unit: "bag",    price: 430,  moq: 10,  stock: 200,  lead: 3, img: "seed-rice" },
    { id: "p45", type: "cutlass-box",    supplierId: "s9",  name: "Farm Cutlasses (box of 12)",          category: "agro",      unit: "box",    price: 240,  moq: 2,   stock: 75,   lead: 3, img: "cutlass-box" },
    { id: "p46", type: "cutlass-box",    supplierId: "s11", name: "Farm Cutlasses (box of 12)",          category: "agro",      unit: "box",    price: 255,  moq: 1,   stock: 40,   lead: 4, img: "cutlass-box" },
    { id: "p47", type: "cocoa-64",       supplierId: "s10", name: "Dried Cocoa Beans (64kg bag)",        category: "produce",   unit: "bag",    price: 2900, moq: 5,   stock: 120,  lead: 4, img: "cocoa-64" },
    { id: "p48", type: "coffee-60",      supplierId: "s10", name: "Robusta Coffee Beans (60kg bag)",     category: "produce",   unit: "bag",    price: 2400, moq: 5,   stock: 70,   lead: 4, img: "coffee-60" },
    { id: "p49", type: "ginger-50",      supplierId: "s10", name: "Dried Ginger (50kg bag)",             category: "produce",   unit: "bag",    price: 900,  moq: 5,   stock: 95,   lead: 4, img: "ginger-50" }
  ],

  /* ---------- Who is "logged in" during the demo ---------- */
  demoUsers: {
    customer: { name: "Aminata Kamara", business: "Kamara General Store", region: "Freetown", email: "aminata@kamarastore.sl", phone: "+232 76 123 456", initials: "AK" },
    vendor:   { name: "Mohamed Sesay",  supplierId: "s1", email: "sales@kambiaagro.sl", phone: "+232 76 410 220", initials: "MS" },
    admin:    { name: "Fatmata Conteh", role: "Super Admin", email: "admin@wanmarkit.sl", initials: "FC" }
  },

  /* ---------- Customer reviews shown on supplier pages ---------- */
  reviews: [
    { supplierId: "s1", by: "Bintu's Mini-Mart, Freetown", stars: 5, text: "Rice arrived in Freetown in 2 days, bags well sealed. Will order again.", date: "2026-11-02" },
    { supplierId: "s1", by: "Tonkolili Foods", stars: 5, text: "Good price for 50 bags and the driver called before arriving.", date: "2026-10-21" },
    { supplierId: "s1", by: "Lungi Provision Store", stars: 4, text: "Palm oil quality is very good. One jerrycan was slightly leaking but they replaced it.", date: "2026-10-03" },
    { supplierId: "s4", by: "Waterloo Supermarket", stars: 5, text: "Always have stock. Fast pickup from Kissy Road.", date: "2026-11-10" },
    { supplierId: "s2", by: "Bo Builders Ltd", stars: 5, text: "Cement delivered to site on time.", date: "2026-10-29" },
    { supplierId: "s3", by: "Kailahun Retailers Group", stars: 4, text: "Good FMCG prices, delivery sometimes a day late.", date: "2026-10-12" },
    { supplierId: "s5", by: "Mattru Rice Sellers", stars: 5, text: "Local rice is clean and stone-free.", date: "2026-11-05" }
  ]
};
