export type Business = {
  slug: string;
  name: string;
  category: string;
  address: string;
  phone: string;
  hours: string;
  accent: string;
};

export const businesses: Business[] = [
  { slug: "surendar-kalyanam", name: "Surendar Kalyanam", category: "Website Development", address: "2GVV+5H3, Main Rd, Vikravandi, Tamil Nadu 605652", phone: "+91 8825549745", hours: "Open until 6:30 PM", accent: "from-pink-500 to-blue-300" },
  { slug: "velan-stationery-items-and-fancy-store", name: "Velan Stationery items and Fancy Store", category: "Fancy Store", address: "2GVV+5H3, Main Rd, Vikravandi, Tamil Nadu 605652", phone: "+91 8825549745", hours: "Open until 6:30 PM", accent: "from-purple-500 to-blue-700" },
  { slug: "velan-stationery-items-and-fancy-store", name: "Velan Stationery items and Fancy Store", category: "Xerox", address: "2GVV+5H3, Main Rd, Vikravandi, Tamil Nadu 605652", phone: "+91 8825549745", hours: "Open until 6:30 PM", accent: "from-purple-500 to-blue-700" },
  { slug: "sri-velan-pharmacy", name: "Sri Velan Pharmacy", category: "Pharmacy", address: "Main Road, Vikravandi", phone: "+91 00000 00001", hours: "Open until 10:30 PM", accent: "from-emerald-500 to-teal-700" },
  { slug: "modern-dental-care", name: "Modern Dental Care", category: "Dentist", address: "Salem-Chennai Highway", phone: "+91 00000 00002", hours: "Open until 8:00 PM", accent: "from-sky-500 to-indigo-700" },
  { slug: "siva-electronics", name: "Siva Electronics", category: "Computer & Mobile", address: "Bus Stand Road", phone: "+91 00000 00003", hours: "Open until 9:00 PM", accent: "from-slate-600 to-slate-900" },
  { slug: "royal-family-restaurant", name: "Royal Family Restaurant", category: "Restaurant", address: "Gandhi Nagar", phone: "+91 00000 00004", hours: "Open now", accent: "from-orange-500 to-red-700" },
  { slug: "vikravandi-care-clinic", name: "Vikravandi Care Clinic", category: "Hospitals", address: "Main Road, Vikravandi", phone: "+91 00000 00005", hours: "Open until 9:00 PM", accent: "from-rose-500 to-red-700" },
  { slug: "green-park-lodge", name: "Green Park Lodge", category: "Hotels", address: "Salem-Chennai Highway", phone: "+91 00000 00006", hours: "Open 24 hours", accent: "from-cyan-500 to-blue-700" },
  { slug: "vikravandi-home-solutions", name: "Vikravandi Home Solutions", category: "Home Services", address: "Bus Stand Road", phone: "+91 00000 00007", hours: "Open until 6:00 PM", accent: "from-amber-500 to-orange-700" },
  { slug: "highway-auto-works", name: "Highway Auto Works", category: "Automobile", address: "Salem-Chennai Highway", phone: "+91 00000 00008", hours: "Open until 7:00 PM", accent: "from-zinc-500 to-slate-800" },
  { slug: "town-centre-stores", name: "Town Centre Stores", category: "Shopping", address: "Gandhi Nagar", phone: "+91 00000 00009", hours: "Open until 9:00 PM", accent: "from-fuchsia-500 to-purple-700" },
  { slug: "vikravandi-property-desk", name: "Vikravandi Property Desk", category: "Real Estate", address: "Main Road, Vikravandi", phone: "+91 00000 00010", hours: "Open until 6:00 PM", accent: "from-blue-500 to-indigo-700" },
  { slug: "brightline-electricals", name: "Brightline Electricals", category: "Electricians", address: "Bus Stand Road", phone: "+91 00000 00011", hours: "Open until 8:00 PM", accent: "from-yellow-500 to-amber-700" },
  { slug: "sunrise-learning-centre", name: "Sunrise Learning Centre", category: "Education", address: "Gandhi Nagar", phone: "+91 00000 00012", hours: "Open until 7:00 PM", accent: "from-violet-500 to-indigo-700" },
  { slug: "community-finance-services", name: "Community Finance Services", category: "Banks & Finance", address: "Main Road, Vikravandi", phone: "+91 00000 00013", hours: "Open until 4:00 PM", accent: "from-emerald-500 to-green-800" },
  { slug: "blossom-beauty-studio", name: "Blossom Beauty Studio", category: "Beauty & Salons", address: "Gandhi Nagar", phone: "+91 00000 00014", hours: "Open until 8:00 PM", accent: "from-pink-500 to-rose-700" },
  { slug: "everyday-clothing", name: "Everyday Clothing", category: "Clothing", address: "Bus Stand Road", phone: "+91 00000 00015", hours: "Open until 9:00 PM", accent: "from-purple-500 to-fuchsia-700" },
  { slug: "k-v-malikai-store", name: "K.V.Malikai Store", category: "Grocery", address: "No. 07 V.O.C Nagar, Vikravandi.", phone: "+91 8925491363", hours: "Open until 10:00 PM", accent: "from-lime-500 to-green-700" },
  { slug: "town-link-transport", name: "Town Link Transport", category: "Transport", address: "Vikravandi Bus Stand", phone: "+91 00000 00017", hours: "Open until 8:00 PM", accent: "from-sky-500 to-blue-800" },
  { slug: "active-life-fitness", name: "Active Life Fitness", category: "Fitness", address: "Gandhi Nagar", phone: "+91 00000 00018", hours: "Open until 9:00 PM", accent: "from-orange-500 to-red-700" },
  { slug: "harvest-field-supplies", name: "Harvest Field Supplies", category: "Agriculture", address: "Market Road, Vikravandi", phone: "+91 00000 00019", hours: "Open until 6:00 PM", accent: "from-green-500 to-emerald-800" },
  { slug: "town-service-centre", name: "Town Service Centre", category: "Government", address: "Main Road, Vikravandi", phone: "+91 00000 00020", hours: "Open until 5:00 PM", accent: "from-slate-500 to-blue-800" },
  { slug: "vikravandi-community-hall", name: "Vikravandi Community Hall", category: "Places of Worship", address: "Gandhi Nagar", phone: "+91 00000 00021", hours: "Open until 8:00 PM", accent: "from-amber-500 to-red-700" },
  { slug: "annapoorna-family-kitchen", name: "Annapoorna Family Kitchen", category: "Restaurant", address: "Bus Stand Road", phone: "+91 00000 00022", hours: "Open until 10:00 PM", accent: "from-orange-500 to-red-700" },
  { slug: "highway-spice-corner", name: "Highway Spice Corner", category: "Restaurant", address: "Salem-Chennai Highway", phone: "+91 00000 00023", hours: "Open until 11:00 PM", accent: "from-amber-500 to-rose-700" },
  { slug: "community-health-clinic", name: "Community Health Clinic", category: "Hospitals", address: "Gandhi Nagar", phone: "+91 00000 00024", hours: "Open until 8:00 PM", accent: "from-rose-500 to-pink-700" },
  { slug: "family-medical-centre", name: "Family Medical Centre", category: "Hospitals", address: "Bus Stand Road", phone: "+91 00000 00025", hours: "Open until 9:30 PM", accent: "from-red-500 to-rose-800" },
  { slug: "highway-view-residency", name: "Highway View Residency", category: "Hotels", address: "Main Road, Vikravandi", phone: "+91 00000 00026", hours: "Open 24 hours", accent: "from-cyan-500 to-indigo-700" },
  { slug: "green-leaf-guest-house", name: "Green Leaf Guest House", category: "Hotels", address: "Gandhi Nagar", phone: "+91 00000 00027", hours: "Open 24 hours", accent: "from-teal-500 to-emerald-800" },
  { slug: "quickfix-electrical-services", name: "QuickFix Electrical Services", category: "Electricians", address: "Main Road, Vikravandi", phone: "+91 00000 00028", hours: "Open until 7:00 PM", accent: "from-yellow-500 to-orange-700" },
  { slug: "violet-residency", name: "Violet Residency", category: "Hotels", address: "NH 32, Vikravandi", phone: "+91 00000 00029", hours: "Open 24 hours", accent: "from-violet-500 to-purple-800" },
  { slug: "grand-highway-inn", name: "Grand Highway Inn", category: "Hotels", address: "Salem-Chennai Highway", phone: "+91 00000 00030", hours: "Open 24 hours", accent: "from-indigo-500 to-purple-800" },
  { slug: "lotus-stay-vikravandi", name: "Lotus Stay", category: "Hotels", address: "Bus Stand Road", phone: "+91 00000 00031", hours: "Open 24 hours", accent: "from-pink-500 to-fuchsia-800" },
  { slug: "city-palace-hotel", name: "City Palace Hotel", category: "Hotels", address: "Gandhi Nagar, Vikravandi", phone: "+91 00000 00032", hours: "Open until 11:30 PM", accent: "from-purple-500 to-indigo-800" },
  { slug: "moonlight-rooms", name: "Moonlight Rooms", category: "Hotels", address: "Main Road, Vikravandi", phone: "+91 00000 00033", hours: "Open 24 hours", accent: "from-slate-500 to-purple-800" },
  { slug: "highway-grand-hotel", name: "Highway Grand Hotel", category: "Hotels", address: "NH 32 Bypass", phone: "+91 00000 00034", hours: "Open 24 hours", accent: "from-fuchsia-500 to-purple-800" },
  { slug: "royal-orchid-stay", name: "Royal Orchid Stay", category: "Hotels", address: "Near Bus Stand, Vikravandi", phone: "+91 00000 00035", hours: "Open until 12:00 AM", accent: "from-violet-500 to-indigo-700" },
  { slug: "comfort-inn-vikravandi", name: "Comfort Inn Vikravandi", category: "Hotels", address: "Salem-Chennai Highway", phone: "+91 00000 00036", hours: "Open 24 hours", accent: "from-purple-500 to-fuchsia-700" },
  { slug: "silver-leaf-hotel", name: "Silver Leaf Hotel", category: "Hotels", address: "Gandhi Nagar", phone: "+91 00000 00037", hours: "Open until 11:00 PM", accent: "from-zinc-500 to-violet-800" },
  { slug: "town-view-residency", name: "Town View Residency", category: "Hotels", address: "Market Road, Vikravandi", phone: "+91 00000 00038", hours: "Open 24 hours", accent: "from-indigo-500 to-violet-800" },
];
