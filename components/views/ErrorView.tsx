"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function ErrorView({ locale, error, retry }: { locale: Locale; error: unknown; retry: () => void }) {
  const t = ui[locale].error;
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="sayfa flex min-h-[60svh] flex-col items-start justify-center">
      <h1 className="text-4xl sm:text-6xl">{t.title}</h1>
      <p className="mt-5 text-lg text-muted">{t.text}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-fg"
      >
        {t.retry}
      </button>
    </main>
  );
}
