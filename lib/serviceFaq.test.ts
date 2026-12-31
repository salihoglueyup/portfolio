import { describe, expect, it } from "vitest";
import { servicesByLocale } from "./data/services";
import { faqItems, serviceFaq } from "./serviceFaq";

describe("hizmet SSS", () => {
  it("soruları hizmet adıyla kurar, cevapları sayfadaki maddelerden üretir", () => {
    const service = servicesByLocale.tr.find((s) => s.id === "automation")!;
    const faq = serviceFaq("tr", service);
    expect(faq.signs.question).toBe("Otomasyon ne zaman işine yarar?");
    const items = faqItems(faq);
    expect(items).toHaveLength(4);
    expect(items[0].answer).toBe(service.signs.join(" "));
    const en = servicesByLocale.en.map((s) => serviceFaq("en", s).signs.question);
    expect(en).toEqual(["AI and RAG", "automation", "web applications", "security"].map((name) => `When do you need help with ${name}?`));
    expect(items.every((i) => i.question.endsWith("?") && i.answer.length > 20)).toBe(true);
  });
});
