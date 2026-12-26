"use client";

import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { toggleTheme } from "@/lib/theme";
import { ui } from "@/lib/ui";

/** Simgeler CSS ile değişir; sunucu ve tarayıcı aynı HTML'i üretir. */
export function ThemeToggle({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = ui[locale].theme;
  return (
    <button
      type="button"
      onClick={(event) => toggleTheme(event.currentTarget)}
      className={`grid size-9 place-items-center text-muted hover:text-fg ${className}`}
    >
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <span className="sr-only hidden dark:inline">{t.toLight}</span>
      <span className="sr-only dark:hidden">{t.toDark}</span>
    </button>
  );
}
