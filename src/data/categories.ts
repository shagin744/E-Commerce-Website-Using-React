export interface SiteCategory {
  id: string;
  name: string;
  emoji: string;
  description: string;
  primaryLink: string;
}

export const categories: SiteCategory[] = [
  {
    id: "fashion",
    name: "fashion",
    emoji: "F",
    description: "Clothing, dresses, shirts and ethnic wear.",
    primaryLink: "/category/fashion",
  },
  {
    id: "jewelry",
    name: "jewelry",
    emoji: "J",
    description: "Necklaces, earrings, bangles and premium sets.",
    primaryLink: "/category/jewelry",
  },
  {
    id: "watches",
    name: "watches",
    emoji: "W",
    description: "Classic, smart and luxury watches.",
    primaryLink: "/category/watches",
  },
  {
    id: "electronics",
    name: "electronics",
    emoji: "E",
    description: "Audio, gaming, keyboards, monitors and gadgets.",
    primaryLink: "/category/electronics",
  },
];
