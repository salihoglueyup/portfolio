import { cacheLife } from "next/cache";
import yedek from "./data/katki.json";
import type { Donem } from "./donem";
import { CELL, TOP } from "./katki-gun";
import { sureli } from "./sureli";

/** GitHub'daki son bir yıl: her gün için 0–4 arası yoğunluk, `start` gününden (pazar) başlayarak sırayla */
export interface Contributions {
  start: string;
  total: number;
  levels: string;
}

const URL = "https://github.com/users/salihoglueyup/contributions";
const DAY = 86_400_000;
const SURE = 8000;

/** Profildeki katkı takviminin HTML'ini okur. Beklenen biçimde değilse null: eksik ya da kaymış tablo gösterilmez. */
export function parseContributions(html: string): Contributions | null {
  const total = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replaceAll(",", ""));
  const days = [...html.matchAll(/<td[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*\bdata-level="([0-4])"/g)]
    .map(([, date, level]) => ({ date, level }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const start = days[0]?.date;
  if (Number.isNaN(total) || days.length < 360 || new Date(start).getUTCDay() !== 0) return null;
  if (days.some(({ date }, i) => Date.parse(date) !== Date.parse(start) + i * DAY)) return null;
  return { start, total, levels: days.map(({ level }) => level).join("") };
}

/** Tablodaki son gün (YYYY-AA-GG); yazıda "bu tarihe kadar" diye geçer */
export const lastDay = ({ start, levels }: Contributions) => new Date(Date.parse(start) + (levels.length - 1) * DAY).toISOString().slice(0, 10);

/** `request` yalnızca testte değişir. */
export const fetchContributions = (request: typeof fetch = fetch) => sureli(readContributions(request), SURE);

async function readContributions(request: typeof fetch) {
  try {
    const res = await request(URL, { headers: { "User-Agent": "portfolyo-sitesi" }, signal: AbortSignal.timeout(SURE) });
    if (!res.ok) return null;
    const data = parseContributions(await res.text());
    if (!data) console.error("GitHub katkı sayfasının biçimi değişmiş olabilir (lib/katki.ts)");
    return data;
  } catch {
    return null;
  }
}

/** Günde bir yenilenir; gidiş gününden sonra depodaki son kayıt durur (`npm run katki` yeniler), dönüşte bu koşul elle kaldırılır. GitHub'a ulaşılamazsa depodaki son kayıt kendi tarihiyle gösterilir, birkaç dakika sonra yeniden denenir. */
export async function getContributions(donem: Donem): Promise<Contributions> {
  "use cache";
  if (donem !== "once") {
    cacheLife("days");
    return yedek;
  }
  const live = await fetchContributions();
  if (live) {
    cacheLife("days");
    return live;
  }
  cacheLife("minutes");
  return yedek;
}

/** Çizim için: her yoğunluğun karelerini tek yolda toplar, ay adlarının yerini bulur. */
export function contributionGrid({ start, levels }: Contributions) {
  const squares = ["", "", "", "", ""];
  [...levels].forEach((level, i) => {
    squares[Number(level)] += `M${Math.floor(i / 7) * CELL} ${TOP + (i % 7) * CELL}h12v12h-12z`;
  });
  const weeks = Math.ceil(levels.length / 7);
  const months: { x: number; month: number }[] = [];
  let previous = -1;
  for (let week = 0; week < weeks; week++) {
    const date = new Date(Date.parse(start) + week * 7 * DAY);
    const month = date.getUTCMonth();
    // Adı sığmayan ilk ve son hafta atlanır
    if (month !== previous && (week > 0 || date.getUTCDate() < 8) && week < weeks - 2) months.push({ x: week * CELL, month });
    previous = month;
  }
  return { squares, months, width: weeks * CELL - 2, height: TOP + 7 * CELL - 2 };
}
