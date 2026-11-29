import { categories as postCategories } from "../data/posts";

interface BlogFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export default function BlogFilters({ activeFilter, setActiveFilter }: BlogFiltersProps) {
  const categories = ["All", ...postCategories];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-10">
      {categories.map((cat) => {
        const active = activeFilter === cat;
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={active}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-1.5 rounded border text-sm transition-colors ${
              active
                ? "bg-pico-header border-pico-header text-pico-header-text"
                : "border-pico-text/50 text-pico-text hover:border-pico-header-text hover:text-pico-header-text"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
