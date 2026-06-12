import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function SearchPage() {
  const [params] = useSearchParams();
  const q = params.get("q")?.toLowerCase().trim() || "";
  const results = useMemo(
    () =>
      products.filter(
        (product) =>
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.badge?.toLowerCase().includes(q),
      ),
    [q],
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Search results</p>
          <h1 className="mt-1 text-3xl font-black text-slate-950">{q ? q : "All products"}</h1>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            {results.length} result{results.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {results.length === 0 ? (
          <div className="rounded-lg border border-slate-200 bg-white p-12 text-center text-slate-500 shadow-sm">
            <p className="mb-2 text-2xl font-black text-slate-950">No results</p>
            <p className="text-sm">Try another keyword or explore categories from the navbar.</p>
            <Link
              to="/"
              className="mt-6 inline-block rounded-md bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
