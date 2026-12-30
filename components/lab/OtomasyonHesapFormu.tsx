"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Kaydirici } from "@/components/lab/Kaydirici";
import { SpokenResult } from "@/components/ui/SpokenResult";
import { sendDraft } from "@/lib/briefDraft";
import { GERI } from "@/lib/gecis";
import type { Locale } from "@/lib/i18n";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import { WORK_DAYS, WORK_WEEKS, automationSavings, savingsNote } from "@/lib/tools/otomasyon";

const text = {
  tr: {
    note: `Yılda ${WORK_WEEKS} çalışma haftası, haftada ${WORK_DAYS} iş günü varsayılır. Otomasyonu kurma ve bakım süresi bu hesaba dahil değil.`,
    perWeek: "Haftada kaç kez yapılıyor",
    minutes: "Her seferinde kaç dakika",
    people: "Kaç kişi yapıyor",
    cost: "Bir çalışanın saatlik maliyeti",
    costHint: "TL, isteğe bağlı",
    weekly: "saat / hafta",
    yearly: "saat / yıl",
    days: "iş günü / yıl",
    share: (n: string) => `Bir kişinin çalışma yılından ${n} hafta`,
    over: "Bir kişinin çalışma yılından fazla",
    full: `${WORK_WEEKS} hafta`,
    money: "yıllık karşılık (TL)",
    toMessage: "Bu hesapla bana yaz",
    withCost: "Maliyeti de ekle",
    prompt: "Yapılan iş:",
  },
  en: {
    note: `Assumes ${WORK_WEEKS} working weeks a year and ${WORK_DAYS} working days a week. Time to build and maintain the automation is not included.`,
    perWeek: "Times per week",
    minutes: "Minutes each time",
    people: "People doing it",
    cost: "Cost of one hour of work",
    costHint: "optional, in your own currency",
    weekly: "hours / week",
    yearly: "hours / year",
    days: "working days / year",
    share: (n: string) => `${n} ${n === "1" ? "week" : "weeks"} of one person's working year`,
    over: "More than one person's working year",
    full: `${WORK_WEEKS} weeks`,
    money: "yearly equivalent",
    toMessage: "Write to me with this result",
    withCost: "Include the cost",
    prompt: "The task:",
  },
};

export function OtomasyonHesapFormu({ locale, service, contactHref, duz }: { locale: Locale; service: string; contactHref: string; duz?: boolean }) {
  const t = text[locale];
  const id = useId();
  const [perWeek, setPerWeek] = useState(5);
  const [minutes, setMinutes] = useState(20);
  const [people, setPeople] = useState(1);
  const [cost, setCost] = useState("");
  const [withCost, setWithCost] = useState(false);
  const input = { perWeek, minutes, people, hourlyCost: Number(cost) || undefined };
  const r = automationSavings(input);
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  const over = r.yearlyWeeks > WORK_WEEKS;
  const share = over ? t.over : t.share(fmt.format(r.yearlyWeeks));

  const sliders = [
    { key: "perWeek", label: t.perWeek, value: perWeek, set: setPerWeek, min: 1, max: 50 },
    { key: "minutes", label: t.minutes, value: minutes, set: setMinutes, min: 1, max: 120 },
    { key: "people", label: t.people, value: people, set: setPeople, min: 1, max: 20 },
  ];
  const stats = [
    { value: r.weeklyHours, label: t.weekly },
    { value: r.yearlyHours, label: t.yearly },
    { value: r.yearlyDays, label: t.days },
  ];

  return (
    <figure className={duz ? "" : "not-prose border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className={duz ? "sr-only" : "mb-2 text-lg font-semibold leading-snug"}>{TOOL_TITLES.otomasyon[locale]}</figcaption>
      <p className="text-sm text-muted">{t.note}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {sliders.map((s) => (
          <label key={s.key} htmlFor={`${id}-${s.key}`} className="flex flex-col justify-between text-sm">
            <span className="flex justify-between gap-2">
              {s.label} <span className="tabular-nums text-accent">{s.value}</span>
            </span>
            <Kaydirici
              id={`${id}-${s.key}`}
              min={s.min}
              max={s.max}
              value={s.value}
              onChange={s.set}
            />
          </label>
        ))}
      </div>

      <label htmlFor={`${id}-cost`} className="mt-5 block max-w-xs text-sm">
        {t.cost} <span className="text-muted">({t.costHint})</span>
        <input
          id={`${id}-cost`}
          type="number"
          inputMode="decimal"
          min={0}
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          className="mt-1.5 w-full border border-field bg-bg px-3 py-2 text-sm focus:border-accent"
        />
      </label>

      <SpokenResult
        text={[
          ...stats.map((s) => `${fmt.format(s.value)} ${s.label}`),
          share,
          ...(r.yearlyCost === undefined ? [] : [`${t.money} ${fmt.format(r.yearlyCost)}`]),
        ].join(", ")}
      />
      <dl className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(5rem,100%),1fr))] gap-4">
        {stats.map((s) => (
          <div key={s.label} className="border-t border-line pt-3">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="text-3xl font-medium tracking-tight">{fmt.format(s.value)}</span>
              <span className="mt-1 block text-xs text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      {/* Aynı sonuç cetvelde: her aralık bir çalışma haftası. Sayılar hemen değişir, yalnızca dolan kısım akar. */}
      <div className="grafik mt-5">
        <div aria-hidden="true" className="relative h-4 overflow-hidden border border-line bg-bg">
          <div
            className={`hafta-dolgu absolute [print-color-adjust:exact] inset-y-0 left-0 w-full origin-left transition-transform duration-(--sure-uzun) ease-(--yavaslayan) ${over ? "iki-kume" : "bg-accent"}`}
            style={{ transform: `scaleX(${Math.min(r.yearlyWeeks / WORK_WEEKS, 1)})` }}
          />
        </div>
        <svg aria-hidden="true" viewBox={`0 0 ${WORK_WEEKS} 1`} preserveAspectRatio="none" className="block h-1.5 w-full overflow-visible stroke-field">
          <path d={Array.from({ length: WORK_WEEKS + 1 }, (_, i) => `M${i} 0V1`).join("")} vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="mt-1.5 flex justify-between gap-4 text-xs text-fg">
          <span>{share}</span>
          <span aria-hidden="true" className="shrink-0 text-muted">
            {t.full}
          </span>
        </p>
      </div>
      {r.yearlyCost !== undefined && (
        <p className="mt-4 text-sm">
          {t.money}: <span className="font-medium">{fmt.format(r.yearlyCost)}</span>
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
        {r.yearlyCost !== undefined && (
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={withCost}
              onChange={(e) => setWithCost(e.target.checked)}
              className="size-4 accent-[var(--color-accent)]"
            />
            {t.withCost}
          </label>
        )}
        <Link
          href={contactHref}
          transitionTypes={GERI}
          onNavigate={() => sendDraft({ source: "hesap", target: contactHref.split("#")[1], service, note: savingsNote(locale, input, withCost), prompt: t.prompt })}
          className="dugme"
        >
          {t.toMessage} <ArrowRight className="size-4" />
        </Link>
      </div>
    </figure>
  );
}
