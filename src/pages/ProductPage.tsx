import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import products, { ensureImage, productFallbackImage } from "../data/products";

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const product = products.find((p) => String(p.id) === id);
  const [imageSrc, setImageSrc] = useState(() =>
    product ? ensureImage(product.image) || productFallbackImage(product) : "",
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-orange-600">Not found</p>
        <h1 className="text-2xl font-black text-slate-950">Product not found</h1>
        <Link to="/" className="mt-4 inline-block text-sm font-black text-orange-700 hover:text-orange-800">
          Back to Home
        </Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm font-black text-slate-500 hover:text-slate-950">
          Back to Home
        </Link>

        <div className="grid gap-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm md:p-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-lg bg-slate-50">
            <img
              src={imageSrc}
              alt={product.name}
              onError={() => setImageSrc(productFallbackImage(product))}
              className="aspect-square h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-4 w-fit rounded bg-orange-50 px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-700">
              {product.badge || product.category}
            </span>
            <h1 className="text-3xl font-black leading-tight text-slate-950">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded bg-emerald-600 px-2 py-1 font-black text-white">
                {product.rating.toFixed(1)} star
              </span>
              <span className="font-semibold text-slate-500">
                {product.reviews.toLocaleString("en-IN")} customer ratings
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <p className="text-4xl font-black text-slate-950">{formatPrice(product.price)}</p>
              {product.originalPrice && (
                <p className="pb-1 text-lg font-semibold text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}
              {discount > 0 && (
                <span className="mb-1 rounded bg-emerald-50 px-2.5 py-1 text-sm font-black text-emerald-700">
                  {discount}% off
                </span>
              )}
            </div>

            <p className="mt-6 max-w-xl text-sm leading-6 text-slate-600">
              Fast delivery, secure checkout, and easy returns. This item is part of the
              {` ${product.category} `}collection and is ready for your cart.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => addToCart(product)}
                className="rounded-md bg-orange-500 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:bg-orange-600"
              >
                Add to Cart
              </button>
              <Link
                to="/cart"
                onClick={() => addToCart(product)}
                className="rounded-md bg-slate-950 px-5 py-3 text-center text-sm font-black text-white shadow-sm transition hover:bg-slate-800"
              >
                Buy Now
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-2xl font-black text-slate-950">You may also like</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
