import { describe, expect, it } from "vitest";
import { POST_SEARCH, SERVICE_SEARCH, TOOLS_SEARCH } from "./data/seo";
import { allFaq, homeFaq, servicesFaq } from "./data/faq";
import { servicesByLocale } from "./data/services";
import { llmsText } from "./llms";
import { getPosts } from "./posts";
import { faqItems, sentences, serviceFaq } from "./serviceFaq";

describe("arama başlıkları", () => {
  it("her yazı ve hizmet iki dilde var; başlık 65, açıklama 160 karakteri geçmez", () => {
    for (const { slug } of getPosts("tr")) expect(POST_SEARCH[slug], slug).toBeDefined();
    for (const { id } of servicesByLocale.tr) expect(SERVICE_SEARCH[id], id).toBeDefined();
    for (const [id, byLocale] of [...Object.entries(POST_SEARCH), ...Object.entries(SERVICE_SEARCH), ["araclar", TOOLS_SEARCH] as const])
      for (const locale of ["tr", "en"] as const) {
        const { title, description } = byLocale[locale];
        expect(title.length, `${id} ${locale}`).toBeLessThanOrEqual(65);
        if (description) expect(description.length, `${id} ${locale}`).toBeLessThanOrEqual(160);
      }
  });

  it("hizmet ve araç başlığı ve site adı birlikte de 65 karakteri geçmez", () => {
    for (const byLocale of [...Object.values(SERVICE_SEARCH), TOOLS_SEARCH])
      for (const { title } of Object.values(byLocale)) expect(`${title} | Eyüp Zeki Salihoğlu`.length, title).toBeLessThanOrEqual(65);
  });
});

it.each(["tr", "en"] as const)("%s: ana sayfada altı soru, kalanı Hizmetler'de; hiçbiri kaybolmaz", (locale) => {
  expect(homeFaq(locale, "once")).toHaveLength(6);
  expect(homeFaq(locale, "once").length + servicesFaq(locale, "once").length).toBe(allFaq(locale, "once").length);
});

describe("düz metin cümleleri", () => {
  it("liste maddeleri noktayla birleşir", () => {
    expect(sentences(["Bir", "İki.", "Üç?"])).toBe("Bir. İki. Üç?");
  });

  it.each(["tr", "en"] as const)("%s: hizmet soru-cevaplarında maddeler birbirine karışmaz", (locale) => {
    for (const service of servicesByLocale[locale])
      for (const { answer } of faqItems(serviceFaq(locale, service))) expect(answer, service.id).not.toMatch(/\p{Ll} \p{Lu}/u);
  });

  it("kısaltmalar küçük harfe çevrilmez, llms.txt sayfaları tanıtır", () => {
    expect(allFaq("tr", "once").find(({ question }) => question.startsWith("Hangi konularda"))?.answer).toContain("yapay zekâ ve RAG");
    const text = llmsText("tr", false, "once");
    for (const path of ["/hizmetler.md", "/hakkimda.md", "/ozgecmis.md", "/araclar.md"]) expect(text).toContain(path);
    expect(llmsText("en", false, "once")).toContain("/en/tools.md");
  });
});
