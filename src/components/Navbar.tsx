import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";

function CartCount({ count }: { count: number }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate("/cart")}
      className="relative inline-flex h-11 items-center gap-2 rounded-md bg-orange-500 px-4 text-sm font-black text-white shadow-sm transition hover:bg-orange-600 active:scale-[0.98]"
      aria-label="Open cart"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-2 2.5c-.5.7 0 1.5.8 1.5H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
      </svg>
      <span className="hidden sm:inline">Cart</span>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full border-2 border-slate-950 bg-white px-1 text-xs font-black text-slate-950">
          {count}
        </span>
      )}
    </button>
  );
}

function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = query.trim();
    if (value) navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="min-w-0 flex-1">
      <div className="flex h-11 overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-slate-300 focus-within:ring-2 focus-within:ring-orange-400">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products, brands and categories"
          className="min-w-0 flex-1 px-4 text-sm text-slate-950 outline-none placeholder:text-slate-400"
          aria-label="Search products"
        />
        <button
          type="submit"
          className="grid w-12 place-items-center bg-amber-400 text-slate-950 transition hover:bg-amber-300"
          aria-label="Search"
          title="Search"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.2-5.2m1.7-4.3a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
          </svg>
        </button>
      </div>
    </form>
  );
}

export default function Navbar({ cartCount }: { cartCount: number }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 12);
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-shadow ${isScrolled ? "shadow-lg" : "shadow-sm"}`}>
        <div className="bg-slate-950 text-white">
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <NavLink to="/" className="flex shrink-0 items-center gap-2" aria-label="MegaStore home">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-orange-500 font-black text-slate-950">
                M
              </span>
              <span className="hidden text-xl font-black tracking-tight sm:inline">MegaStore</span>
            </NavLink>

            <SearchBar />

            <NavLink
              to="/wishlist"
              className="hidden h-11 w-11 place-items-center rounded-md text-slate-200 transition hover:bg-white/10 hover:text-white sm:grid"
              aria-label="Wishlist"
              title="Wishlist"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 0 1 6.364 0L12 7.636l1.318-1.318a4.5 4.5 0 1 1 6.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 0 1 0-6.364z" />
              </svg>
            </NavLink>
            <CartCount count={cartCount} />
            <button
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="grid h-11 w-11 place-items-center rounded-md text-slate-200 transition hover:bg-white/10 lg:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle menu"
              title="Menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
            <NavLink
              to="/"
              className="shrink-0 rounded-md px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
            >
              Today Deals
            </NavLink>
            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/category/${cat.id}`}
                className={({ isActive }) =>
                  `shrink-0 rounded-md px-3 py-2 text-sm font-bold transition ${
                    isActive ? "bg-orange-50 text-orange-700" : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className={`overflow-hidden border-b border-slate-200 bg-white transition-all lg:hidden ${isMobileMenuOpen ? "max-h-44" : "max-h-0"}`}>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 px-4 py-3">
            {categories.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/category/${cat.id}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700"
              >
                {cat.name.charAt(0).toUpperCase() + cat.name.slice(1)}
              </NavLink>
            ))}
          </div>
        </div>
      </header>
      <div className="h-[110px]" />
    </>
  );
}
