"use client";

import { useId, useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { simulateLeak, type SplitMethod } from "@/lib/leak";

const text = {
  tr: {
    title: "Kendin dene",
    note: "Model eğitilmiyor; yalnızca hangi kayıtların iki kümede birden bulunduğu sayılıyor.",
    windowsFirst: "Pencerele → rastgele böl",
    splitFirst: "Önce böl → pencerele",
    records: "Kayıt sayısı",
    window: "Pencere boyu",
    test: "Test oranı",
    leaked: "eğitimde görülmüş kayıt içeren test penceresi",
    shared: "test kayıtlarının eğitimde de bulunanı",
    neighbour: "komşusu eğitimde olan test penceresi",
    strip: "Pencerelerin sırayla hangi kümeye düştüğü (örnek)",
    train: "eğitim",
    testLabel: "test",
  },
  en: {
    title: "Try it yourself",
    note: "No model is trained; it only counts which records end up in both sets.",
    windowsFirst: "Window → split randomly",
    splitFirst: "Split first → window",
    records: "Records",
    window: "Window size",
    test: "Test share",
    leaked: "of test windows contain a record seen in training",
    shared: "of test records also appear in training",
    neighbour: "of test windows have a neighbour in training",
    strip: "Which set each window lands in, in order (sample)",
    train: "training",
    testLabel: "test",
  },
};

const percent = (locale: Locale, value: number) =>
  new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: value > 0 && value < 0.995 ? 1 : 0 }).format(value);

/** CyberGuard yazısındaki bölme hatasını tarayıcıda canlı gösterir. */
export function LeakDemo({ locale }: { locale: Locale }) {
  const t = text[locale];
  const id = useId();
  const [method, setMethod] = useState<SplitMethod>("windowsFirst");
  const [records, setRecords] = useState(2000);
  const [window, setWindow] = useState(10);
  const [testShare, setTestShare] = useState(20);

  const result = useMemo(
    () => simulateLeak({ records, window, testRatio: testShare / 100, method }),
    [records, window, testShare, method],
  );
  const sample = useMemo(() => {
    const n = result.isTest.length;
    return Array.from({ length: Math.min(80, n) }, (_, i) => result.isTest[Math.floor((i * n) / Math.min(80, n))]);
  }, [result]);

  const sliders = [
    { key: "records", label: t.records, value: records, set: setRecords, min: 200, max: 5000, step: 100, shown: records },
    { key: "window", label: t.window, value: window, set: setWindow, min: 2, max: 30, step: 1, shown: window },
    { key: "test", label: t.test, value: testShare, set: setTestShare, min: 10, max: 40, step: 5, shown: percent(locale, testShare / 100) },
  ];
  const stats = [
    { value: result.leakedWindows, label: t.leaked },
    { value: result.sharedRecords, label: t.shared },
    { value: result.trainNeighbour, label: t.neighbour },
  ];

  return (
    <figure className="not-prose mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <figcaption className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.title}</figcaption>
      <p className="mt-2 text-sm text-muted">{t.note}</p>

      <div role="radiogroup" aria-label={t.title} className="mt-5 inline-flex flex-wrap gap-1 rounded-full border border-line p-1">
        {(["windowsFirst", "splitFirst"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="radio"
            aria-checked={method === m}
            onClick={() => setMethod(m)}
            className="rounded-full px-4 py-2 text-sm text-muted aria-checked:bg-fg aria-checked:text-bg"
          >
            {t[m]}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {sliders.map((s) => (
          <label key={s.key} htmlFor={`${id}-${s.key}`} className="text-sm">
            <span className="flex justify-between">
              {s.label} <output className="font-mono text-accent">{s.shown}</output>
            </span>
            <input
              id={`${id}-${s.key}`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
              className="mt-2 w-full accent-[var(--color-accent)]"
            />
          </label>
        ))}
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-line bg-bg p-4">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className={`text-2xl font-medium ${s.value > 0 ? "text-fg" : "text-accent"}`}>{percent(locale, s.value)}</span>
              <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="text-xs text-muted">{t.strip}</p>
        <div aria-hidden="true" className="mt-2 flex h-6 gap-px overflow-hidden rounded-md">
          {sample.map((test, i) => (
            <span key={i} className={`flex-1 ${test ? "bg-fg" : "bg-accent/35"}`} />
          ))}
        </div>
        <p className="mt-2 flex gap-4 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-accent/35" /> {t.train}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-fg" /> {t.testLabel}
          </span>
        </p>
      </div>
    </figure>
  );
}
