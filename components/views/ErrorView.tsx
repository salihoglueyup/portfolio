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
    <main className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <h1 className="text-3xl font-medium tracking-tight">{t.title}</h1>
      <p className="mt-3 text-muted">{t.text}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
      >
        {t.retry}
      </button>
    </main>
  );
}
