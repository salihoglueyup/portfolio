import { describe, expect, it } from "vitest";
import { simulateLeak } from "./leak";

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
});
