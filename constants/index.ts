const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "menu",
    title: "Menu",
  },
  {
    id: "about",
    title: "About Us",
  },
  {
    id: "art",
    title: "Our Story",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const foodMenuLists = [
  {
    name: "Yaarana Special Thali",
    category: "Main Course",
    detail: "Dal, Sabzi, Raita, Rice, Roti, Salad & Pickle",
    price: "₹299",
  },
  {
    name: "Paneer Butter Masala",
    category: "Main Course",
    detail: "Creamy tomato gravy with soft paneer cubes",
    price: "₹249",
  },
  {
    name: "Chicken Butter Masala",
    category: "Main Course",
    detail: "Tender chicken in rich makhani gravy",
    price: "₹299",
  },
  {
    name: "Dal Makhani",
    category: "Main Course",
    detail: "Slow-cooked black lentils with butter & cream",
    price: "₹199",
  },
  {
    name: "Veg Biryani",
    category: "Rice & Biryani",
    detail: "Fragrant basmati rice with mixed vegetables",
    price: "₹229",
  },
  {
    name: "Chicken Biryani",
    category: "Rice & Biryani",
    detail: "Aromatic basmati rice with spiced chicken",
    price: "₹279",
  },
  {
    name: "Tandoori Roti",
    category: "Breads",
    detail: "Whole wheat bread baked in clay oven",
    price: "₹25",
  },
  {
    name: "Butter Naan",
    category: "Breads",
    detail: "Soft leavened bread brushed with butter",
    price: "₹45",
  },
];

const beverageLists = [
  {
    name: "Masala Chai",
    category: "Hot Beverages",
    detail: "Traditional Indian spiced tea",
    price: "₹35",
  },
  {
    name: "Filter Coffee",
    category: "Hot Beverages",
    detail: "South Indian style filter coffee",
    price: "₹45",
  },
  {
    name: "Cold Coffee",
    category: "Cold Beverages",
    detail: "Chilled coffee with ice cream",
    price: "₹89",
  },
  {
    name: "Mango Lassi",
    category: "Cold Beverages",
    detail: "Sweet yogurt drink with mango pulp",
    price: "₹79",
  },
  {
    name: "Sweet Lassi",
    category: "Cold Beverages",
    detail: "Classic sweetened yogurt drink",
    price: "₹59",
  },
  {
    name: "Salted Lassi",
    category: "Cold Beverages",
    detail: "Savory yogurt drink with cumin",
    price: "₹59",
  },
  {
    name: "Fresh Lime Soda",
    category: "Cold Beverages",
    detail: "Refreshing lime with soda water",
    price: "₹49",
  },
  {
    name: "Thandai",
    category: "Cold Beverages",
    detail: "Traditional milk drink with nuts & spices",
    price: "₹69",
  },
];

const profileLists = [
  {
    imgPath: "/images/profile1.png",
  },
  {
    imgPath: "/images/profile2.png",
  },
  {
    imgPath: "/images/profile3.png",
  },
  {
    imgPath: "/images/profile4.png",
  },
];

const featureLists = [
  "Authentic family recipes",
  "Fresh ingredients daily",
  "Traditional cooking methods",
  "Warm hospitality always",
];

const goodLists = [
  "Pure vegetarian options available",
  "Hygienic kitchen standards",
  "Generous portion sizes",
  "Affordable prices for all",
];

const storeInfo = {
  heading: "Where to Find Us",
  address: "NH-24, Gorakhpur - Sonauli Road, Nautanwa, Uttar Pradesh 273164",
  contact: {
    phone: "+91-98765-43210",
    email: "yaarana@cafe.com",
  },
};

const openingHours = [
  { day: "Monday", time: "10:00 AM – 11:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 11:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 11:00 PM" },
  { day: "Thursday", time: "10:00 AM – 11:00 PM" },
  { day: "Friday", time: "10:00 AM – 11:00 PM" },
  { day: "Saturday", time: "10:00 AM – 11:00 PM" },
  { day: "Sunday", time: "10:00 AM – 11:00 PM" },
];

const socials = [
  {
    name: "Instagram",
    icon: "/images/insta.png",
    url: "https://instagram.com/yaaranacafe",
  },
  {
    name: "Facebook",
    icon: "/images/fb.png",
    url: "https://facebook.com/yaaranacafe",
  },
  {
    name: "WhatsApp",
    icon: "/images/x.png",
    url: "https://wa.me/919876543210",
  },
];

const allMenuItems = [
  {
    id: 1,
    name: "Yaarana Special Thali",
    image: "/images/special_thali.png",
    title: "A Complete Meal Experience",
    description:
      "Our signature thali brings together the best of North Indian cuisine - creamy dal makhani, seasonal sabzi, cooling raita, fluffy rice, hot rotis, fresh salad, and tangy pickle. A wholesome meal that satisfies every craving.",
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    image: "/images/paneer_butter_masala.png",
    title: "Creamy Comfort in Every Bite",
    description:
      "Soft paneer cubes simmered in a velvety tomato-cashew gravy enriched with butter and cream. Mildly spiced, richly flavored - this vegetarian classic pairs perfectly with butter naan or jeera rice.",
  },
  {
    id: 3,
    name: "Chicken Butter Masala",
    image: "/images/chicken_butter_masala.png",
    title: "The Crown Jewel of Our Menu",
    description:
      "Tender chicken pieces cooked in our signature makhani gravy - a harmonious blend of tomatoes, cashews, aromatic spices, and generous butter. Rich, indulgent, and utterly unforgettable.",
  },
  {
    id: 4,
    name: "Dal Makhani",
    image: "/images/dal_makhani.png",
    title: "Slow-Cooked to Perfection",
    description:
      "Black lentils and kidney beans simmered overnight with butter, cream, and a secret blend of spices. This Punjabi delicacy is comfort food at its finest - creamy, smoky, and deeply satisfying.",
  },
  {
    id: 5,
    name: "Veg Biryani",
    image: "/images/veg_biryani.png",
    title: "Aromatic Layers of Flavor",
    description:
      "Fragrant basmati rice layered with spiced vegetables, caramelized onions, fresh mint, and saffron. Slow-cooked in the dum style for maximum flavor infusion. Served with raita.",
  },
  {
    id: 6,
    name: "Chicken Biryani",
    image: "/images/chicken_biryani.png",
    title: "Royal Feast in Every Grain",
    description:
      "Marinated chicken layered with premium basmati rice, whole spices, fried onions, and herbs. Dum-cooked to let flavors meld beautifully. A celebration of Mughlai culinary heritage.",
  },
  {
    id: 7,
    name: "Tandoori Roti",
    image: "/images/tandoori_roti.png",
    title: "Fresh from the Clay Oven",
    description:
      "Whole wheat dough slapped onto the walls of our blazing tandoor. Emerges charred, puffed, and smoky - the perfect vehicle for scooping up rich gravies and dals.",
  },
  {
    id: 8,
    name: "Butter Naan",
    image: "/images/butter_naan.png",
    title: "Soft, Fluffy, Buttery Bliss",
    description:
      "Leavened dough baked in the tandoor until golden, then brushed with melted butter and a sprinkle of nigella seeds. Pillowy soft with crisp edges - comfort food defined.",
  },
];

export {
  navLinks,
  foodMenuLists,
  beverageLists,
  profileLists,
  featureLists,
  goodLists,
  openingHours,
  storeInfo,
  socials,
  allMenuItems,
};