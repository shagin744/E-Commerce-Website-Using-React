import type { ReactNode } from "react";
import type { SiteCategory } from "../data/categories";

interface CategorySidebarProps {
  categories: SiteCategory[];
  selectedId: string;
  onSelect: (id: string) => void;
  iconRenderer?: (category: SiteCategory, isActive: boolean) => ReactNode;
}

export default function CategorySidebar({ categories, selectedId, onSelect, iconRenderer }: CategorySidebarProps) {
  const renderIcon = (category: SiteCategory, isActive: boolean) => {
    if (iconRenderer) return iconRenderer(category, isActive);
    return (
      <span className={`text-sm font-black ${isActive ? "scale-110" : ""}`} aria-hidden="true">
        {category.emoji}
      </span>
    );
  };

  return (
    <aside className="sticky top-32 h-fit w-60 rounded-lg border border-slate-200 bg-white py-4 shadow-sm">
      <div className="mb-3 border-b border-slate-100 px-4 pb-3">
        <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">Categories</h3>
      </div>

      <nav className="space-y-1 px-2">
        <button
          onClick={() => onSelect("all")}
          className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition ${
            selectedId === "all"
              ? "bg-orange-50 text-orange-700"
              : "text-slate-600 hover:bg-slate-50"
          }`}
        >
          <div className="grid h-8 w-8 place-items-center rounded-md bg-slate-950 text-white">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm10 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6ZM4 16a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2Zm10 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2Z" />
            </svg>
          </div>
          <span className="text-sm font-bold">All Categories</span>
        </button>

        {categories.map((cat) => {
          const isActive = selectedId === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
              className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition ${
                isActive ? "bg-orange-50 text-orange-700" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <div className={`grid h-8 w-8 place-items-center rounded-md ${isActive ? "bg-white" : "bg-slate-100"}`}>
                {renderIcon(cat, isActive)}
              </div>
              <span className="min-w-0 flex-1 text-sm font-bold">{cat.name}</span>
              <span className={isActive ? "text-orange-500" : "text-slate-300"}>&gt;</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
