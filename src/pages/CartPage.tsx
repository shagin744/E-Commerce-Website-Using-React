import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ensureImage, productFallbackImage } from "../data/products";
import type { Product } from "../types";

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

function CartImage({ item }: { item: Product }) {
  const [imageSrc, setImageSrc] = useState(() => ensureImage(item.image) || productFallbackImage(item));

  return (
    <img
      src={imageSrc}
      alt={item.name}
      onError={() => setImageSrc(productFallbackImage(item))}
      className="h-full w-full object-cover"
    />
  );
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-black text-slate-950">Shopping Cart ({cartCount})</h1>
      {cart.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
          <p className="mb-4 font-semibold text-slate-950">Your cart is empty</p>
          <Link to="/" className="inline-block rounded-md bg-slate-950 px-5 py-2.5 font-black text-white transition hover:bg-slate-800">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <div className="h-20 w-20 overflow-hidden rounded-md bg-slate-50">
                    <CartImage item={item} />
                  </div>
                  <div>
                    <p className="font-black text-slate-950">{item.name}</p>
                    <p className="text-sm font-semibold text-slate-500">{formatPrice(item.price)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                  <div className="flex items-center overflow-hidden rounded-md border border-slate-200">
                    <button
                      onClick={() => updateQuantity(item.id, item.qty - 1)}
                      className="grid h-9 w-9 place-items-center hover:bg-slate-50"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-black">{item.qty}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.qty + 1)}
                      className="grid h-9 w-9 place-items-center hover:bg-slate-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <span className="min-w-[95px] text-right font-black text-slate-950">
                    {formatPrice(item.price * item.qty)}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-black text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-black text-slate-950">Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Price</span>
                <span className="font-bold">{formatPrice(cartTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Discount</span>
                <span className="font-bold text-emerald-600">Rs 0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Delivery</span>
                <span className="font-bold text-emerald-600">Free</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between border-t pt-4 text-lg font-black">
              <span>Total</span>
              <span className="text-orange-600">{formatPrice(cartTotal)}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-md bg-orange-500 py-3 font-black text-white transition hover:bg-orange-600"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/"
              className="mt-3 flex w-full items-center justify-center text-sm font-black text-slate-600 hover:text-slate-950"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
