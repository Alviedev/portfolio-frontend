import { filterTags } from "../data/posts";
import { useI18n } from "../i18n";

export const ALL = "__all__";

interface BlogFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

/** Topic buttons above the post list. Only tags that narrow the list are offered. */
export default function BlogFilters({ activeFilter, setActiveFilter }: BlogFiltersProps) {
  const { t } = useI18n();
  if (filterTags.length === 0) return null;

  return (
    <div role="group" aria-label={t("blog.filterLabel")} className="mb-10 flex flex-wrap gap-2">
      {[ALL, ...filterTags].map((tag) => {
        const active = activeFilter === tag;
        return (
          <button
            key={tag}
            type="button"
            aria-pressed={active}
            onClick={() => setActiveFilter(tag)}
            className={`rounded-full border-2 border-line px-4 py-1.5 text-sm font-bold transition-colors ${
              active ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-sand"
            }`}
          >
            {tag === ALL ? t("blog.all") : tag}
          </button>
        );
      })}
    </div>
  );
}
