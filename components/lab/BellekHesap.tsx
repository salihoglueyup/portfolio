"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { PRECISIONS, memoryGb, tierFor, type Precision, type Tier } from "@/lib/tools/bellek";

const text = {
  tr: {
    title: "Hangi model bilgisayarımda çalışır?",
    note: "Kaba bir hesap: ağırlıklar ve %15 pay. Uzun metinlerde bağlam için ek bellek gerekir.",
    size: "Model boyutu",
    billion: "milyar parametre",
    precision: "Hassasiyet",
    bits: { 16: "16 bit (tam)", 8: "8 bit", 4: "4 bit (sıkıştırılmış)" },
    need: "gereken yaklaşık bellek",
    fits: "Bu modelin tamamı şuraya sığar:",
    cpu: "Ekran kartı yoksa: en az bu kadar boş sistem belleğiyle işlemcide çalışır ama belirgin şekilde yavaştır.",
    tiers: {
      gpu8: "8 GB belleği olan bir ekran kartı",
      gpu12: "12 GB belleği olan bir ekran kartı",
      gpu16: "16 GB belleği olan bir ekran kartı",
      gpu24: "24 GB belleği olan bir ekran kartı",
      gpu48: "48 GB ekran kartı belleği ya da 64 GB birleşik bellekli bir bilgisayar",
      server: "Birden çok ekran kartı ya da sunucu; daha küçük bir model veya 4 bit sürüm denenebilir",
    } satisfies Record<Tier, string>,
  },
  en: {
    title: "Which model runs on my computer?",
    note: "A rough estimate: weights plus 15% headroom. Long texts need extra memory for the context.",
    size: "Model size",
    billion: "billion parameters",
    precision: "Precision",
    bits: { 16: "16-bit (full)", 8: "8-bit", 4: "4-bit (quantized)" },
    need: "approximate memory needed",
    fits: "The whole model fits on:",
    cpu: "Without a GPU: it runs on the CPU with at least this much free system memory, but noticeably slower.",
    tiers: {
      gpu8: "A graphics card with 8 GB of memory",
      gpu12: "A graphics card with 12 GB of memory",
      gpu16: "A graphics card with 16 GB of memory",
      gpu24: "A graphics card with 24 GB of memory",
      gpu48: "48 GB of GPU memory, or a computer with 64 GB of unified memory",
      server: "Several graphics cards or a server; try a smaller model or a 4-bit version",
    } satisfies Record<Tier, string>,
  },
};

const SIZES = [1, 3, 7, 8, 14, 32, 70];

export function BellekHesap({ locale }: { locale: Locale }) {
  const t = text[locale];
  const id = useId();
  const [index, setIndex] = useState(3);
  const [bits, setBits] = useState<Precision>(4);
  const billions = SIZES[index];
  const gb = memoryGb(billions, bits);
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  return (
    <figure className="not-prose mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <figcaption className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.title}</figcaption>
      <p className="mt-2 text-sm text-muted">{t.note}</p>

      <label htmlFor={`${id}-size`} className="mt-5 block text-sm">
        <span className="flex justify-between">
          {t.size}
          <output className="font-mono text-accent">
            {billions} {t.billion}
          </output>
        </span>
        <input
          id={`${id}-size`}
          type="range"
          min={0}
          max={SIZES.length - 1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
          aria-valuetext={`${billions} ${t.billion}`}
          className="mt-2 w-full accent-[var(--color-accent)]"
        />
      </label>

      <div role="radiogroup" aria-label={t.precision} className="mt-5 flex flex-wrap gap-2">
        {(Object.keys(PRECISIONS).map(Number) as Precision[]).sort((a, b) => b - a).map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={bits === b}
            onClick={() => setBits(b)}
            className="rounded-full border border-line px-4 py-2 text-sm text-muted aria-checked:border-fg aria-checked:bg-fg aria-checked:text-bg"
          >
            {t.bits[b]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center" aria-live="polite">
        <div className="rounded-xl border border-line bg-bg p-4">
          <span className="text-3xl font-medium">~{fmt.format(gb)} GB</span>
          <span className="mt-1 block text-xs text-muted">{t.need}</span>
        </div>
        <div>
          <p className="text-sm text-muted">{t.fits}</p>
          <p className="mt-1 font-medium">{t.tiers[tierFor(gb)]}</p>
          <p className="mt-2 text-xs text-muted">{t.cpu}</p>
        </div>
      </div>
    </figure>
  );
}
