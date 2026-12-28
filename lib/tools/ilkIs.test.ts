import { describe, expect, it } from "vitest";
import { BRIEF_LIMITS } from "../brief";
import { MAX_TASKS, NAME_LIMIT, rankTasks, reasonFor, tasksNote, weeklyTime, type Task } from "./ilkIs";

const task = (id: number, extra: Partial<Task> = {}): Task => ({ id, name: `İş ${id}`, perWeek: 5, minutes: 12, rule: true, digital: true, safe: true, ...extra });

describe("ilk iş sıralaması", () => {
  it("üç soruya da evet olanlar öne geçer, aralarında süre sıralar", () => {
    const ranked = rankTasks([task(1), task(2, { minutes: 60, safe: false }), task(3, { minutes: 24 })]);
    expect(ranked.map((t) => t.id)).toEqual([3, 1, 2]);
    expect(ranked[2].missing).toEqual(["safe"]);
  });

  it("çok kısa iş, her şeye evet dense de sona kalır", () => {
    const ranked = rankTasks([task(1, { perWeek: 1, minutes: 2 }), task(2, { rule: false, digital: false, safe: false })]);
    expect(ranked.map((t) => t.id)).toEqual([2, 1]);
    expect(reasonFor("tr", ranked[1])).toContain("Çok kısa");
  });

  it("adsız ya da süresiz satır sayılmaz", () => {
    expect(rankTasks([task(1, { name: "  " }), task(2, { minutes: 0 })])).toEqual([]);
  });

  it("neden satırı eksik ölçütleri sayar", () => {
    const [ranked] = rankTasks([task(1, { rule: false, digital: false })]);
    expect(reasonFor("tr", ranked)).toBe("Önce kuralını netleştir. Önce bilgiyi dijitale geçir.");
    expect(reasonFor("en", rankTasks([task(1)])[0])).toBe("A good place to start.");
  });

  it("süre bir saatten kısaysa dakika yazılır", () => {
    expect(weeklyTime("tr", 0.5)).toBe("haftada 30 dakika");
    expect(weeklyTime("tr", 1.75)).toBe("haftada 1,8 saat");
    expect(weeklyTime("en", 2)).toBe("2 hours a week");
    expect(weeklyTime("en", 1)).toBe("1 hour a week");
    expect(weeklyTime("en", 1 / 60)).toBe("1 minute a week");
    expect(weeklyTime("tr", 0.995)).toBe("haftada 1 saat");
  });

  it("en uzun liste bile mesaj sınırına sığar", () => {
    const longest = rankTasks(Array.from({ length: MAX_TASKS }, (_, i) => task(i, { name: "x".repeat(NAME_LIMIT) })));
    for (const locale of ["tr", "en"] as const) expect(tasksNote(locale, longest).length).toBeLessThan(BRIEF_LIMITS.max / 2);
  });
});
