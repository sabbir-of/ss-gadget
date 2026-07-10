/* ===========================================================
   Product & accessory data for SS Gadget & Exchange Shop
   Prices in Bangladeshi Taka (৳). Edit freely — add/remove items.
   emoji is used as a placeholder image; replace `img` with a real
   photo path (e.g. "assets/img/iphone15.jpg") to show a picture.
   =========================================================== */

const PHONES = [
  // ---- New phones ----
  { id: 1,  name: "iPhone 15 Pro Max", brand: "Apple",   spec: "256GB · 8GB RAM", price: 165000, old: 178000, condition: "new",  emoji: "📱", featured: true },
  { id: 2,  name: "iPhone 14",          brand: "Apple",   spec: "128GB · 6GB RAM", price: 98000,  old: 105000, condition: "new",  emoji: "📱", featured: true },
  { id: 3,  name: "Samsung Galaxy S24 Ultra", brand: "Samsung", spec: "512GB · 12GB RAM", price: 155000, old: 168000, condition: "new", emoji: "📱", featured: true },
  { id: 4,  name: "Samsung Galaxy A55",  brand: "Samsung", spec: "256GB · 8GB RAM", price: 48000,  old: 52000,  condition: "new",  emoji: "📱" },
  { id: 5,  name: "Xiaomi 14",           brand: "Xiaomi",  spec: "256GB · 12GB RAM", price: 72000, old: 79000,  condition: "new",  emoji: "📱", featured: true },
  { id: 6,  name: "Redmi Note 13 Pro",   brand: "Xiaomi",  spec: "256GB · 8GB RAM", price: 32000,  old: 35000,  condition: "new",  emoji: "📱" },
  { id: 7,  name: "Realme 12 Pro+",      brand: "Realme",  spec: "256GB · 12GB RAM", price: 42000, old: 46000,  condition: "new",  emoji: "📱" },
  { id: 8,  name: "OPPO Reno 11",        brand: "Oppo",    spec: "256GB · 8GB RAM", price: 45000,  old: 49000,  condition: "new",  emoji: "📱" },
  { id: 9,  name: "Vivo V30",            brand: "Vivo",    spec: "256GB · 12GB RAM", price: 47000, old: 51000,  condition: "new",  emoji: "📱" },
  { id: 10, name: "OnePlus 12R",         brand: "OnePlus", spec: "256GB · 16GB RAM", price: 68000, old: 74000,  condition: "new",  emoji: "📱", featured: true },
  { id: 11, name: "Google Pixel 8",      brand: "Google",  spec: "128GB · 8GB RAM", price: 82000,  old: 89000,  condition: "new",  emoji: "📱" },
  { id: 12, name: "Motorola Edge 50",    brand: "Motorola",spec: "256GB · 12GB RAM", price: 44000, old: 48000,  condition: "new",  emoji: "📱" },

  // ---- Used / exchange phones ----
  { id: 13, name: "iPhone 13 Pro",       brand: "Apple",   spec: "128GB · Used · 92% Battery", price: 78000, old: 92000, condition: "used", emoji: "📲", featured: true },
  { id: 14, name: "iPhone 12",           brand: "Apple",   spec: "64GB · Used · Good", price: 52000, old: 62000, condition: "used", emoji: "📲" },
  { id: 15, name: "Samsung Galaxy S22",  brand: "Samsung", spec: "128GB · Used · Excellent", price: 45000, old: 55000, condition: "used", emoji: "📲", featured: true },
  { id: 16, name: "Redmi Note 12",       brand: "Xiaomi",  spec: "128GB · Used · Good", price: 18000, old: 23000, condition: "used", emoji: "📲" },
  { id: 17, name: "Realme 11 Pro",       brand: "Realme",  spec: "256GB · Used · Excellent", price: 26000, old: 32000, condition: "used", emoji: "📲" },
  { id: 18, name: "OnePlus 10 Pro",      brand: "OnePlus", spec: "256GB · Used · Good", price: 42000, old: 52000, condition: "used", emoji: "📲" },
  { id: 19, name: "Vivo V27",            brand: "Vivo",    spec: "256GB · Used · Good", price: 28000, old: 34000, condition: "used", emoji: "📲" },
  { id: 20, name: "OPPO Reno 8",         brand: "Oppo",    spec: "256GB · Used · Excellent", price: 30000, old: 37000, condition: "used", emoji: "📲" },
];

const ACCESSORIES = [
  { id: 101, name: "Fast Charger 25W", brand: "Accessory", spec: "USB-C · Type-C", price: 1200, old: 1500, condition: "new", emoji: "🔌", featured: true },
  { id: 102, name: "Power Bank 20000mAh", brand: "Accessory", spec: "Fast charge · Dual port", price: 2200, old: 2800, condition: "new", emoji: "🔋", featured: true },
  { id: 103, name: "Wireless Earbuds", brand: "Accessory", spec: "TWS · Bluetooth 5.3", price: 1800, old: 2500, condition: "new", emoji: "🎧", featured: true },
  { id: 104, name: "Bluetooth Neckband", brand: "Accessory", spec: "24h playback", price: 1400, old: 1900, condition: "new", emoji: "🎧" },
  { id: 105, name: "Tempered Glass", brand: "Accessory", spec: "9H · Full cover", price: 250, old: 400, condition: "new", emoji: "🛡️" },
  { id: 106, name: "Premium Phone Case", brand: "Accessory", spec: "Shockproof", price: 450, old: 700, condition: "new", emoji: "📦" },
  { id: 107, name: "USB-C Cable 1m", brand: "Accessory", spec: "Fast data + charge", price: 350, old: 500, condition: "new", emoji: "🔌" },
  { id: 108, name: "Smart Watch", brand: "Accessory", spec: "Calling · Heart rate", price: 3200, old: 4000, condition: "new", emoji: "⌚", featured: true },
];

const REPAIR_SERVICES = [
  { icon: "📺", en: "Display / Screen Replacement", bn: "ডিসপ্লে / স্ক্রিন পরিবর্তন", desc_en: "Original & copy display for all brands", desc_bn: "সকল ব্র্যান্ডের অরিজিনাল ও কপি ডিসপ্লে" },
  { icon: "🔋", en: "Battery Replacement", bn: "ব্যাটারি পরিবর্তন", desc_en: "Genuine batteries with warranty", desc_bn: "ওয়ারেন্টিসহ আসল ব্যাটারি" },
  { icon: "⚡", en: "Charging Port Repair", bn: "চার্জিং পোর্ট মেরামত", desc_en: "Fix charging & connector issues", desc_bn: "চার্জিং ও কানেক্টর সমস্যা সমাধান" },
  { icon: "💧", en: "Water Damage Service", bn: "পানি ক্ষতি সার্ভিস", desc_en: "Cleaning & board-level repair", desc_bn: "ক্লিনিং ও বোর্ড লেভেল রিপেয়ার" },
  { icon: "🧩", en: "Software / Flashing", bn: "সফটওয়্যার / ফ্ল্যাশিং", desc_en: "OS install, FRP & unlock", desc_bn: "OS ইনস্টল, FRP ও আনলক" },
  { icon: "🔧", en: "Motherboard Repair", bn: "মাদারবোর্ড মেরামত", desc_en: "IC-level chip repair", desc_bn: "IC লেভেল চিপ রিপেয়ার" },
];
