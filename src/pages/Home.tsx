import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CategorySidebar from "../components/CategorySidebar";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import Slider from "../components/Slider";
import SortOptions from "../components/SortOptions";
import type { SortOption } from "../components/filterTypes";
import { categories, type SiteCategory } from "../data/categories";
import products, { productFallbackImage } from "../data/products";

const SORT_OPTIONS: SortOption[] = [
  { value: "popularity", label: "Popular" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "rating", label: "Avg. Customer Rating" },
  { value: "newest", label: "Newest First" },
  { value: "discount", label: "Top Discounts" },
];

const PRICE_RANGE = { min: 0, max: 26000 };
type DiscountRange = "all" | "30" | "50" | "70";

const formatPrice = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;
const titleCase = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 26000]);
  const [sortBy, setSortBy] = useState("popularity");
  const [hideOOS, setHideOOS] = useState(false);
  const [discountRange, setDiscountRange] = useState<DiscountRange>("all");

  const enhancedCategories: SiteCategory[] = useMemo(
    () => categories.map((cat) => ({ ...cat, name: titleCase(cat.name) })),
    [],
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== "all") count++;
    if (priceRange[0] > 0 || priceRange[1] < PRICE_RANGE.max) count++;
    if (hideOOS) count++;
    if (discountRange !== "all") count++;
    return count;
  }, [selectedCategory, priceRange, hideOOS, discountRange]);

  const clearAll = () => {
    setSelectedCategory("all");
    setPriceRange([PRICE_RANGE.min, PRICE_RANGE.max]);
    setHideOOS(false);
    setDiscountRange("all");
    setSortBy("popularity");
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "all") {
      result = result.filter((product) => product.category === selectedCategory);
    }

    result = result.filter((product) => product.price >= priceRange[0] && product.price <= priceRange[1]);

    result = result.filter((product) => {
      if (discountRange === "all") return true;
      const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;
      return discount >= Number(discountRange);
    });

    if (hideOOS) {
      result = result.filter((product) => (product as { inStock?: boolean }).inStock !== false);
    }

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
  }, [selectedCategory, priceRange, sortBy, hideOOS, discountRange]);

  const heroProducts = useMemo(() => [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 3), []);
  const flashDeals = useMemo(() => [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 6), []);
  const topRated = useMemo(() => [...products].sort((a, b) => b.rating - a.rating).slice(0, 6), []);

  const activeTitle =
    selectedCategory === "all"
      ? "All Products"
      : enhancedCategories.find((category) => category.id === selectedCategory)?.name ?? "Products";

  return (
    <div className="min-h-screen bg-slate-100">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className="flex min-h-[300px] flex-col justify-between rounded-lg bg-[linear-gradient(135deg,#172554,#0f172a_48%,#7c2d12)] p-6 shadow-2xl sm:p-8">
            <div className="max-w-2xl">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-300">Mega Sale Live</p>
              <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
                Shop top deals with faster filters and better product cards.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
                Fashion, electronics, jewelry and watches in one polished marketplace layout.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="rounded-md bg-orange-500 px-5 py-3 text-sm font-black text-white shadow transition hover:bg-orange-600">
                Shop Now
              </a>
              <a href="#flash-deals" className="rounded-md bg-white px-5 py-3 text-sm font-black text-slate-950 shadow transition hover:bg-amber-100">
                View Deals
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {heroProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group flex items-center gap-4 rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur transition hover:bg-white/15"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.src = productFallbackImage(product);
                  }}
                  className="h-20 w-20 rounded-md object-cover"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wide text-amber-300">Popular pick</p>
                  <h2 className="truncate text-sm font-black text-white">{product.name}</h2>
                  <p className="mt-1 text-sm font-bold text-slate-200">{formatPrice(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {["Free delivery above Rs 499", "7 day easy returns", "Secure checkout"].map((item) => (
            <div key={item} className="flex items-center justify-center rounded-md bg-slate-50 px-4 py-3 text-sm font-black text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </div>

      <main id="products" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {enhancedCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-lg border p-4 text-left transition ${
                selectedCategory === category.id
                  ? "border-orange-300 bg-orange-50 shadow"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-slate-950 text-sm font-black text-white">
                  {category.emoji}
                </span>
                <span className="text-xs font-black uppercase tracking-wide text-slate-400">
                  {products.filter((product) => product.category === category.id).length} items
                </span>
              </div>
              <h2 className="mt-4 text-lg font-black text-slate-950">{category.name}</h2>
              <p className="mt-1 text-sm leading-5 text-slate-500">{category.description}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
          <div className="hidden lg:block">
            <CategorySidebar
              categories={enhancedCategories}
              selectedId={selectedCategory}
              onSelect={setSelectedCategory}
            />
          </div>

          <div className="min-w-0">
            <div className="mb-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Marketplace</p>
                  <div className="mt-1 flex items-center gap-3">
                    <h2 className="text-2xl font-black text-slate-950">{activeTitle}</h2>
                    <span className="rounded bg-slate-100 px-2.5 py-1 text-xs font-black text-slate-600">
                      {filteredProducts.length} results
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={hideOOS}
                      onChange={(e) => setHideOOS(e.target.checked)}
                      className="h-4 w-4 accent-orange-500"
                    />
                    In stock
                  </label>
                  <select
                    value={discountRange}
                    onChange={(e) => setDiscountRange(e.target.value as DiscountRange)}
                    className="h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-bold text-slate-700 outline-none focus:border-orange-400"
                    aria-label="Discount range"
                  >
                    <option value="all">All discounts</option>
                    <option value="30">30% and above</option>
                    <option value="50">50% and above</option>
                    <option value="70">70% and above</option>
                  </select>
                  <SortOptions options={SORT_OPTIONS} selected={sortBy} onChange={setSortBy} />
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-[250px_1fr]">
              <aside className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm xl:sticky xl:top-32 xl:h-fit">
                <Filters
                  categories={enhancedCategories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  priceRange={PRICE_RANGE}
                  currentPriceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  minRating={0}
                  onRatingChange={() => {}}
                  activeFilterCount={activeFilterCount}
                  onClearAll={clearAll}
                />

                <div className="mt-5 border-t border-slate-200 pt-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-sm font-black uppercase tracking-wide text-slate-950">Price</h3>
                    <span className="text-xs font-bold text-slate-500">
                      {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                    </span>
                  </div>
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
              </aside>

              <section className="min-w-0">
                {filteredProducts.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center">
                    <p className="text-xl font-black text-slate-950">No products found</p>
                    <p className="mt-2 text-sm text-slate-500">Try changing category, price or discount filters.</p>
                    <button
                      onClick={clearAll}
                      className="mt-6 rounded-md bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>

        <section id="flash-deals" className="mt-12">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-600">Limited time</p>
              <h2 className="text-2xl font-black text-slate-950">Flash Deals</h2>
            </div>
            <Link to="/category/electronics" className="text-sm font-black text-orange-700 hover:text-orange-800">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {flashDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-600">Customer loved</p>
            <h2 className="text-2xl font-black text-slate-950">Top Rated Products</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {topRated.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
