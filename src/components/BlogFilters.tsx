import { categories as postCategories } from "../data/posts";
import { useI18n } from "../i18n";

export const ALL = "__all__";

interface BlogFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

export default function BlogFilters({ activeFilter, setActiveFilter }: BlogFiltersProps) {
  const { t } = useI18n();
  const categories = [ALL, ...postCategories];

  return (
    <div className="mb-10 flex flex-wrap gap-2">
      {categories.map((cat) => {
        const active = activeFilter === cat;
        return (
          <button
            key={cat}
            type="button"
            aria-pressed={active}
            onClick={() => setActiveFilter(cat)}
            className={`rounded-full border-2 border-line px-4 py-1.5 text-sm font-bold transition-colors ${
              active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-sand"
            }`}
          >
            {cat === ALL ? t("blog.all") : cat}
          </button>
        );
      })}
    </div>
  );
}
