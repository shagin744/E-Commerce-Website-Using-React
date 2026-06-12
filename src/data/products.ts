import type { Product } from "../types";

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

const products: Product[] = [
  // ---- FASHION ----
  {
    id: 1,
    name: "Floral Summer Dress",
    price: 1299,
    originalPrice: 2599,
    image: img("photo-1515372039744-b8f02a3ae446"),
    category: "fashion",
    rating: 4.4,
    reviews: 1240,
    badge: "50% OFF",
  },
  {
    id: 2,
    name: "Men Slim Fit Shirt",
    price: 899,
    originalPrice: 1799,
    image: img("photo-1598033129183-c4f50c736f10"),
    category: "fashion",
    rating: 4.2,
    reviews: 890,
    badge: "Bestseller",
  },
  {
    id: 3,
    name: "Women Ethnic Kurta",
    price: 1499,
    originalPrice: 2999,
    image: img("photo-1583391733956-3750e0ff4e8b"),
    category: "fashion",
    rating: 4.6,
    reviews: 2100,
    badge: "Trending",
  },
  {
    id: 4,
    name: "Premium Cotton Saree",
    price: 1899,
    originalPrice: 3999,
    image: img("photo-1610030469983-98e550d6193c"),
    category: "fashion",
    rating: 4.5,
    reviews: 1760,
    badge: "Festive",
  },
  {
    id: 5,
    name: "Classic Denim Jacket",
    price: 2199,
    originalPrice: 4299,
    image: img("photo-1543076447-215ad9ba6923"),
    category: "fashion",
    rating: 4.3,
    reviews: 980,
  },
  {
    id: 6,
    name: "Running Sneakers",
    price: 2499,
    originalPrice: 4999,
    image: img("photo-1542291026-7eec264c27ff"),
    category: "fashion",
    rating: 4.6,
    reviews: 4210,
    badge: "Hot Deal",
  },
  {
    id: 7,
    name: "Leather Office Backpack",
    price: 1799,
    originalPrice: 2999,
    image: img("photo-1553062407-98eeb64c6a62"),
    category: "fashion",
    rating: 4.2,
    reviews: 730,
  },
  {
    id: 8,
    name: "Oversized Hoodie",
    price: 999,
    originalPrice: 1999,
    image: img("photo-1556821840-3a63f95609a7"),
    category: "fashion",
    rating: 4.4,
    reviews: 1580,
    badge: "New",
  },

  // ---- JEWELRY ----
  {
    id: 37,
    name: "Gold Plated Necklace",
    price: 2499,
    originalPrice: 4999,
    image: img("photo-1602173574767-37ac01994b2a"),
    category: "jewelry",
    rating: 4.7,
    reviews: 3200,
    badge: "Trending",
  },
  {
    id: 10,
    name: "Diamond Stud Earrings",
    price: 3499,
    originalPrice: 5999,
    image: img("photo-1535632066927-ab7c9ab60908"),
    category: "jewelry",
    rating: 4.8,
    reviews: 1800,
    badge: "Premium",
  },
  {
    id: 11,
    name: "Silver Bangles Set",
    price: 1899,
    originalPrice: 3499,
    image: img("photo-1611591437281-460bfbe1220a"),
    category: "jewelry",
    rating: 4.3,
    reviews: 960,
  },
  {
    id: 12,
    name: "Pearl Bracelet",
    price: 1299,
    originalPrice: 2499,
    image: img("photo-1515562141207-7a88fb7ce338"),
    category: "jewelry",
    rating: 4.4,
    reviews: 870,
  },
  {
    id: 38,
    name: "Rose Gold Ring",
    price: 999,
    originalPrice: 1999,
    image: img("photo-1605100804763-247f67b3557e"),
    category: "jewelry",
    rating: 4.5,
    reviews: 1420,
    badge: "Gift Pick",
  },
  {
    id: 14,
    name: "Bridal Jewelry Set",
    price: 5999,
    originalPrice: 9999,
    image: img("photo-1599643478518-a784e5dc4c8f"),
    category: "jewelry",
    rating: 4.7,
    reviews: 640,
    badge: "Luxury",
  },

  // ---- WATCHES ----
  {
    id: 15,
    name: "Luxury Leather Watch",
    price: 4999,
    originalPrice: 8999,
    image: img("photo-1524592094714-0f0654e20314"),
    category: "watches",
    rating: 4.9,
    reviews: 4500,
    badge: "Top Rated",
  },
  {
    id: 16,
    name: "Smart Fitness Watch",
    price: 2999,
    originalPrice: 5499,
    image: img("photo-1575311373937-040b8e1fd5b6"),
    category: "watches",
    rating: 4.5,
    reviews: 2300,
    badge: "40% OFF",
  },
  {
    id: 9,
    name: "Classic Gold Watch",
    price: 7999,
    originalPrice: 12999,
    image: img("photo-1523170335258-f5ed11844a49"),
    category: "watches",
    rating: 4.7,
    reviews: 1100,
  },
  {
    id: 39,
    name: "Minimal Black Watch",
    price: 3499,
    originalPrice: 6499,
    image: img("photo-1524805444758-089113d48a6d"),
    category: "watches",
    rating: 4.6,
    reviews: 980,
  },
  {
    id: 19,
    name: "Sport Chronograph Watch",
    price: 4499,
    originalPrice: 7999,
    image: img("photo-1547996160-81dfa63595aa"),
    category: "watches",
    rating: 4.4,
    reviews: 730,
    badge: "Sport",
  },
  {
    id: 20,
    name: "Rose Gold Smartwatch",
    price: 3999,
    originalPrice: 6999,
    image: img("photo-1508685096489-7aacd43bd3b1"),
    category: "watches",
    rating: 4.5,
    reviews: 1510,
  },

  // ---- ELECTRONICS ----
  {
    id: 21,
    name: "Wireless Bluetooth Earbuds",
    price: 1299,
    originalPrice: 2499,
    image: img("photo-1590658268037-6bf12165a8df"),
    category: "electronics",
    rating: 4.6,
    reviews: 5600,
    badge: "Lightning Deal",
  },
  {
    id: 22,
    name: "Gaming Mouse RGB",
    price: 799,
    originalPrice: 1599,
    image: "/product-images/gaming-mouse-rgb.svg",
    category: "electronics",
    rating: 4.4,
    reviews: 3200,
    badge: "Gaming",
  },
  {
    id: 23,
    name: "Mechanical Keyboard",
    price: 2199,
    originalPrice: 3499,
    image: img("photo-1587829741301-dc798b83add3"),
    category: "electronics",
    rating: 4.5,
    reviews: 2800,
  },
  {
    id: 13,
    name: "Wireless Controller",
    price: 1599,
    originalPrice: 2799,
    image: img("photo-1606144042614-b2417e99c4e3"),
    category: "electronics",
    rating: 4.3,
    reviews: 1500,
  },
  {
    id: 25,
    name: "4K Ultra HD Monitor",
    price: 24999,
    originalPrice: 32999,
    image: img("photo-1527443224154-c4a3942d3acf"),
    category: "electronics",
    rating: 4.8,
    reviews: 900,
    badge: "New Launch",
  },
  {
    id: 26,
    name: "Portable Power Bank",
    price: 699,
    originalPrice: 1299,
    image: img("photo-1609091839311-d5365f9ff1c5"),
    category: "electronics",
    rating: 4.2,
    reviews: 4200,
  },
  {
    id: 27,
    name: "USB-C Multiport Hub",
    price: 999,
    originalPrice: 1899,
    image: img("photo-1625842268584-8f3296236761"),
    category: "electronics",
    rating: 4.1,
    reviews: 1100,
  },
  {
    id: 17,
    name: "HD Webcam 1080p",
    price: 1799,
    originalPrice: 2999,
    image: "/product-images/hd-webcam-1080p.svg",
    category: "electronics",
    rating: 4.4,
    reviews: 2000,
  },
  {
    id: 18,
    name: "Wireless Mouse Pro",
    price: 599,
    originalPrice: 999,
    image: img("photo-1527814050087-3793815479db"),
    category: "electronics",
    rating: 4.3,
    reviews: 3800,
  },
  {
    id: 30,
    name: "Noise Cancelling Headphones",
    price: 3499,
    originalPrice: 6999,
    image: img("photo-1505740420928-5e560c06d30e"),
    category: "electronics",
    rating: 4.7,
    reviews: 6210,
    badge: "Bestseller",
  },
  {
    id: 31,
    name: "Compact Bluetooth Speaker",
    price: 1499,
    originalPrice: 2999,
    image: img("photo-1608043152269-423dbba4e7e1"),
    category: "electronics",
    rating: 4.5,
    reviews: 3480,
  },
  {
    id: 32,
    name: "Action Camera 4K",
    price: 8999,
    originalPrice: 14999,
    image: img("photo-1526170375885-4d8ecf77b99f"),
    category: "electronics",
    rating: 4.4,
    reviews: 860,
    badge: "Adventure",
  },
  {
    id: 33,
    name: "Tablet 10 Inch Display",
    price: 15999,
    originalPrice: 22999,
    image: img("photo-1544244015-0df4b3ffc6b0"),
    category: "electronics",
    rating: 4.5,
    reviews: 1190,
  },
  {
    id: 34,
    name: "Laptop Stand Aluminum",
    price: 1199,
    originalPrice: 2499,
    image: img("photo-1619953942547-233eab5a70d6"),
    category: "electronics",
    rating: 4.2,
    reviews: 760,
  },
  {
    id: 35,
    name: "Smart LED Desk Lamp",
    price: 1899,
    originalPrice: 3499,
    image: img("photo-1507473885765-e6ed057f782c"),
    category: "electronics",
    rating: 4.3,
    reviews: 920,
    badge: "Smart Home",
  },
  {
    id: 36,
    name: "Fast Wireless Charger",
    price: 899,
    originalPrice: 1699,
    image: img("photo-1586953208448-b95a79798f07"),
    category: "electronics",
    rating: 4.1,
    reviews: 2100,
  },
];

export const normalizeProducts = (items: Product[]): Product[] =>
  items.map((p) => ({
    ...p,
    image: p.image.startsWith("http") ? p.image : `/src/data/images/${p.image.replace(/^.*[\\/]/, "")}.jpg`,
  }));

const categoryTheme: Record<string, { bg: string; fg: string; accent: string }> = {
  fashion: { bg: "#fff1f2", fg: "#9f1239", accent: "#fb7185" },
  jewelry: { bg: "#fffbeb", fg: "#92400e", accent: "#f59e0b" },
  watches: { bg: "#eff6ff", fg: "#1d4ed8", accent: "#60a5fa" },
  electronics: { bg: "#ecfeff", fg: "#155e75", accent: "#06b6d4" },
};

export const productFallbackImage = (product: Product) => {
  const theme = categoryTheme[product.category] ?? {
    bg: "#f8fafc",
    fg: "#334155",
    accent: "#94a3b8",
  };
  const label = product.name
    .split(" ")
    .slice(0, 3)
    .join(" ")
    .replace(/[<&>"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">
      <rect width="640" height="480" fill="${theme.bg}"/>
      <circle cx="500" cy="80" r="120" fill="${theme.accent}" opacity="0.22"/>
      <circle cx="120" cy="410" r="160" fill="${theme.accent}" opacity="0.16"/>
      <rect x="168" y="105" width="304" height="235" rx="28" fill="#ffffff" opacity="0.9"/>
      <path d="M224 286h192l-31-72-44 44-34-56-36 84-25-38-22 38z" fill="${theme.accent}" opacity="0.55"/>
      <circle cx="397" cy="171" r="28" fill="${theme.accent}" opacity="0.65"/>
      <text x="320" y="390" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" fill="${theme.fg}">${label}</text>
    </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const ensureImage = (src?: string) => {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  if (src.startsWith("/")) return src;
  if (src.startsWith("/src/data/images/")) return src;
  return `/src/data/images/${src.replace(/^.*[\\/]/, "")}.jpg`;
};

export default products;
