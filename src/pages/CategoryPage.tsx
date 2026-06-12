import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategorySidebar from "../components/CategorySidebar";
import ProductCard from "../components/ProductCard";
import Slider from "../components/Slider";
import SortOptions from "../components/SortOptions";
import type { SortOption } from "../components/filterTypes";
import { categories } from "../data/categories";
import products from "../data/products";

const SORT_OPTIONS: SortOption[] = [
  { value: "popularity", label: "Popular" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "rating", label: "Avg. Customer Rating" },
  { value: "newest", label: "Newest First" },
  { value: "discount", label: "Top Discounts" },
];

const PRICE_RANGE = { min: 0, max: 26000 };
const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;
const titleCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const enhancedCategories = categories.map((cat) => ({
  ...cat,
  name: titleCase(cat.name),
}));

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState("popularity");
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_RANGE.min, PRICE_RANGE.max]);

  const currentTitle = categoryId ? titleCase(categoryId) : "All Products";

  const filtered = useMemo(() => {
    let result = categoryId ? products.filter((p) => p.category === categoryId) : [...products];
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price_low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        result.sort((a, b) => {
          const dA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
          const dB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
          return dB - dA;
        });
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        result.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return result;
  }, [categoryId, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-slate-100">
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate("/")}
            className="mb-4 text-sm font-black text-slate-500 hover:text-slate-950"
          >
            Back to Home
          </button>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Category</p>
          <h1 className="mt-1 text-3xl font-black text-slate-950">{currentTitle}</h1>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} available
          </p>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
        <CategorySidebar
          categories={enhancedCategories}
          selectedId={categoryId || "all"}
          onSelect={(id) => navigate(id === "all" ? "/" : `/category/${id}`)}
        />

        <div className="min-w-0">
          <div className="mb-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <SortOptions options={SORT_OPTIONS} selected={sortBy} onChange={setSortBy} />
              <div className="min-w-[260px] flex-1 xl:max-w-md">
                <Slider
                  min={PRICE_RANGE.min}
                  max={PRICE_RANGE.max}
                  defaultValue={priceRange}
                  value={priceRange}
                  onChange={setPriceRange}
                  formatLabel={formatPrice}
                  prefix="Rs "
                  step={100}
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
              <p className="text-xl font-black text-slate-950">No products found</p>
              <p className="mt-2 text-sm text-slate-500">Try changing the price range or browse another category.</p>
              <button
                onClick={() => navigate("/")}
                className="mt-6 rounded-md bg-slate-950 px-6 py-3 font-black text-white transition hover:bg-slate-800"
              >
                Back to Home
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
