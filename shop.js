// ROXX Brewery & Kitchen — single data & configuration file.
// Sources verified December 2026: Google Maps & Zomato Order Online listing.
// Keep sample: true and orderNumber: "" until the venue approves the website.

window.SHOP = {
  // ---- Identity ----
  name: "ROXX Brewery & Kitchen",
  wordmark: "roxx",
  submark: "brewery & kitchen",
  localName: "",
  localLang: "en",
  kicker: "Chintareddy Palem · Nellore",
  headline: ["Craft Brews.", "Live Nights.", "Kitchen."],
  lead: "Muthukur Road's casual, trendy brewpub — dine in for fresh pours, cocktails, live performances, and plates made to share.",

  // ---- Location ----
  street: "Muthukur Rd, Chintareddy Palem",
  place: "Nellore, Andhra Pradesh",
  address: "Muthukur Rd, Chintareddy Palem, Nellore, Andhra Pradesh 524003",
  plusCode: "C2G2+VV Nellore",

  // ---- Contact ----
  // Google Maps lists 073373 32285. (Zomato delivery listing separately shows +919121973197.)
  phone: "+917337332285",
  phoneText: "073373 32285",
  // Empty while sample: true so WhatsApp lets you pick a recipient instead of messaging the venue by mistake.
  // Once approved, set to "91XXXXXXXXXX".
  orderNumber: "",

  // ---- Hours & Map ----
  // Google Maps (updated by business): Daily 12 PM – 12 AM. (Zomato delivery hours: 12 PM – 11:15 PM.)
  open: "12:00",
  close: "24:00",
  hoursLabel: "12:00 PM – 12:00 AM",
  lat: 14.4272356,
  lng: 80.0021774,
  reviews: "https://www.google.com/maps/place/ROXX+BREWERY+%26+KITCHEN/@14.4272356,80.0021774,17z/data=!3m1!4b1!4m6!3m5!1s0x3a4cf3d410639071:0x375c30346db2772f!8m2!3d14.4272356!4d80.0021774!16s%2Fg%2F11ypmbx05j?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  directions: "https://www.google.com/maps/dir/?api=1&destination=14.4272356,80.0021774",
  rating: { score: "4.7", count: "317", source: "Google Maps" },

  // ---- Sample settings ----
  sample: true,
  madeBy: "Suronar",
  endsOn: "2027-01-03",

  priceNote: "Food prices are from the venue's Zomato listing (December 2026). Dine-in, craft beer, alcohol & cocktail menus are confirmed at the table.",
  hero: {
    image: "img/hero-brewery.jpg",
    alt: "Moody craft brewery bar counter with glowing copper brewing tanks and a chilled amber pint",
  },
  flightImage: {
    image: "img/craft-beer.jpg",
    alt: "Craft beer tasting flight with four pours on dark walnut wood",
  },
};

// Venue details provided for the "At a Glance" section.
window.DETAILS = [
  { icon: "dine", title: "Service options", items: ["Dine-in"] },
  { icon: "music", title: "Highlights", items: ["Live performances"] },
  { icon: "glass", title: "Offerings", items: ["Alcohol", "Beer", "Cocktails", "Food"] },
  { icon: "spark", title: "Atmosphere", items: ["Casual", "Trendy"] },
  { icon: "car", title: "Parking", items: ["Free parking lot", "Free street parking", "Plenty of parking"] },
  { icon: "pay", title: "Payments", items: ["NFC mobile payments"] },
  { icon: "rest", title: "Amenities", items: ["Restroom"] },
];

// Bar showcase (no invented prices — Zomato only lists food for delivery).
window.BAR_POURS = [
  { title: "Craft Beer on Tap", note: "Ask your server for today's fresh microbrew pours and tasting flights." },
  { title: "Signature Cocktails", note: "House-mixed cocktails, classics, and bar specials crafted behind the counter." },
  { title: "Spirits & Alcohol", note: "Curated selection poured for casual evenings and live performance nights." },
];

// Helper: "Dish|price" separated by ; then 1 for vegetarian, 0 for non-vegetarian.
const rows = (text, veg) => text.split(";").map((r) => {
  const [name, price] = r.split("|");
  return { name: name.trim(), price: Number(price), veg };
});

// Verified food menu from Zomato (https://www.zomato.com/nellore/roxx-brewery-and-kitchen-nellore-locality/order), December 2026.
// Note: minor spelling typos cleaned for readability; Zomato's mislabelled "Burger" section is shown under "Breads".
window.MENU = [
  {
    id: "barbites",
    title: "Bar Bites",
    items: [
      ...rows("Masala Peanut|159;Mushroom & Kaju Fry|349;Classic Mushroom|349", 1),
      ...rows("Koliwada Prawn|459;Chicken Kaju Pakoda|429;Chicken Popcorn|359", 0),
    ],
  },
  {
    id: "shorteats",
    title: "Short Eats & Salads",
    items: [
      ...rows("Veg Green Salad|174;Plain Garlic Bread|139;Garlic Bread|174;Cheese Garlic Bread|249;Cheese Chilli Garlic Bread|299;Plain French Fries|153;Peri Peri Spicy French Fries|160;Cheesy French Fries|209;Truffle French Fries|223;Paneer Popcorn|244;Jalapeno Cheese Ball|314;Corn And Water Chestnut|242", 1),
      ...rows("Masala Fish Fingers|419;Chicken Kaju Pakoda (250 G)|384", 0),
    ],
  },
  {
    id: "starters",
    title: "Starters & Kebabs",
    items: [
      ...rows("Peri Peri Paneer Tikka|349;Crispy Corn & Water Chestnut|289;Hariyali Paneer|314;Thecha Paneer Tikka|349;Crispy Corn|219;Crispy Lotus Stem|349;Veg Tikka Potli|314;Indian Style Beetroot Cutlet|314", 1),
      ...rows("Spicy Thai Basil Chicken|384;Peri Peri Chicken Kebab|384;Moroccan Chicken Kebab|384;Miriyala Kodi Vepudu|384;Mongolian Chicken Ghee Roast|384;Kung Pao Chicken|409;Murgh Malai Tikka|384;Bang Bang Chicken Skewers|384;Tawa Masala Kodi|384;Tandoori Chicken Wings|384;Smoky Chicken Tikka|384;Mutton Nalli Curry|489;Mutton Seekh Kebab|479;Chilli Cilantro Fish|454;Amritsari Fish Tikka|454;Kothmir Tawa Fish|454", 0),
    ],
  },
  {
    id: "platters",
    title: "Platters",
    items: [
      ...rows("Tandoori Mix Veg Platter|1259", 1),
      ...rows("Tandoori Mix Non Veg Platter|1399;Seafood Platter|1749", 0),
    ],
  },
  {
    id: "mains",
    title: "Continental & Mains",
    items: [
      ...rows("Grilled Herb Paneer With Spicy Peri Peri Sauce|409;Sauteed Vegetable|200;Boiled Vegetable|200;Tomato Pappu|309;Khoya Matar Paneer Makhani|384;Veg Jalfrezi|384;Dal Makhani|349;Ghee Sambhar Rice With Masala Potato Fry|309", 1),
      ...rows("Mutton Sukka|454;Grilled Fish With Lemon Butter Sauce|455;Grilled Chicken With Porcini Mushroom Sauce|449;Homestyle Chicken Curry|419;Masala Butter Chicken|419;Kerala Egg Roast|419;Ghee Sambhar Rice With Chicken Vepudu|369;Murgh Methi Masala|419;Ghee Sambhar Rice With Mutton Sukka|399", 0),
    ],
  },
  {
    id: "biryani",
    title: "Biryani & Pulao",
    items: [
      ...rows("Mix Veg Tawa Pulao|384;Stuffed Paneer Tikka Biryani|384;Mushroom Biryani|329", 1),
      ...rows("Hyderabadi Chicken Dum Biryani|419;Dindigul Thalapakatti Chicken Biryani|489;Spice Farm Chicken Tandoori Biryani|454;Mutton Nalli Biryani|559;Egg Biryani|319;Chicken Tikka Pulao|429", 0),
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    items: [
      ...rows("Veg Spaghetti Pasta|361;Veg Penne Pasta|361", 1),
      ...rows("Chicken Penne Pasta|399;Chicken Spaghetti Pasta|399", 0),
    ],
  },
  {
    id: "rice",
    title: "Rice & Noodles",
    items: [
      ...rows("Steamed Rice|133;Jeera Rice|182;Ghee Rice|186;Herb Rice|179;Curd Rice|189;Veg Bandi Style Fried Rice|322;Veg Schezwan Fried Rice|322;Veg Fried Rice|322;Veg Hakka Noodles|322;Veg Schezwan Noodles|322;Veg Bandi Style Noodles|322", 1),
      ...rows("Egg Bandi Style Fried Rice|349;Egg Schezwan Fried Rice|349;Egg Fried Rice|349;Chicken Fried Rice|370;Chicken Schezwan Fried Rice|370;Chicken Bandi Style Fried Rice|370;Egg Bandi Style Noodles|349;Egg Hakka Noodles|349;Egg Schezwan Noodles|349;Chicken Bandi Style Noodles|370;Chicken Schezwan Noodles|370;Chicken Hakka Noodles|370", 0),
    ],
  },
  {
    id: "breads",
    title: "Breads",
    items: rows("Tandoori Roti|63;Butter Tandoori Roti|69;Plain Naan|63;Butter Naan|69;Garlic Naan|76;Laccha Paratha|119", 1),
  },
  {
    id: "desserts",
    title: "Desserts",
    items: rows("Rasmalai Tres Leches|314;Midnight Velvet Mousse|349;Biscoff Cheesecake|349;Chocolate Brownie With Ice Cream|314", 1),
  },
];

// Curated highlights — every dish name exists in window.MENU above with the exact Zomato price.
window.FAVOURITES = [
  { name: "Koliwada Prawn", tag: "Bar Bite", line: "Crisp spiced prawns built for a cold pour." },
  { name: "Mutton Nalli Biryani", tag: "Signature", line: "Rich slow-cooked marrow biryani for the table." },
  { name: "Tandoori Mix Non Veg Platter", tag: "To Share", line: "Built for groups over live music and drinks." },
  { name: "Biscoff Cheesecake", tag: "Dessert", line: "Velvety caramel finish to close the night." },
];
