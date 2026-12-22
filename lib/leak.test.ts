import { describe, expect, it } from "vitest";
import { overlapSample, simulateLeak } from "./leak";

const base = { records: 5000, window: 10, testRatio: 0.2 };

describe("sızıntı demosu", () => {
  it("pencerele → rastgele böl: neredeyse tüm test pencereleri eğitimde görülmüş kayıt içerir", () => {
    const r = simulateLeak({ ...base, method: "windowsFirst" });
    expect(r.leakedWindows).toBeGreaterThan(0.99);
    expect(r.sharedRecords).toBeGreaterThan(0.95);
    // Yazıdaki "yaklaşık yüzde 96" (1 - 0,2²) ile tutarlı
    expect(r.trainNeighbour).toBeGreaterThan(0.94);
    expect(r.trainNeighbour).toBeLessThan(0.98);
  });

  it("önce böl → pencerele: hiç ortak kayıt yok", () => {
    const r = simulateLeak({ ...base, method: "splitFirst" });
    expect(r.leakedWindows).toBe(0);
    expect(r.isTest.filter(Boolean).length).toBe(991);
  });

  it("aynı ayarlar aynı sonucu verir", () => {
    const a = simulateLeak({ ...base, method: "windowsFirst" });
    const b = simulateLeak({ ...base, method: "windowsFirst" });
    expect(a.isTest).toEqual(b.isTest);
  });

  it("örnek kesit: rastgele bölünce test penceresinin bütün kayıtları eğitimde de var", () => {
    const input = { ...base, method: "windowsFirst" } as const;
    const s = overlapSample(input, simulateLeak(input));
    expect(s.windows.map((w) => w.start)).toEqual([0, 1, 2, 3]);
    expect(s.windows.slice(0, 3).map((w) => w.test)).toEqual([false, true, false]);
    expect(s.records).toHaveLength(13);
    expect(s.shared).toBe(10);
  });

  it("örnek kesit: önce bölünce iki küme sınırda ayrılır", () => {
    const input = { ...base, method: "splitFirst" } as const;
    const s = overlapSample(input, simulateLeak(input));
    expect(s.windows).toEqual([
      { start: 0, test: false },
      { start: 1, test: false },
      { start: 11, test: true },
      { start: 12, test: true },
    ]);
    expect(s.records).toEqual([...Array(11).fill("train"), ...Array(11).fill("test")]);
    expect(s.shared).toBe(0);
  });

  it("örnek kesit: kaydırıcıların bütün uçlarında kayıtlar pencerelerle tutarlı", () => {
    for (const method of ["windowsFirst", "splitFirst"] as const)
      for (const records of [200, 300, 5000])
        for (const window of [2, 10, 30])
          for (const testRatio of [0.1, 0.25, 0.4]) {
            const input = { records, window, testRatio, method };
            const result = simulateLeak(input);
            const s = overlapSample(input, result);
            expect(Math.max(...s.windows.map((w) => w.start + window))).toBe(s.records.length);
            expect(s.shared === null).toBe(!result.isTest.includes(true));
            for (const w of s.windows)
              expect(s.records.slice(w.start, w.start + window)).not.toContain(w.test ? "train" : "test");
            if (method === "splitFirst") expect(s.records).not.toContain("both");
          }
  });
});
