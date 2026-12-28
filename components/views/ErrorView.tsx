"use client";

import { useEffect } from "react";
import { PageHead } from "@/components/ui/PageHead";
import { Sayfa } from "@/components/ui/Sayfa";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function ErrorView({ locale, error, retry }: { locale: Locale; error: unknown; retry: () => void }) {
  const t = ui[locale].error;
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Sayfa>
      <PageHead locale={locale} title={t.title} lead={t.text}>
      <button
        type="button"
        onClick={() => retry()}
        className="dugme dugme-dolu mt-4"
      >
        {t.retry}
      </button>
      </PageHead>
    </Sayfa>
  );
}
