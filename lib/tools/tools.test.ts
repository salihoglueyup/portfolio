import { describe, expect, it } from "vitest";
import { memoryGb, PRECISIONS, SIZES, TIER_GB, tierFor, type Precision } from "./bellek";
import { WORK_WEEKS, automationSavings, savingsNote } from "./otomasyon";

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

describe("bellek çubuğu", () => {
  it("dolan kısmın geçmediği ilk işaret, önerilen kartla hep aynı", () => {
    for (const size of SIZES)
      for (const bits of Object.keys(PRECISIONS).map(Number) as Precision[]) {
        const gb = memoryGb(size, bits);
        const mark = Object.entries(TIER_GB).find(([, capacity]) => gb <= capacity)?.[0] ?? "server";
        expect(mark, `${size} milyar, ${bits} bit`).toBe(tierFor(gb));
      }
  });
});

describe("otomasyon kazancı", () => {
  it("haftalık ve yıllık saati hesaplar", () => {
    const r = automationSavings({ perWeek: 5, minutes: 30, people: 2 });
    expect(r.weeklyHours).toBe(5);
    expect(r.yearlyHours).toBe(5 * WORK_WEEKS);
    expect(r.yearlyDays).toBeCloseTo((5 * WORK_WEEKS) / 8);
    expect(r.yearlyWeeks).toBeCloseTo(WORK_WEEKS / 8); // haftada 5 saat, 40 saatlik haftanın sekizde biri
    expect(r.yearlyCost).toBeUndefined();
  });

  it("haftada 40 saat, bir kişinin bütün yılıdır", () => {
    expect(automationSavings({ perWeek: 40, minutes: 60, people: 1 }).yearlyWeeks).toBe(WORK_WEEKS);
  });

  it("saatlik maliyet verilirse yıllık karşılığı ekler", () => {
    expect(automationSavings({ perWeek: 1, minutes: 60, people: 1, hourlyCost: 500 }).yearlyCost).toBe(WORK_WEEKS * 500);
  });
});

describe("mesaja eklenen hesap", () => {
  const input = { perWeek: 5, minutes: 20, people: 1, hourlyCost: 100 };

  it("maliyeti yalnızca istenirse yazar", () => {
    expect(savingsNote("tr", input, false)).toBe("Haftada 5 kez yaptığımız bir iş var. Her seferinde 20 dakika alıyor. Yılda yaklaşık 77 saatimiz (9,6 iş günü) buna gidiyor.");
    expect(savingsNote("tr", input, true)).toContain("yaklaşık 7.667 TL ediyor");
    expect(savingsNote("tr", { ...input, hourlyCost: undefined }, true)).not.toContain("maliyet");
  });

  it("İngilizcede tekil ve çoğulu ayırır", () => {
    expect(savingsNote("en", { perWeek: 1, minutes: 1, people: 3 }, false)).toContain("we do 1 time a week. It takes 3 people 1 minute each every time.");
  });
});
