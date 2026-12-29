import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function postDate(locale: Locale, value: string) {
  const [year, month, day] = value.split("-");
  const name = ui[locale].months[Number(month) - 1];
  return `${Number(day)} ${name} ${year}`;
}
