// Tekrarlayan bir işin yıllık zaman (ve isteğe bağlı maliyet) karşılığı.
// Yılda 46 çalışma haftası varsayılır (tatil ve izinler düşülmüş). Kurulum ve bakım süresi dahil değildir.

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
