import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { allFaq, clientFaq } from "./data/faq";
import { profiles } from "./data/profile";
import { DONEMLER, DONUS, GIDIS, donemOf, metin } from "./donem";
import { llmsText } from "./llms";
import { markdownFor } from "./markdown";
import { ui } from "./ui";

const LOCALES = ["tr", "en"] as const;

describe("askerlik dönemi", () => {
  it("İstanbul saatine göre gece yarısında değişir", () => {
    expect(donemOf(new Date(`${GIDIS}T00:00:00+03:00`))).toBe("askerde");
    expect(donemOf(new Date(Date.parse(`${GIDIS}T00:00:00+03:00`) - 1000))).toBe("once");
    expect(donemOf(new Date(`${DONUS}T00:00:00+03:00`))).toBe("sonra");
    expect(donemOf(new Date(Date.parse(`${DONUS}T00:00:00+03:00`) - 1000))).toBe("askerde");
  });

  it("cümlelerdeki ay ve yıl tarihlerle aynı", () => {
    const [year, month] = GIDIS.split("-");
    for (const locale of LOCALES) {
      const name = ui[locale].months[Number(month) - 1];
      const { availability, formNote, resumeAvailability } = profiles[locale];
      for (const text of [metin(availability, "once"), metin(formNote, "once"), resumeAvailability]) expect(text).toContain(`${name} ${year}`);
      for (const text of [metin(availability, "askerde"), metin(formNote, "askerde"), resumeAvailability]) expect(text).toContain(DONUS.slice(0, 4));
    }
  });

  it.each(LOCALES)("%s: gittikten sonra gelecek zaman kalmaz, dönüş kesinmiş gibi yazmaz", (locale) => {
    const past = locale === "tr" ? /Şubat 2027|askere gidiyorum|olacağım/ : /February 2027|I start my military|I'll be doing/;
    const now = locale === "tr" ? /askerde/ : /military service now/;
    const all = (donem: (typeof DONEMLER)[number]) =>
      [llmsText(locale, false, donem), ...(locale === "tr" ? ["/hakkimda", "/hizmetler", "/hizmetler/otomasyon"] : ["/en/about", "/en/services", "/en/services/automation"]).map((path) => markdownFor(path, donem)!), metin(profiles[locale].formNote, donem)].join("\n");
    expect(all("once")).toMatch(past);
    expect(all("askerde")).not.toMatch(past);
    expect(all("askerde")).toMatch(now);
    expect(all("sonra")).not.toMatch(past);
    expect(all("sonra")).not.toMatch(now);
  });

  it("sorular her dönemde aynı, yalnızca yanıtlar değişir", () => {
    for (const locale of LOCALES)
      for (const donem of DONEMLER) {
        expect(clientFaq(locale, donem).map((q) => q.question)).toEqual(clientFaq(locale, "once").map((q) => q.question));
        for (const { answer } of allFaq(locale, donem)) expect(answer).toBeTruthy();
      }
  });
});

it("Vercel, testlerle aynı Node sürümünü kullanır", () => {
  const { engines } = JSON.parse(fs.readFileSync("package.json", "utf8"));
  expect(engines.node).toBe(`${fs.readFileSync(".nvmrc", "utf8").trim()}.x`);
});
