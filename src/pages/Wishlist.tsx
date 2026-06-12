import { Link } from "react-router-dom";

export default function Wishlist() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-black text-slate-950">My Wishlist</h1>
      <div className="rounded-lg border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
        <p className="font-semibold text-slate-950">No wishlist items yet</p>
        <Link to="/" className="mt-4 inline-block text-sm font-black text-orange-700 hover:text-orange-800">
          Start exploring
        </Link>
      </div>
    </div>
  );
}
