"use client";

import { useId, useState } from "react";
import { Kaydirici } from "@/components/lab/Kaydirici";
import { RadioPills } from "@/components/ui/RadioPills";
import { SpokenResult } from "@/components/ui/SpokenResult";
import type { Locale } from "@/lib/i18n";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import { memoryGb, SIZES, TIER_GB, tierFor, type Precision, type Tier } from "@/lib/tools/bellek";

const text = {
  tr: {
    note: "Kaba bir hesap: ağırlıklar ve %15 pay. Uzun metinlerde bağlam için ek bellek gerekir.",
    size: "Model boyutu",
    billion: "milyar parametre",
    precision: "Hassasiyet",
    bits: { 16: "16 bit (tam)", 8: "8 bit", 4: "4 bit (sıkıştırılmış)" },
    need: "gereken yaklaşık bellek",
    fits: "Bu modelin tamamı şuraya sığar:",
    over: "48 GB'ı aşıyor",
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
    note: "A rough estimate: weights plus 15% headroom. Long texts need extra memory for the context.",
    size: "Model size",
    billion: "billion parameters",
    precision: "Precision",
    bits: { 16: "16-bit (full)", 8: "8-bit", 4: "4-bit (quantized)" },
    need: "approximate memory needed",
    fits: "The whole model fits on:",
    over: "more than 48 GB",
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

// Çubuğun sağ ucu; son işaretin (48) ötesinde biraz yer kalır
const BAR_GB = 52;
const marks = Object.entries(TIER_GB) as [Tier, number][];

/** `duz`: başlığını sayfanın verdiği yerde kutusuz durur */
export function BellekHesap({ locale, duz }: { locale: Locale; duz?: boolean }) {
  const t = text[locale];
  const id = useId();
  const [index, setIndex] = useState(3);
  const [bits, setBits] = useState<Precision>(4);
  const billions = SIZES[index];
  const gb = memoryGb(billions, bits);
  const tier = tierFor(gb);
  const over = tier === "server";
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  return (
    <figure className={duz ? "" : "not-prose border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className={duz ? "sr-only" : "mb-2 text-lg font-semibold leading-snug"}>{TOOL_TITLES.bellek[locale]}</figcaption>
      <p className="text-sm text-muted">{t.note}</p>

      <label htmlFor={`${id}-size`} className="mt-5 block text-sm">
        <span className="flex justify-between">
          {t.size}
          <span className="tabular-nums text-accent">
            {billions} {t.billion}
          </span>
        </span>
        <Kaydirici
          id={`${id}-size`}
          min={0}
          max={SIZES.length - 1}
          value={index}
          onChange={setIndex}
          aria-valuetext={`${billions} ${t.billion}`}
        />
      </label>

      <RadioPills
        label={t.precision}
        options={([16, 8, 4] as Precision[]).map((b) => ({ value: b, label: t.bits[b] }))}
        value={bits}
        onChange={setBits}
      />

      <SpokenResult text={`${fmt.format(gb)} GB ${t.need}. ${t.fits} ${t.tiers[tier]}`} />
      <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
        <div>
          <span className="text-4xl font-medium tracking-tight">~{fmt.format(gb)} GB</span>
          <span className="mt-1 block text-xs text-muted">{t.need}</span>
        </div>
        <div>
          <p className="text-sm text-muted">{t.fits}</p>
          <p className="mt-1 font-medium">{t.tiers[tier]}</p>
          <p className="mt-2 text-xs text-muted">{t.cpu}</p>
        </div>
      </div>

      {/* Aynı sonuç çubukta: dolan kısım gereken bellek, işaretler kartlar. Metni yukarıda. */}
      <div aria-hidden="true" className="grafik @container mt-6">
        <div className="relative h-4 overflow-hidden border border-line bg-bg">
          <div
            className={`absolute [print-color-adjust:exact] inset-y-0 left-0 w-full origin-left transition-transform duration-(--sure-uzun) ease-(--yavaslayan) ${over ? "iki-kume" : "bg-accent"}`}
            style={{ transform: `scaleX(${Math.min(gb / BAR_GB, 1)})` }}
          />
        </div>
        <div className="relative mt-1 h-9 text-xs tabular-nums">
          {marks.map(([name, size]) => (
            <span
              key={name}
              className={`absolute flex -translate-x-1/2 whitespace-nowrap flex-col items-center gap-0.5 transition-colors ${name === tier ? "font-medium text-fg" : "text-muted"}`}
              style={{ left: `${(size / BAR_GB) * 100}%` }}
            >
              <span className={`h-2 w-px [print-color-adjust:exact] ${name === tier ? "bg-fg" : "bg-field"}`} />
              <span className={size === 12 || size === 16 ? "@max-[12rem]:invisible" : ""}>{size === 48 ? "48 GB" : size}</span>
            </span>
          ))}
        </div>
        {over && <p className="text-right text-xs text-fg">{t.over}</p>}
      </div>
    </figure>
  );
}
