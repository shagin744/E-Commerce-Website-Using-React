import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface SearchHeaderProps {
  title?: string;
  resultCount?: number;
  showBack?: boolean;
}

export default function SearchHeader({ title, resultCount, showBack = false }: SearchHeaderProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      if (title) {
        navigate(`/search?q=${encodeURIComponent(query.trim())}&in=${encodeURIComponent(title)}`);
      } else {
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      }
      setQuery("");
    }
  };

  const containerBackground = title
    ? "bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200"
    : "bg-gradient-to-br from-indigo-50 to-indigo-100 border-b border-indigo-100";

  return (
    <div className={`${containerBackground} py-6 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-5">
          {showBack && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-white transition-colors shadow-sm"
              aria-label="Go back"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div className="flex-1">
            {title ? (
              <>
                <p className="text-sm font-medium text-gray-500 mb-1">
                  {resultCount !== undefined ? `${resultCount} results found` : "Browse products"}
                </p>
                <h1 className="text-3xl font-black text-gray-900">{title}</h1>
              </>
            ) : (
              <>
                <p className="text-sm font-medium text-indigo-600 mb-1">Search Products</p>
                <h1 className="text-3xl font-black text-gray-900">Find What You Need</h1>
              </>
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="relative max-w-3xl">
          <div className="relative flex items-center bg-white rounded-full shadow-lg border-2 border-gray-100 hover:border-indigo-200 transition-colors">
            <svg className="absolute left-4 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search within results..."
              className="w-full pl-12 pr-28 py-3.5 bg-transparent rounded-full text-gray-900 placeholder:text-gray-400 focus:outline-none"
              aria-label="Search"
            />
            <button
              type="submit"
              className="absolute right-1.5 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full font-semibold transition-colors text-sm"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
