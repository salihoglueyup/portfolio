"use client";

import { useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { SpokenResult } from "@/components/ui/SpokenResult";
import { useKayma } from "@/components/ui/useKayma";
import { sendDraft } from "@/lib/briefDraft";
import { GERI } from "@/lib/gecis";
import type { Locale } from "@/lib/i18n";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import { CHECKS, MAX_TASKS, NAME_LIMIT, rankTasks, reasonFor, tasksNote, weeklyTime, type Check, type Task } from "@/lib/tools/ilkIs";

const text = {
  tr: {
    note: "Elle yaptığın birkaç işi yaz, uygun olan kutuları işaretle. Liste yalnızca bu sayfada durur.",
    task: "İş",
    name: "Ne yapılıyor",
    examples: ["Formdan gelen talebi tabloya yazmak", "Haftalık raporu hazırlamak", "Randevu hatırlatması göndermek", "Stok sayısını güncellemek", "Gelen e-postaları dosyalamak"],
    example: "ör.",
    perWeek: "Haftada kaç kez",
    minutes: "Kaç dakika",
    checks: { rule: "Kuralı net", digital: "Bilgisi dijital", safe: "Hatası kolay düzelir" } satisfies Record<Check, string>,
    add: "İş ekle",
    remove: "Sil",
    result: "Sırayla",
    empty: "En az bir işin adını yazınca sıra burada çıkar.",
    unfinished: (names: string) => `Kaç kez ve kaç dakika olduğunu da yazınca sıraya girer: ${names}.`,
    spoken: (count: number, name: string, time: string) => `${count} iş sıralandı. İlk sırada: ${name}, ${time}.`,
    toMessage: "Bu listeyle bana yaz",
    prompt: "Kullandığımız araçlar:",
  },
  en: {
    note: "Write down a few tasks you do by hand and tick the boxes that fit. The list stays on this page only.",
    task: "Task",
    name: "What is done",
    examples: ["Copy form requests into a sheet", "Prepare the weekly report", "Send appointment reminders", "Update stock counts", "File incoming emails"],
    example: "e.g.",
    perWeek: "Times a week",
    minutes: "Minutes each time",
    checks: { rule: "Its rule is clear", digital: "Its data is digital", safe: "Mistakes are easy to fix" } satisfies Record<Check, string>,
    add: "Add a task",
    remove: "Remove",
    result: "In order",
    empty: "Name at least one task and the order appears here.",
    unfinished: (names: string) => `Add how often and how long to put this in order: ${names}.`,
    spoken: (count: number, name: string, time: string) => `${count} ${count === 1 ? "task" : "tasks"} in order. First: ${name}, ${time}.`,
    toMessage: "Write to me with this list",
    prompt: "Tools we use:",
  },
};

/** Sayılar yazıldığı gibi tutulur; silip yeniden yazarken alan kendi kendine değişmesin */
type Row = Omit<Task, "perWeek" | "minutes"> & Record<"perWeek" | "minutes", string>;

const LIMITS = { perWeek: 200, minutes: 600 };
const clamp = (value: string, key: keyof typeof LIMITS) => Math.min(LIMITS[key], Math.max(0, Number(value) || 0));
const amount = (row: Row, key: keyof typeof LIMITS) => clamp(row[key], key);
const toTask = (row: Row): Task => ({ ...row, perWeek: amount(row, "perWeek"), minutes: amount(row, "minutes") });
const blank = (id: number): Row => ({ id, name: "", perWeek: "5", minutes: "10", rule: false, digital: false, safe: false });
const field = "mt-1 w-full border border-field bg-bg px-2.5 py-1.5 text-sm placeholder:text-muted focus:border-accent";

/** Elle yapılan işleri otomasyon yazısındaki üç soruya göre sıralar (lib/tools/ilkIs.ts). Hiçbir şey saklanmaz. */
export function IlkIsFormu({ locale, service, contactHref, duz }: { locale: Locale; service: string; contactHref: string; duz?: boolean }) {
  const t = text[locale];
  const id = useId();
  const [tasks, setTasks] = useState<Row[]>([blank(0), blank(1)]);
  const nextId = useRef(2);
  const list = useRef<HTMLOListElement>(null);
  const { liste: siraListesi, olc } = useKayma<HTMLOListElement>(duz ? undefined : "var(--color-surface)");
  const addButton = useRef<HTMLButtonElement>(null);
  const ranked = rankTasks(tasks.map(toTask));
  const unfinished = tasks.filter((row) => row.name.trim() && !(amount(row, "perWeek") && amount(row, "minutes"))).map((row) => row.name.trim());

  const change = (task: Row, patch: Partial<Row>) => {
    olc();
    setTasks((all) => all.map((x) => (x.id === task.id ? { ...x, ...patch } : x)));
  };

  function add() {
    setTasks((all) => [...all, blank(nextId.current++)]);
    // Yeni satır çizilince adına geçilir
    requestAnimationFrame(() => list.current?.querySelector<HTMLInputElement>("li:last-child input")?.focus());
  }

  function remove(task: Row) {
    olc();
    setTasks((all) => all.filter((x) => x.id !== task.id));
    // Silinen satırla birlikte odak kaybolmasın
    requestAnimationFrame(() => addButton.current?.focus());
  }

  return (
    <figure className={duz ? "" : "not-prose border border-line bg-surface p-4 sm:p-6"}>
      <figcaption className={duz ? "sr-only" : "mb-2 text-lg font-semibold leading-snug"}>{TOOL_TITLES.ilkIs[locale]}</figcaption>
      <p className="text-sm text-muted">{t.note}</p>

      <ol ref={list} className="mt-5 space-y-3">
        {tasks.map((task, i) => (
          <li key={task.id}>
            <fieldset className="border border-line bg-bg px-3 pb-3 pt-2 sm:px-4">
              <legend className="sr-only">
                {t.task} {i + 1}
              </legend>
              <div className="flex items-center justify-between">
                <span aria-hidden="true" className="bilgi">
                  {t.task} {i + 1}
                </span>
                {tasks.length > 1 && (
                  <button type="button" onClick={() => remove(task)} className="inline-flex items-center gap-1 py-1 text-sm text-muted hover:text-fg">
                    <X className="size-3.5" /> {t.remove}
                    <span className="sr-only">
                      ({t.task} {i + 1})
                    </span>
                  </button>
                )}
              </div>
              <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-[minmax(0,1fr)_8.5rem_8.5rem]">
                <label htmlFor={`${id}-${task.id}-ad`} className="col-span-2 text-sm sm:col-span-1">
                  {t.name}
                  <input
                    id={`${id}-${task.id}-ad`}
                    value={task.name}
                    maxLength={NAME_LIMIT}
                    placeholder={`${t.example} ${t.examples[i]}`}
                    onChange={(e) => change(task, { name: e.target.value })}
                    className={field}
                  />
                </label>
                {(
                  [
                    ["perWeek", t.perWeek],
                    ["minutes", t.minutes],
                  ] as const
                ).map(([key, label]) => (
                  <label key={key} htmlFor={`${id}-${task.id}-${key}`} className="flex flex-col justify-between text-sm">
                    {label}
                    <input
                      id={`${id}-${task.id}-${key}`}
                      type="number"
                      inputMode="decimal"
                      min={1}
                      max={LIMITS[key]}
                      step="any"
                      value={task[key]}
                      onChange={(e) => change(task, { [key]: e.target.value })}
                      // Alandan çıkınca sınır dışı değer, hesapta kullanılan değere çekilir
                      onBlur={(e) => e.target.value && change(task, { [key]: String(clamp(e.target.value, key)) })}
                      className={field}
                    />
                  </label>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
                {CHECKS.map((check) => (
                  <label key={check} className="inline-flex cursor-pointer items-center gap-2 py-0.5 text-sm">
                    <input type="checkbox" checked={task[check]} onChange={(e) => change(task, { [check]: e.target.checked })} className="size-4 accent-[var(--color-accent)]" />
                    {t.checks[check]}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      {/* Sınıra gelince düğme kaybolmaz, soluklaşır: silinen satırdan sonra odak buraya döner */}
      <button ref={addButton} type="button" onClick={add} aria-disabled={tasks.length >= MAX_TASKS} disabled={tasks.length >= MAX_TASKS} className="dugme mt-3 disabled:cursor-not-allowed disabled:opacity-60">
        <Plus className="size-4" /> {t.add}
      </button>

      <SpokenResult text={ranked.length ? t.spoken(ranked.length, ranked[0].name, weeklyTime(locale, ranked[0].weeklyHours)) : t.empty} />
      <div className="mt-6 border-t border-line pt-5">
        <p className="font-semibold">{t.result}</p>
        {ranked.length ? (
          <>
            <ol ref={siraListesi} className="mt-3 space-y-3">
              {ranked.map((task, i) => (
                <li key={task.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-baseline">
                  <span className={`bilgi ${!task.small && !task.missing.length ? "text-accent" : ""}`}>{i + 1}</span>
                  <span className="wrap-anywhere">
                    <span className="font-[550]">{task.name}</span> <span className="text-sm text-muted">{weeklyTime(locale, task.weeklyHours)}</span>
                    <span className="block text-sm">{reasonFor(locale, task)}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link
              href={contactHref}
              transitionTypes={GERI}
              onNavigate={() => sendDraft({ source: "liste", target: contactHref.split("#")[1], service, note: tasksNote(locale, ranked), prompt: t.prompt })}
              className="dugme mt-5"
            >
              {t.toMessage} <ArrowRight className="size-4" />
            </Link>
          </>
        ) : (
          !unfinished.length && <p className="mt-2 text-sm text-muted">{t.empty}</p>
        )}
        {unfinished.length > 0 && <p className="mt-3 text-sm text-muted wrap-anywhere">{t.unfinished(unfinished.join(", "))}</p>}
      </div>
    </figure>
  );
}
