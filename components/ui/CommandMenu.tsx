"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { filterCommands, type CommandItem } from "@/lib/command";
import { switchPath, type Locale } from "@/lib/i18n";
import { toggleTheme } from "@/lib/theme";
import { ui } from "@/lib/ui";

/** Ctrl+K / ⌘K ile açılan, klavyeyle kullanılabilir hızlı geçiş menüsü. */
export function CommandMenu({ locale, items }: { locale: Locale; items: CommandItem[] }) {
  const t = ui[locale].command;
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const results = useMemo(() => filterCommands(items, query), [items, query]);

  function open() {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function run(item: CommandItem) {
    dialog.current?.close();
    if (item.action === "theme") return toggleTheme();
    const other: Locale = locale === "tr" ? "en" : "tr";
    // Diller ayrı kök düzenler olduğu için tam sayfa yüklenir.
    if (item.action === "language") return void (window.location.href = switchPath(window.location.pathname, other));
    if (item.href) router.push(item.href);
  }

  function onInputKey(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (results.length ? (i + step + results.length) % results.length : 0));
    } else if (event.key === "Enter" && results[active]) {
      event.preventDefault();
      run(results[active]);
    }
  }

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`${t.open} (Ctrl K)`}
        aria-keyshortcuts="Control+K Meta+K"
        className="inline-flex items-center gap-2 rounded-full border border-line p-2 text-fg hover:border-accent max-sm:hidden lg:px-3"
      >
        <Search className="size-4" aria-hidden="true" />
        <kbd className="hidden font-mono text-[11px] text-muted lg:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label={t.open}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-bg/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
            placeholder={t.placeholder}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
            className="w-full bg-transparent py-4 text-sm placeholder:text-muted focus:outline-none focus-visible:outline-none"
          />
        </div>
        <ul id={listId} role="listbox" className="max-h-[min(60vh,24rem)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">{t.empty}</li>}
          {results.map((item, i) => (
            <li
              key={`${item.group}-${item.label}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => run(item)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-accent/15"
            >
              <span className="truncate">{item.label}</span>
              <span className="shrink-0 font-mono text-[11px] text-muted">{item.group}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 font-mono text-[11px] text-muted">{t.hint}</p>
      </dialog>
    </>
  );
}
