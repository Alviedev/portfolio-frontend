import { categories as postCategories } from "../data/posts";

interface BlogFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export default function BlogFilters({
  activeFilter,
  setActiveFilter,
}: BlogFiltersProps) {
  const categories = ["All", ...postCategories];

  return (
    <div className="flex justify-center space-x-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActiveFilter(cat)}
          className={`px-4 py-2 rounded ${
            activeFilter === cat
              ? "bg-blue-600 text-pico-header-text"
              : "bg-gray-200"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
