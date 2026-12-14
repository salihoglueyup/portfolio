import { describe, expect, it } from "vitest";
import { memoryGb, tierFor } from "./bellek";
import { WORK_WEEKS, automationSavings } from "./otomasyon";

describe("bellek hesabı", () => {
  it("donanım yazısındaki tabloyla tutarlı", () => {
    expect(memoryGb(8, 4)).toBeCloseTo(4.6, 1); // tabloda ~5 GB
    expect(memoryGb(14, 4)).toBeCloseTo(8.05, 1); // ~8 GB
    expect(memoryGb(70, 16)).toBeCloseTo(161, 0); // 140 GB + pay
  });

  it("donanım sınıfını doğru seçer", () => {
    expect(tierFor(memoryGb(8, 4))).toBe("gpu8");
    expect(tierFor(memoryGb(14, 4))).toBe("gpu12");
    expect(tierFor(memoryGb(32, 4))).toBe("gpu24");
    expect(tierFor(memoryGb(70, 4))).toBe("gpu48");
    expect(tierFor(memoryGb(70, 8))).toBe("server");
  });
});

describe("otomasyon kazancı", () => {
  it("haftalık ve yıllık saati hesaplar", () => {
    const r = automationSavings({ perWeek: 5, minutes: 30, people: 2 });
    expect(r.weeklyHours).toBe(5);
    expect(r.yearlyHours).toBe(5 * WORK_WEEKS);
    expect(r.yearlyDays).toBeCloseTo((5 * WORK_WEEKS) / 8);
    expect(r.yearlyCost).toBeUndefined();
  });

  it("saatlik maliyet verilirse yıllık karşılığı ekler", () => {
    expect(automationSavings({ perWeek: 1, minutes: 60, people: 1, hourlyCost: 500 }).yearlyCost).toBe(WORK_WEEKS * 500);
  });
});
