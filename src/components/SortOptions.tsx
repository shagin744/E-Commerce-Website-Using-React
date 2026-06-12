import type { SortOption } from "./filterTypes";

interface SortOptionsProps {
  options: SortOption[];
  selected: string;
  onChange: (value: string) => void;
}

export default function SortOptions({ options, selected, onChange }: SortOptionsProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm font-medium text-gray-500 mr-1">Sort by:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
            selected === opt.value
              ? "bg-slate-900 text-white border-slate-900 shadow-md"
              : "bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
