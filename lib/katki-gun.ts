// Katkı tablosunun ölçüleri ve noktadan güne çeviri. Tarayıcıda da kullanıldığı için veriyi okuyan lib/katki.ts'ten ayrı durur.
export const CELL = 14;
export const TOP = 20;
const DAY = 86_400_000;

/** Tablodaki noktanın günü: karenin yeri, tarihi ve yoğunluğu. Tablonun dışındaysa null. Kareler arasındaki boşluk soldaki ve üstteki güne sayılır. */
export function dayAt(start: string, levels: string, px: number, py: number) {
  const week = Math.floor(px / CELL);
  const weekday = Math.floor((py - TOP) / CELL);
  const i = week * 7 + weekday;
  if (week < 0 || weekday < 0 || weekday > 6 || i >= levels.length) return null;
  return { x: week * CELL, y: TOP + weekday * CELL, date: new Date(Date.parse(start) + i * DAY), level: Number(levels[i]) };
}
