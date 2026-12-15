// Tekrarlayan bir işin yıllık zaman (ve isteğe bağlı maliyet) karşılığı.
// Yılda 46 çalışma haftası varsayılır (tatil ve izinler düşülmüş). Kurulum ve bakım süresi dahil değildir.

import type { Locale } from "../i18n";

export const WORK_WEEKS = 46;

export interface AutomationInput {
  /** Haftada kaç kez yapılıyor */
  perWeek: number;
  /** Her seferinde kaç dakika */
  minutes: number;
  /** Kaç kişi yapıyor */
  people: number;
  /** Saatlik maliyet (isteğe bağlı, kullanıcının girdiği) */
  hourlyCost?: number;
}

export function automationSavings({ perWeek, minutes, people, hourlyCost }: AutomationInput) {
  const weeklyHours = (perWeek * minutes * people) / 60;
  const yearlyHours = weeklyHours * WORK_WEEKS;
  return {
    weeklyHours,
    yearlyHours,
    /** 8 saatlik iş günü olarak */
    yearlyDays: yearlyHours / 8,
    yearlyCost: hourlyCost && hourlyCost > 0 ? yearlyHours * hourlyCost : undefined,
  };
}

/** Hesabı, ziyaretçinin mesajına girecek cümleye çevirir. Maliyet yalnızca istenirse yazılır. */
export function savingsNote(locale: Locale, input: AutomationInput, includeCost: boolean) {
  const { yearlyHours, yearlyDays, yearlyCost } = automationSavings(input);
  const n = (value: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: value < 10 ? 1 : 0 }).format(value);
  const { perWeek, minutes, people } = input;
  const cost = includeCost && yearlyCost !== undefined ? n(yearlyCost) : undefined;
  if (locale === "tr") {
    return (
      `Haftada ${perWeek} kez yaptığımız bir iş var. Her seferinde ${people > 1 ? `${people} kişinin kişi başı ${minutes} dakikasını` : `${minutes} dakika`} alıyor. ` +
      `Yılda yaklaşık ${n(yearlyHours)} saatimiz (${n(yearlyDays)} iş günü) buna gidiyor.` +
      (cost ? ` Saatlik maliyetimize göre bu, kendi para birimimizle yılda yaklaşık ${cost} ediyor.` : "")
    );
  }
  const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;
  return (
    `We have a task we do ${plural(perWeek, "time")} a week. It takes ${people > 1 ? `${people} people ` : ""}${plural(minutes, "minute")}${people > 1 ? " each" : ""} every time. ` +
    `That is about ${n(yearlyHours)} hours (${n(yearlyDays)} working days) a year.` +
    (cost ? ` At our hourly rate it comes to about ${cost} a year, in our own currency.` : "")
  );
}
