import type { Locale } from "@/lib/i18n";
import { PROJECT_TAGS, type ProjectTag } from "@/lib/types";
import { label, ui } from "@/lib/ui";

/** Konu süzgeci: her konunun yanında kaç kayıt olduğu yazar. `items` içinde hiç geçmeyen konu gösterilmez; boş değer hepsi demektir. */
export function TagFilter({
  locale,
  title,
  items,
  active,
  onChange,
}: {
  locale: Locale;
  title: string;
  items: { tags: ProjectTag[] }[];
  active: ProjectTag | "";
  onChange: (tag: ProjectTag | "") => void;
}) {
  const filters = ["" as const, ...PROJECT_TAGS.filter((tag) => items.some((item) => item.tags.includes(tag)))];
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={title}>
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          aria-pressed={active === filter}
          onClick={() => onChange(filter)}
          className="border border-line px-3 py-1.5 text-sm text-muted hover:border-field hover:text-fg aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
        >
          {filter ? label(locale, filter) : ui[locale].projects.everything}{" "}
          <span className="ml-0.5 font-mono text-xs">{filter ? items.filter((item) => item.tags.includes(filter)).length : items.length}</span>
        </button>
      ))}
    </div>
  );
}
