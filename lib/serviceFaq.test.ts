import { describe, expect, it } from "vitest";
import { servicesByLocale } from "./data/services";
import { faqItems, serviceFaq } from "./serviceFaq";

describe("hizmet SSS", () => {
  it("soruları hizmet adıyla kurar, cevapları sayfadaki maddelerden üretir", () => {
    const service = servicesByLocale.tr.find((s) => s.id === "automation")!;
    const faq = serviceFaq("tr", service);
    expect(faq.signs.question).toBe("Otomasyon ne zaman işinize yarar?");
    const items = faqItems(faq);
    expect(items).toHaveLength(4);
    expect(items[0].answer).toBe(service.signs.join(" "));
    expect(items.every((i) => i.question.endsWith("?") && i.answer.length > 20)).toBe(true);
  });
});
