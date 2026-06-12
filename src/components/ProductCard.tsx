import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ensureImage, productFallbackImage } from "../data/products";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const [imageSrc, setImageSrc] = useState(() => ensureImage(product.image) || productFallbackImage(product));
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <article className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block" aria-label={`View ${product.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            onError={() => setImageSrc(productFallbackImage(product))}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/35 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded bg-rose-600 px-2.5 py-1 text-[11px] font-black uppercase tracking-wide text-white shadow">
              {product.badge.trim()}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute right-3 top-3 rounded bg-emerald-600 px-2.5 py-1 text-[11px] font-black text-white shadow">
              {discount}% off
            </span>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            {product.category}
          </p>
          <Link to={`/product/${product.id}`} className="mt-1 block">
            <h3 className="line-clamp-2 min-h-12 text-sm font-bold leading-6 text-slate-950 group-hover:text-orange-700">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-bold text-white">
            {product.rating.toFixed(1)} star
          </span>
          <span className="text-slate-500">
            {product.reviews.toLocaleString("en-IN")} ratings
          </span>
        </div>

        <div className="flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="text-xl font-black text-slate-950">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="pb-0.5 text-sm text-slate-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 rounded-md bg-orange-500 px-3 py-2.5 text-sm font-black text-white shadow-sm transition  hover:bg-orange-600 active:scale-[0.98] cursor-pointer"
          >
            Add to Cart
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            aria-label="Add to wishlist"
            title="Wishlist"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5 4.5 0 1 1 6.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 0 1 0-6.364z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
