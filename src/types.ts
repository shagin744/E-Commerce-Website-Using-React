import type { ReactNode } from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategorySection {
  title: string;
  emoji: string;
  products: Product[];
}

export interface CartProviderProps {
  children: ReactNode;
}
