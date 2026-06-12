import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

export default function Checkout() {
  const { cartTotal, cart } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-black text-slate-950">Checkout</h1>
      {cart.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
          <p className="mb-4 font-semibold text-slate-950">Nothing to checkout</p>
          <Link to="/" className="inline-block rounded-md bg-slate-950 px-5 py-2.5 font-black text-white transition hover:bg-slate-800">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-black text-slate-950">Shipping Address</h2>
              <div className="grid gap-4">
                <input className="w-full rounded-md border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400" placeholder="Full Name" />
                <input className="w-full rounded-md border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400" placeholder="Address" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input className="w-full rounded-md border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400" placeholder="City" />
                  <input className="w-full rounded-md border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400" placeholder="Pincode" />
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-black text-slate-950">Payment</h2>
              <div className="grid gap-3">
                {["Credit / Debit Card", "UPI / Wallet", "Cash on Delivery"].map((method) => (
                  <label
                    key={method}
                    className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 px-4 py-3 hover:border-orange-300"
                  >
                    <input type="radio" name="payment" className="h-4 w-4 accent-orange-500" />
                    <span className="font-bold text-slate-950">{method}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-black text-slate-950">Order Summary</h3>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-bold">{formatPrice(cartTotal)}</span>
            </div>
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-600">Shipping</span>
              <span className="font-bold text-emerald-600">Free</span>
            </div>
            <div className="mt-4 flex justify-between border-t pt-4 text-lg font-black">
              <span>Total</span>
              <span className="text-orange-600">{formatPrice(cartTotal)}</span>
            </div>
            <Link
              to="/order-success"
              className="mt-6 flex w-full items-center justify-center rounded-md bg-orange-500 py-3 font-black text-white transition hover:bg-orange-600"
            >
              Place Order
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
