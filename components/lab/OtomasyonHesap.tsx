"use client";

import { useId, useState } from "react";
import { SpokenResult } from "@/components/ui/SpokenResult";
import type { Locale } from "@/lib/i18n";
import { WORK_WEEKS, automationSavings } from "@/lib/tools/otomasyon";

const text = {
  tr: {
    title: "Bu işi otomatikleştirmek ne kazandırır?",
    note: `Yılda ${WORK_WEEKS} çalışma haftası varsayılır. Otomasyonu kurma ve bakım süresi bu hesaba dahil değil.`,
    perWeek: "Haftada kaç kez yapılıyor",
    minutes: "Her seferinde kaç dakika",
    people: "Kaç kişi yapıyor",
    cost: "Saatlik maliyet",
    costHint: "isteğe bağlı, kendi para biriminle",
    weekly: "saat / hafta",
    yearly: "saat / yıl",
    days: "iş günü / yıl",
    money: "yıllık karşılık",
  },
  en: {
    title: "What does automating this task save?",
    note: `Assumes ${WORK_WEEKS} working weeks a year. Time to build and maintain the automation is not included.`,
    perWeek: "Times per week",
    minutes: "Minutes each time",
    people: "People doing it",
    cost: "Hourly cost",
    costHint: "optional, in your own currency",
    weekly: "hours / week",
    yearly: "hours / year",
    days: "working days / year",
    money: "yearly equivalent",
  },
};

export function OtomasyonHesap({ locale }: { locale: Locale }) {
  const t = text[locale];
  const id = useId();
  const [perWeek, setPerWeek] = useState(5);
  const [minutes, setMinutes] = useState(20);
  const [people, setPeople] = useState(1);
  const [cost, setCost] = useState("");
  const r = automationSavings({ perWeek, minutes, people, hourlyCost: Number(cost) || undefined });
  const fmt = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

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
    <figure className="not-prose mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <figcaption className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.title}</figcaption>
      <p className="mt-2 text-sm text-muted">{t.note}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {sliders.map((s) => (
          <label key={s.key} htmlFor={`${id}-${s.key}`} className="text-sm">
            <span className="flex justify-between gap-2">
              {s.label} <span className="font-mono text-accent">{s.value}</span>
            </span>
            <input
              id={`${id}-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
              className="mt-2 w-full accent-[var(--color-accent)]"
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
          className="mt-1.5 w-full rounded-xl border border-field bg-bg px-3.5 py-2.5 text-sm focus:border-accent"
        />
      </label>

      <SpokenResult
        text={[
          ...stats.map((s) => `${fmt.format(s.value)} ${s.label}`),
          ...(r.yearlyCost === undefined ? [] : [`${t.money} ${fmt.format(r.yearlyCost)}`]),
        ].join(", ")}
      />
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-bg p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="text-2xl font-medium">{fmt.format(s.value)}</span>
              <span className="mt-1 block text-xs text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      {r.yearlyCost !== undefined && (
        <p className="mt-4 text-sm">
          {t.money}: <span className="font-medium">{fmt.format(r.yearlyCost)}</span>
        </p>
      )}
    </figure>
  );
}
