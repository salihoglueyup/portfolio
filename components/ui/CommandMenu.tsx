"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Sparkles } from "lucide-react";
import { AskAnswer } from "@/components/ui/AskAnswer";
import { filterCommands, type CommandItem } from "@/lib/command";
import { OPEN_COMMAND_MENU } from "@/lib/events";
import { menuYonu } from "@/lib/gecis";
import { switchPath, type Locale } from "@/lib/i18n";
import { toggleTheme } from "@/lib/theme";
import { ui } from "@/lib/ui";

/** Ctrl+K / ⌘K ile açılan, klavyeyle kullanılabilir hızlı geçiş menüsü. */
/** `ask` verilirse (asistan açıksa) yazılan metin siteye soru olarak da sorulabilir. */
export function CommandMenu({
  locale,
  items,
  ask,
}: {
  locale: Locale;
  items: CommandItem[];
  ask?: { site: string; email: string };
}) {
  const t = ui[locale].command;
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listId = useId();
  const [question, setQuestion] = useState("");
  const results = useMemo(() => {
    const found = filterCommands(items, query);
    const q = query.trim();
    if (!ask || q.length < 3) return found;
    // Sayfa eşleşmesi varsa Enter önce onu açar; soru sorma seçeneği en sonda durur.
    const askItem = { group: t.askHint, label: `${t.ask}: ${q}`, action: "ask" as const };
    return found.length ? [...found, askItem] : [askItem];
  }, [items, query, ask, t]);

  const [help, setHelp] = useState(false);

  function open(showHelp = false) {
    setHelp(showHelp === true);
    setQuestion("");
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
        return;
      }
      // "/" arama, "?" kısayol listesi; yazı yazılan bir alandayken dinlenmez.
      const target = event.target as HTMLElement;
      if (dialog.current?.open || target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key === "/" || event.key === "?") {
        event.preventDefault();
        open(event.key === "?");
      }
    }
    document.addEventListener("keydown", onKey);
    // Telefon menüsü ve 404 sayfası da bu menüyü açabilir.
    const openMenu = () => open();
    window.addEventListener(OPEN_COMMAND_MENU, openMenu);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, openMenu);
    };
  }, []);

  function run(item: CommandItem) {
    if (item.action === "ask") return setQuestion(query.trim());
    dialog.current?.close();
    if (item.action === "theme") return toggleTheme();
    const other: Locale = locale === "tr" ? "en" : "tr";
    // Diller ayrı kök düzenler olduğu için tam sayfa yüklenir.
    if (item.action === "language") return void (window.location.href = switchPath(window.location.pathname, other));
    if (item.href) router.push(item.href, { transitionTypes: menuYonu(window.location.pathname, item.href, locale) });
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
        onClick={() => open()}
        aria-keyshortcuts="Control+K Meta+K"
        className="flex min-h-9 min-w-9 items-center justify-center gap-2 text-muted hover:text-fg md:border-l md:border-line md:pl-4"
      >
        <Search className="size-4" aria-hidden="true" />
        <span className="sr-only">{t.open}</span>
        <kbd className="hidden bg-surface px-1.5 py-0.5 font-mono text-xs md:inline">Ctrl K</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label={t.open}
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="acilir-pencere arama m-auto mt-[12vh] w-[min(36rem,calc(100vw-2rem))] border border-edge bg-bg p-0 text-fg backdrop:bg-bg/80"
      >
        {question && ask ? (
          <>
            <button
              type="button"
              autoFocus
              onClick={() => setQuestion("")}
              className="flex items-center gap-2 border-b border-line px-4 py-3 text-sm text-muted hover:text-fg"
            >
              <ArrowLeft className="size-4" /> {t.back}
            </button>
            <AskAnswer locale={locale} question={question} site={ask.site} email={ask.email} />
          </>
        ) : (
          <>
        {/* Odak, kutunun altındaki çizginin kalınlaşıp renklenmesiyle gösterilir */}
        <div className="flex items-center gap-3 border-b border-line px-4 focus-within:shadow-[inset_0_-2px_0_var(--color-accent)]">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setHelp(false);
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
            className="w-full bg-transparent py-4 text-sm placeholder:text-muted outline-none"
          />
        </div>
        {help ? (
          <div className="p-4">
            <p className="text-sm text-accent">{t.shortcuts}</p>
            <dl className="mt-3 space-y-2 text-sm">
              {t.keys.map(([keys, description]) => (
                <div key={keys} className="flex items-center justify-between gap-4">
                  <dt className="text-muted">{description}</dt>
                  <dd>
                    <kbd className="border border-line bg-surface px-2 py-0.5 font-mono text-xs">{keys}</kbd>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : (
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
              className="flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-sm aria-selected:bg-soft"
            >
              <span className="flex min-w-0 items-center gap-2">
                {item.action === "ask" && <Sparkles className="size-4 shrink-0 text-accent" aria-hidden="true" />}
                <span className="truncate">{item.label}</span>
              </span>
              <span className="shrink-0 font-mono text-xs text-muted">{item.group}</span>
            </li>
          ))}
        </ul>
        )}
        <p className="border-t border-line px-4 py-2 font-mono text-xs text-muted">{t.hint}</p>
          </>
        )}
      </dialog>
    </>
  );
}
