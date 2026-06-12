import type { FilterOption, PriceRange } from "./filterTypes";

interface FilterGroupProps {
  title: string;
  options: FilterOption[];
  selected: string;
  onChange: (value: string) => void;
}

function FilterGroup({ title, options, selected, onChange }: FilterGroupProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">{title}</h3>
      <div className="space-y-2">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="radio"
              checked={selected === opt.value}
              onChange={() => onChange(opt.value)}
              className="w-4 h-4 rounded-full border-2 border-gray-300 text-indigo-600 focus:ring-indigo-500 focus:ring-2 cursor-pointer accent-indigo-600"
            />
            <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors flex-1">{opt.label}</span>
            {opt.count !== undefined && (
              <span className="text-xs text-gray-400 font-medium">({opt.count})</span>
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

interface StarRatingFilterProps {
  selected: number;
  onChange: (rating: number) => void;
}

function StarRatingFilter({ selected, onChange }: StarRatingFilterProps) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Avg. Customer Rating</h3>
      <div className="space-y-2">
        {[4, 3, 2, 1].map((rating) => (
          <button
            key={rating}
            onClick={() => onChange(selected === rating ? 0 : rating)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg w-full text-left transition-all text-sm ${
              selected === rating
                ? "bg-amber-50 border border-amber-200 shadow-sm"
                : "hover:bg-gray-50 border border-transparent"
            }`}
          >
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className={`w-4 h-4 ${star <= rating ? "fill-amber-400" : "fill-gray-200"}`}
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className={`text-xs ${selected === rating ? "text-amber-700 font-semibold" : "text-gray-500"}`}>
              {selected === rating ? "Selected" : "& Up"}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

interface FiltersProps {
  categories: { id: string; name: string; emoji: string }[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  priceRange: PriceRange;
  currentPriceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  minRating: number;
  onRatingChange: (rating: number) => void;
  activeFilterCount: number;
  onClearAll: () => void;
}

export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  minRating,
  onRatingChange,
  activeFilterCount,
  onClearAll,
}: FiltersProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-black text-gray-900">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button onClick={onClearAll} className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline">
            Clear All
          </button>
        )}
      </div>

      <div className="border-b border-gray-100 pb-5 mb-5">
        <FilterGroup
          title="Category"
          options={[
            { label: "All Categories", value: "all", count: 0 },
            ...categories.map((cat) => ({ label: `${cat.emoji} ${cat.name}`, value: cat.id, count: 0 })),
          ]}
          selected={selectedCategory}
          onChange={onCategoryChange}
        />
      </div>

      <div className="border-b border-gray-100 pb-5 mb-5">
        <StarRatingFilter selected={minRating} onChange={onRatingChange} />
      </div>

      <FilterGroup
        title="Offers"
        options={[
          { label: "Bank Offer", value: "bank" },
          { label: "Free Delivery", value: "free_delivery" },
          { label: "Cash on Delivery", value: "cod" },
          { label: "Exchange Offer", value: "exchange" },
        ]}
        selected="none"
        onChange={() => {}}
      />
    </div>
  );
}
