// "Önce hangi işi otomatikleştireyim?" listesi. Ölçütler otomasyon yazısındaki üç soru: kural net mi, veri dijital mi,
// hatanın zararı küçük mü. Üçü de evet olanlar öne geçer, aralarında haftalık süre sıralar.

import type { Locale } from "../i18n";
import { automationSavings } from "./otomasyon";

export const MAX_TASKS = 5;
export const NAME_LIMIT = 60;
/** Haftada bundan az süren işi kurmak ve bakmak, elle yapmaktan uzun sürer */
export const SMALL_MINUTES = 5;

export const CHECKS = ["rule", "digital", "safe"] as const;
export type Check = (typeof CHECKS)[number];

export interface Task extends Record<Check, boolean> {
  id: number;
  name: string;
  perWeek: number;
  minutes: number;
}

export interface RankedTask {
  id: number;
  name: string;
  weeklyHours: number;
  /** "Hayır" kalan ölçütler */
  missing: Check[];
  /** Otomatikleştirmeye değmeyecek kadar kısa */
  small: boolean;
}

/** Adı yazılmış ve süresi sıfırdan büyük işleri öncelik sırasına koyar. */
export function rankTasks(tasks: Task[]): RankedTask[] {
  return tasks
    .filter((task) => task.name.trim() && task.perWeek > 0 && task.minutes > 0)
    .map((task) => ({
      id: task.id,
      name: task.name.trim(),
      weeklyHours: automationSavings({ perWeek: task.perWeek, minutes: task.minutes, people: 1 }).weeklyHours,
      missing: CHECKS.filter((check) => !task[check]),
      small: task.perWeek * task.minutes < SMALL_MINUTES,
    }))
    .toSorted((a, b) => Number(a.small) - Number(b.small) || a.missing.length - b.missing.length || b.weeklyHours - a.weeklyHours);
}

const REASONS: Record<Locale, Record<Check | "small" | "ready", string>> = {
  tr: {
    ready: "Başlamak için uygun.",
    rule: "Önce kuralını netleştir.",
    digital: "Önce bilgiyi dijitale geçir.",
    safe: "Hatası pahalı, ikinci tura bırak.",
    small: "Çok kısa sürüyor, elle yapmak daha kolay.",
  },
  en: {
    ready: "A good place to start.",
    rule: "Make its rule clear first.",
    digital: "Move the information into digital form first.",
    safe: "Mistakes are costly here; leave it for the second round.",
    small: "It takes very little time; doing it by hand is easier.",
  },
};

/** Sıranın nedeni, tek satır */
export function reasonFor(locale: Locale, task: RankedTask) {
  const t = REASONS[locale];
  if (task.small) return t.small;
  return task.missing.length ? task.missing.map((check) => t[check]).join(" ") : t.ready;
}

const UNITS: Record<Locale, Record<"hour" | "minute", [one: string, many: string]>> = {
  tr: { hour: ["saat", "saat"], minute: ["dakika", "dakika"] },
  en: { hour: ["hour", "hours"], minute: ["minute", "minutes"] },
};

/** Haftalık süre: bir saatten kısaysa dakika olarak */
export function weeklyTime(locale: Locale, hours: number) {
  // Önce yuvarlanır: 59,6 dakika "60 dakika" değil "1 saat" olsun
  const minutes = Math.max(1, Math.round(hours * 60));
  const [value, unit] = minutes < 60 ? ([minutes, "minute"] as const) : ([Math.round(hours * 10) / 10, "hour"] as const);
  const amount = `${new Intl.NumberFormat(locale).format(value)} ${UNITS[locale][unit][value === 1 ? 0 : 1]}`;
  return locale === "tr" ? `haftada ${amount}` : `${amount} a week`;
}

/** Listeyi ziyaretçinin mesajına girecek metne çevirir. */
export function tasksNote(locale: Locale, ranked: RankedTask[]) {
  const head = locale === "tr" ? "Otomatikleştirmek istediğimiz işler:" : "Tasks we would like to automate:";
  return [head, ...ranked.map((task, i) => `${i + 1}. ${task.name} (${weeklyTime(locale, task.weeklyHours)})`)].join("\n");
}
