import { useId } from "react";
import { Link } from "react-router-dom";

const toBase36 = (value: number) => value.toString(36).toUpperCase();

const stableOrderId = (prefix: string, salt: string) => {
  let hash = 0;
  for (let index = 0; index < salt.length; index += 1) {
    hash = (hash << 5) - hash + salt.charCodeAt(index);
    hash |= 0;
  }
  const numeric = Math.abs(hash) % 900000 + 100000;
  return `${prefix}${toBase36(numeric)}`;
};

export default function OrderSuccess() {
  const orderId = stableOrderId("MS", useId());

  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600">Order placed</p>
      <h1 className="mt-2 text-3xl font-black text-slate-950">Order Confirmed</h1>
      <p className="mt-3 text-slate-600">Thanks for shopping with MegaStore. Your order has been placed successfully.</p>

      <div className="mt-8 rounded-lg border border-slate-200 bg-white p-8 text-left shadow-sm">
        <div className="grid gap-4">
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span className="text-slate-600">Order ID</span>
            <span className="font-black text-slate-950">#{orderId}</span>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-3">
            <span className="text-slate-600">Estimated Delivery</span>
            <span className="font-black text-slate-950">3 - 5 Business Days</span>
          </div>
        </div>
      </div>

      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-orange-500 px-6 py-3 font-black text-white transition hover:bg-orange-600"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
