import { describe, expect, it } from "vitest";
import yedek from "./data/katki.json";
import { contributionGrid, fetchContributions, lastDay, parseContributions } from "./katki";
import { dayAt } from "./katki-gun";

const DAY = 86_400_000;
const START = Date.parse("2025-12-21");
const cell = (i: number, level = i % 5) => `<td tabindex="0" data-date="${new Date(START + i * DAY).toISOString().slice(0, 10)}" id="x" data-level="${level}" class="d"></td>`;
const page = (cells: string[], total = "1,343") => `<h2>\n ${total}\n      contributions\n        in the last year</h2><table>${cells.join("")}</table>`;
const year = Array.from({ length: 371 }, (_, i) => cell(i));

describe("GitHub katkı tablosu", () => {
  it("günleri tarihe göre sıralar, toplamı ve son günü okur", () => {
    const result = parseContributions(page([...year].reverse()))!;
    expect(result).toMatchObject({ start: "2025-12-21", total: 1343 });
    expect(result.levels.slice(0, 6)).toBe("012340");
    expect(lastDay(result)).toBe("2026-12-26");
  });

  it("biçim değişmişse ya da gün eksikse null döner", () => {
    expect(parseContributions("<html></html>")).toBeNull();
    expect(parseContributions(page(year.slice(0, 40)))).toBeNull();
    expect(parseContributions(page(year.filter((_, i) => i !== 100)))).toBeNull();
    expect(parseContributions(page(year.slice(1)))).toBeNull();
  });

  it("GitHub'a ulaşılamazsa null döner", async () => {
    expect(await fetchContributions(async () => new Response("", { status: 429 }))).toBeNull();
    expect(await fetchContributions(async () => { throw new Error("ağ yok"); })).toBeNull();
  });

  it("depodaki yedek kayıt geçerli bir tablodur", () => {
    const { squares, months, width } = contributionGrid(yedek);
    expect(squares.join("").match(/M/g)).toHaveLength(yedek.levels.length);
    expect(months.length).toBeGreaterThanOrEqual(11);
    expect(width).toBe(740);
  });
});

describe("katkı tablosunda noktanın günü", () => {
  const levels = yedek.levels;
  it("kareyi, tarihi ve yoğunluğu bulur", () => {
    const day = dayAt("2025-12-21", "0123401234", 14 + 3, 20 + 2 * 14 + 5)!;
    expect(day).toMatchObject({ x: 14, y: 48, level: 4 });
    expect(day.date.toISOString().slice(0, 10)).toBe("2025-12-30");
  });
  it("ay adlarının üstünde, tablonun dışında ve henüz gelmemiş günde null döner", () => {
    expect(dayAt(yedek.start, levels, 5, 10)).toBeNull();
    expect(dayAt(yedek.start, levels, -1, 30)).toBeNull();
    expect(dayAt(yedek.start, levels, 5, 20 + 7 * 14)).toBeNull();
    expect(dayAt("2025-12-21", "0123401", 15, 25)).toBeNull();
  });
});
