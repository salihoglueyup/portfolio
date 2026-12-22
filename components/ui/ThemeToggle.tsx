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
      className={`rounded-full border border-line p-2 text-fg hover:border-accent ${className}`}
    >
      <Sun className="size-4 light:hidden" aria-hidden="true" />
      <Moon className="hidden size-4 light:block" aria-hidden="true" />
      <span className="sr-only light:hidden">{t.toLight}</span>
      <span className="sr-only hidden light:inline">{t.toDark}</span>
    </button>
  );
}
