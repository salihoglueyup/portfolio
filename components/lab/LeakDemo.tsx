"use client";

import { useId, useMemo, useState } from "react";
import { RadioPills } from "@/components/ui/RadioPills";
import { SpokenResult } from "@/components/ui/SpokenResult";
import type { Locale } from "@/lib/i18n";
import { overlapSample, simulateLeak, type RecordSide, type SplitMethod } from "@/lib/leak";

const text = {
  tr: {
    title: "Kaç kayıt iki kümeye birden düşüyor?",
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
    both: "iki kümede de",
    overlap: "Yakından bak: art arda gelen birkaç pencere ve altında kayıtları",
    overlapResult: (n: number, window: number) =>
      n > 0
        ? `İlk test penceresindeki ${window} kaydın ${n} tanesi eğitimde de var.`
        : "Test pencerelerindeki hiçbir kayıt eğitimde yok; kümeler sınırda ayrılıyor.",
    noTest: "Bu ayarda test için ayrılan kayıt bir pencereden az, hiç test penceresi çıkmıyor.",
  },
  en: {
    title: "How many records land in both sets?",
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
    both: "in both sets",
    overlap: "A closer look: a few windows in a row, with their records below",
    overlapResult: (n: number, window: number) =>
      n > 0
        ? `${n} of the ${window} records in the first test window are also in training.`
        : "None of the records in the test windows are in training; the sets part at the boundary.",
    noTest: "With these settings fewer records are set aside for testing than one window needs, so there are no test windows.",
  },
};

const sideClass: Record<RecordSide, string> = { train: "bg-accent/35", test: "bg-fg", both: "iki-kume" };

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

  const { result, overlap } = useMemo(() => {
    const input = { records, window, testRatio: testShare / 100, method };
    const result = simulateLeak(input);
    return { result, overlap: overlapSample(input, result) };
  }, [records, window, testShare, method]);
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
    <figure className="not-prose rounded-2xl bg-surface p-5 sm:p-8 print:border print:border-line">
      <figcaption className="font-baslik text-2xl leading-tight">{t.title}</figcaption>
      <p className="mt-2 text-sm text-muted">{t.note}</p>

      <RadioPills
        label={t.title}
        options={(["windowsFirst", "splitFirst"] as const).map((m) => ({ value: m, label: t[m] }))}
        value={method}
        onChange={setMethod}
      />

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {sliders.map((s) => (
          <label key={s.key} htmlFor={`${id}-${s.key}`} className="flex flex-col justify-between text-sm">
            <span className="flex justify-between">
              {s.label} <span className="tabular-nums text-accent">{s.shown}</span>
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

      <SpokenResult text={stats.map((s) => `${percent(locale, s.value)} ${s.label}`).join(", ")} />
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="border-t border-line pt-3">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className={`font-baslik text-3xl ${s.value > 0 ? "text-fg" : "text-accent"}`}>{percent(locale, s.value)}</span>
              <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <p className="text-xs text-muted">{t.overlap}</p>
        {/* Yöntem değişince pencereler yeni yerine kayar: sızıntının nereden geldiği hareketten okunur */}
        <div aria-hidden="true" className="mt-2 space-y-1 grafik">
          {overlap.windows.map((w, i) => (
            <div key={i} className="relative h-3">
              <span
                className={`absolute inset-y-0 rounded-sm transition-[left,width,background-color] duration-(--sure-uzun) ${w.test ? "bg-fg" : "bg-accent/35"}`}
                style={{ left: `${(w.start / overlap.records.length) * 100}%`, width: `${(window / overlap.records.length) * 100}%` }}
              />
            </div>
          ))}
          <div className="flex h-6 gap-px pt-1">
            {overlap.records.map((side, i) => (
              <span key={i} className={`flex-1 rounded-[2px] ${sideClass[side]}`} />
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm">{overlap.shared === null ? t.noTest : t.overlapResult(overlap.shared, window)}</p>
      </div>

      <div className="mt-6">
        <p className="text-xs text-muted">{t.strip}</p>
        <div aria-hidden="true" className="mt-2 flex h-6 gap-px overflow-hidden rounded-md grafik">
          {sample.map((test, i) => (
            <span key={i} className={`flex-1 ${test ? "bg-fg" : "bg-accent/35"}`} />
          ))}
        </div>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-accent/35 grafik" /> {t.train}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-fg grafik" /> {t.testLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="iki-kume size-2.5 rounded-sm grafik" /> {t.both}
          </span>
        </p>
      </div>
    </figure>
  );
}
