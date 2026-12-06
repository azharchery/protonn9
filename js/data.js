/* =====================================================================
   PROTON NEGERI SEMBILAN · settings and car data (edit here)
   ===================================================================== */
const AGENT = {
  name: "Akmar",
  fullName: "Akmar Afiqah",
  phone: "60132220788",            // phone + WhatsApp number, no + or spaces
  phoneLabel: "013-222 0788",
  email: "akmar@protonsendayan.com.my",
  showroom: "Proton Sendayan 3S",
  address: "No. 1 &amp; 2, Jalan Techvalley 1/1,<br>Kawasan Perindustrian Sendayan Techvalley,<br>Bandar Sri Sendayan, 71950 Seremban,<br>Negeri Sembilan",
  hours: "Mon–Sat: 8:30am – 6:00pm<br>Sun &amp; public holidays: 10:00am – 4:00pm",
  maps: "https://maps.app.goo.gl/9USPyN3E3hkSzj3h8",
  waze: "https://waze.com/ul/hw22rjqszj",
  map: "https://maps.google.com/maps?q=2.673645,101.8390774+(Proton+Sendayan+3S)&z=17&output=embed",
};
const HAPPY_CLIENTS = 0;   // e.g. 100 shows "100+ Happy Client"; 0 hides it

/* Promo posters (4:5). If images/<file> exists it is used, otherwise a poster is drawn. */
const POSTERS = [
  {model:"S70", file:"poster-s70.jpg",  card:"card-s70.png",  line:"Get Malaysia's Sporty Sedan with total savings up to", total:"10,000", parts:[["Cash Rebates","7,000"],["Trade-In Rebates","1,000"],["Year-End Bonus","2,000"]]},
  {model:"Saga", file:"poster-saga.jpg", card:"card-saga.png", line:"Get the ICONIC Malaysian sedan with total savings up to", total:"1,800", parts:[["Cash Rebates","500"],["Trade-In Rebates","300"],["Year-End Bonus","1,000"]]},
  {model:"X50", file:"poster-x50.jpg",  card:"card-x50.png",  line:"Get the King of SUVs with total savings up to", total:"13,000", parts:[["Cash Rebates","9,000"],["Trade-In Rebates","2,000"],["Year-End Bonus","2,000"]], from:"79,800"},
  {model:"X70", file:"poster-x70.jpg",  card:"card-x70.png",  line:"Get the Most Refined SUV with total savings up to", total:"13,000", parts:[["Cash Rebates","9,000"],["Trade-In Rebates","2,000"],["Year-End Bonus","2,000"]]},
  {model:"X90", file:"poster-x90.jpg",  card:"card-x90.png",  line:"Get the True 7-Seater Comfort SUV with total savings up to", total:"9,000", parts:[["Cash Rebates","7,000"],["Trade-In Rebates","2,000"]]},
];

/* Promotion cards (home page)
   Prices: on-the-road WITHOUT insurance, Peninsular Malaysia, from proton.com (Dec 2026).
   variants: [variant, OTR price, price after rebate (null = ask Akmar for the rebate)]
   colours:  [colour name, picture in images/colours/ (without .png), swatch colour] */
const CARS = [
  {name:"S70 RS", wm:"wm-s70rs.png", card:"card-s70rs.png", type:"Sedan", seats:5, isNew:true, save:"Save RM 5,000",
   variants:[["Premium",80800,75800],["Sportline",84800,79800]],
   colours:[["Armour Silver","s70rs-armour-silver","#b8bbbe"]]},
  {name:"S70", wm:"wm-s70.png", card:"card-s70.png", type:"Sedan", seats:5, save:"Save up to RM 10,000",
   extra:"Plus up to RM 1,000 trade-in rebate and RM 2,000 year-end bonus",
   variants:[["Lite",59800,56800],["Prime",62800,59800],["Premium",79800,null],["Flagship",89800,null],["Flagship X",94800,null]],
   colours:[["Armour Silver","s70-armour-silver","#b8bbbe"],["Snow White","s70-snow-white","#f3f3f1"],["Quartz Black","s70-quartz-black","#17181b"],["Space Grey","s70-space-grey","#5b5f64"],["Marine Blue","s70-marine-blue","#1f3a6e"]]},
  {name:"Saga", wm:"wm-saga.png", card:"card-saga.png", type:"Sedan", seats:5, save:"Save up to RM 1,800",
   extra:"Plus up to RM 300 trade-in rebate and RM 1,000 year-end bonus",
   variants:[["Standard",38990,38490],["Executive",44990,44490],["Premium",49990,49490]],
   colours:[["Armour Silver","saga-armour-silver","#b8bbbe"],["Snow White","saga-snow-white","#f3f3f1"],["Ruby Red","saga-ruby-red","#a3141d"],["Marine Blue","saga-marine-blue","#1f3a6e"],["Space Grey","saga-space-grey","#5b5f64"]]},
  {name:"X50", wm:"wm-x50.png", card:"card-x50.png", type:"SUV", seats:5, save:"Save up to RM 13,000",
   extra:"Plus up to RM 2,000 trade-in rebate and RM 2,000 year-end bonus",
   variants:[["Executive",89800,82800],["Premium",101800,94800],["Flagship",113300,106300]],
   colours:[["Armour Silver","x50-armour-silver","#b8bbbe"],["Snow White","x50-snow-white","#f3f3f1"],["Quartz Black","x50-quartz-black","#17181b"],["Jet Grey","x50-jet-grey","#44484d"],["Teal Bayou Green","x50-teal-bayou-green","#3c6663"]]},
  {name:"X70", wm:"wm-x70.png", card:"card-x70.png", type:"SUV", seats:5, save:"Save up to RM 13,000",
   extra:"Plus up to RM 2,000 trade-in rebate and RM 2,000 year-end bonus",
   variants:[["Executive",106800,99800],["Premium",119800,112800]],
   colours:[["Armour Silver","x70-armour-silver","#b8bbbe"],["Snow White","x70-snow-white","#f3f3f1"],["Jet Grey","x70-jet-grey","#44484d"],["Marine Blue","x70-marine-blue","#1f3a6e"]]},
  {name:"X90", wm:"wm-x90.png", card:"card-x90.png", type:"SUV", seats:7, save:"Save up to RM 9,000",
   extra:"Plus up to RM 2,000 trade-in rebate",
   variants:[["Lite",106800,99800],["Prime",116800,109800],["Prime X",122800,115800]],
   colours:[["Armour Silver","x90-armour-silver","#b8bbbe"],["Snow White","x90-snow-white","#f3f3f1"],["Quartz Black","x90-quartz-black","#17181b"],["Jet Grey","x90-jet-grey","#44484d"],["Marine Blue","x90-marine-blue","#1f3a6e"]]},
];
/* "from" price of each model (first variant), used by the panel and posters */
CARS.forEach(c => { const [, otr, now] = c.variants[0]; c.otr = otr; c.now = now ?? otr; });

/* Extra models shown in the "Find Your Next Car" panel and the calculator */
const OTHER = [
  {name:"Persona", type:"Sedan", from:49401.60, img:"car-persona.png"},
  {name:"Iriz",    type:"Hatchback", from:44275.75, img:"car-iriz.png"},
];
/* e.MAS · on-the-road prices without insurance, Peninsular Malaysia.
   variants: [variant, price after rebate, local image, image on emas.proton.com, price before rebate, key specs]
   The local image (in /images) is used first; until it exists the emas.proton.com copy is shown. */
const U = "https://emas.proton.com/wp-content/uploads/";
const EMAS = [
  {name:"e.MAS 5", type:"EV", body:"100% Electric Hatchback", rebate:"RM 3,000",
   priceList:U+"2026/08/PROTON-eMAS-5-Price-List-Peninsular-Malaysia.pdf",
   colours:[["Jade Green","#7fa894",U+"2026/04/JADE_GREEN.jpg"],["Graphite Silver","#8e9296",U+"2025/11/graphite-silver-car-4.jpg"],["Slate Grey","#5c6166",U+"2025/11/slate-grey-car-4.jpg"],["Quartz Rose","#d9b3b3",U+"2025/11/quartz-rose-car-3.jpg"],["Marble Cream","#ece5d3",U+"2026/04/Marble-Cream.jpg"]],
   variants:[
    ["Prime",   56800, "emas5-prime.png",   U+"2026/07/e.MAS-5-Prime-2026-1.png", 59800, "225 km range (WLTP) · 30.12 kWh CATL LFP battery · 14.6\" FHD display · 6 airbags · 70L frunk"],
    ["Premium", 69800, "emas5-premium.png", U+"2025/10/emas5-premium-car-1.png",  72800, "325 km range (WLTP) · 40.16 kWh battery · 360° camera · ADAS · powered tailgate · 16\" alloys"]]},
  {name:"e.MAS 7", type:"EV", body:"100% Electric SUV", rebate:"RM 7,000",
   priceList:U+"2026/06/PROTON-e.MAS-7-Price-List-Peninsular-Malaysia.pdf",
   colours:[["Obsidian Black","#16171a",U+"2025/06/black-colour.png"],["Lithium White","#f2f2ef",U+"2024/12/carColours_lithiumWhite.png"],["Slate Grey","#5c6166",U+"2024/12/carColours_slateGray.png"],["Turquoise Green","#5fa39c",U+"2024/12/carColours_turquoiseGreen.png"],["Platinum Silver","#b9bcbf",U+"2024/12/carColours_platinumSilver.png"],["Quartz Rose","#d9b3b3",U+"2024/12/carColours_quartzRose.png"]],
   variants:[
    ["Prime",        96800,  "emas7-prime.png",        U+"2024/12/eMAS7_PRIME.png",   103800, "345 km range (WLTP) · 49.52 kWh battery · 18\" alloys · 15.4\" 2.5K display · Level 2 ADAS · powered tailgate"],
    ["Premium",      112800, "emas7-premium.png",      U+"2024/12/eMAS7_PREMIUM.png", 119800, "410 km range (WLTP) · 60.22 kWh battery · 19\" alloys · 16-speaker Flyme sound · head-up display · ventilated seats"],
    ["Premium Plus", 118800, "emas7-premium-plus.png", U+"2026/05/eMAS-7-Premium-Plus-Platinum-Silver.png", 125800, "450 km range (WLTP) · 68.39 kWh battery · massage front seats · passenger leg rest and memory seat"]]},
  {name:"e.MAS 7 PHEV", type:"EV", body:"Plug-in Hybrid SUV", rebate:"RM 4,000",
   priceList:U+"2026/08/PROTON-e.MAS-7-PHEV-Price-List-Peninsular-Malaysia.pdf",
   colours:[["Aquamarine Blue","#6f9fb0",U+"2026/04/Aquamarine-Blue.png"],["Galena Grey","#55595e",U+"2026/04/Galena-Grey.png"],["Emerald Green","#2f5a4a",U+"2026/04/Emerald-Green-v2.png"],["Mercury Silver","#a9adb1",U+"2026/04/Mercury-Silver.png"],["Obsidian Black","#16171a",U+"2026/04/Obsidian-Black.png"],["Lithium White","#f2f2ef",U+"2026/04/Lithium-White.png"]],
   variants:[
    ["Prime",        105800, "emas7phev-prime.png",        U+"2026/01/Prime-Lithium-White.png",          109800, "105 km EV range · 1,000 km combined range · 30 kW DC charging · 0-100 km/h in 8.0s · 6 airbags"],
    ["Premium",      119800, "emas7phev-premium.png",      U+"2026/01/Premium-Obsidian-Black.png",       123800, "19\" alloys · ventilated massage seats · 16-speaker Flyme sound · 360° camera · head-up display · 7 airbags"],
    ["Premium Plus", 125800, "emas7phev-premium-plus.png", U+"2026/01/Premium-Plus-Aquamarine-Blue.png", 129800, "170 km EV range · 1,065 km combined range · 60 kW DC charging · panoramic sunroof · 0-100 km/h in 8.2s"]]},
];

const BANKS = [["bank-publicbank.png","PUBLIC BANK","#e2231a"],["bank-maybank.png","Maybank","#111"],["bank-hongleong.png","HongLeong Bank","#0d2a6b"],["bank-ambank.png","AmBank Group","#e4002b"],["bank-rhb.png","RHB","#0a5bb5"]];

/* News cards: [title, summary, picture, picture description (alt text)] */
const NEWS = [
  ["Proton December Promo 2026: Save Up to RM13,000 in Negeri Sembilan","Thinking of a new Proton before the year closes? Here is how the Year-End Drive Fiesta rebates, trade-in rebates and bonuses add up on each model.","hero-x70.webp","Proton X70 in Marine Blue, front three-quarter view on a city highway"],
  ["Proton S70 RS 2027: Specs, Features and Launch Details","The sportiest S70 yet brings bolder styling and more equipment. Here is what you get and how it compares with the regular S70.","hero-s70rs.webp","Proton S70 RS in Snow White, front three-quarter view on a race circuit"],
  ["Proton Monthly Payment 2026: Instalments for Every Model","Before you choose, ask one simple question: how much can I pay each month? Here are the estimates from Saga to X90.","hero-saga.webp","Proton Saga in Ruby Red, front three-quarter view outside a stadium"],
  ["Proton X90 2026: Price, Variants and Is It Worth Buying?","A closer look at the 7-seater flagship SUV and which of the Lite, Prime and Prime X suits your family best.","hero-x90.webp","Proton X90 in Quartz Black, side view at a mountain campsite"],
  ["Proton S70 Prime vs Lite 2026: Price, Specs, Differences","Two of the most popular S70 variants side by side, and what the upgrade really costs per month.","hero-s70.webp","Proton S70 in Quartz Black, front three-quarter view in a garage"],
  ["Proton X50 2026: The Turbo SUV for City Driving","Why the X50 remains one of Malaysia's favourite SUVs, and how much you save this December.","hero-x50.webp","Proton X50 in Teal Bayou Green, rear three-quarter view on a race track"],
];
