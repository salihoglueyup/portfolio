import { describe, expect, it } from "vitest";
import { DOCUMENTS, QUESTIONS, findSource, markWords, searchStems } from "./kaynakBul";

describe.each(["tr", "en"] as const)("kaynak bulma demosu (%s)", (locale) => {
  it("başlık ekliyken her soru doğru belgeyi bulur, cevabı olmayan soru boş döner", () => {
    for (const { text, source } of QUESTIONS[locale]) {
      const { best, tie } = findSource(text, locale, true);
      expect(best?.document, text).toBe(source);
      expect(tie, text).toBe(false);
    }
  });

  it("başlık olmayınca ilk soru yanlış belgeye gider, öbürleri değişmez", () => {
    const [first, ...rest] = QUESTIONS[locale];
    const wrong = findSource(first.text, locale, false);
    expect(wrong.tie).toBe(true);
    expect(wrong.best?.document).toBe(0);
    for (const { text, source } of rest) expect(findSource(text, locale, false).best?.document, text).toBe(source);
  });

  it("cevabı olmayan soruda hiçbir parça eşleşmez", () => {
    const { parts } = findSource(QUESTIONS[locale].at(-1)!.text, locale, true);
    expect(parts.every((p) => p.score === 0)).toBe(true);
  });
});

it("iki dilde aynı sayıda belge, parça ve soru var", () => {
  expect(DOCUMENTS.en.map((d) => d.parts.length)).toEqual(DOCUMENTS.tr.map((d) => d.parts.length));
  expect(QUESTIONS.en.map((q) => q.source)).toEqual(QUESTIONS.tr.map((q) => q.source));
});

it("yalnızca gerçekten ortak olan kelimeler işaretlenir", () => {
  const marked = (locale: "tr" | "en") =>
    QUESTIONS[locale].map(({ text }) => {
      const { stems, parts } = findSource(text, locale, false);
      return parts.flatMap((p) => markWords(p.text, stems, locale).filter((m) => m.match).map((m) => m.piece));
    });
  expect(marked("tr")).toEqual([
    ["Başvuru", "Onayı", "Başvuru", "Onayı"],
    ["Yıllık", "izin", "günüdür", "günü", "gününe", "gün"],
    ["Bilgisayar", "Sisteme", "bilgisayarından"],
    [],
  ]);
  expect(marked("en")).toEqual([
    ["Requests", "approves", "Requests", "approves"],
    ["Annual", "leave", "days", "days"],
    ["computer", "Systems", "accessed", "computer"],
    [],
  ]);
});

it("eşleşen kelimeler ekleriyle birlikte işaretlenir, metin aynen kalır", () => {
  const stems = searchStems("Yıllık izin kaç gün?", "tr");
  const marked = markWords("Yıllık izin 14 iş günüdür.", stems, "tr");
  expect(marked.map((m) => m.piece).join("")).toBe("Yıllık izin 14 iş günüdür.");
  expect(marked.filter((m) => m.match).map((m) => m.piece)).toEqual(["Yıllık", "izin", "günüdür"]);
});
