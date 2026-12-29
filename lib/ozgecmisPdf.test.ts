import fs from "node:fs";
import path from "node:path";
import { expect, it } from "vitest";
import printed from "./generated/ozgecmis.json";
import { RESUME_PDF } from "./data/resume";
import { LOCALES } from "./i18n";
import { resumeHash } from "./ozgecmisOzeti";

// İndirilen PDF, sayfadaki bilgilerle aynı kalsın.
it("özgeçmiş PDF'i sayfadaki bilgilerle basılmış", () => {
  const steps = "PDF eski; npm run build ve npm run start, sonra npm run ozgecmis çalıştırın";
  expect(printed, steps).toEqual(Object.fromEntries(LOCALES.map((locale) => [locale, resumeHash(locale)])));
});

it("özgeçmiş PDF'i var, bağlantıları yerel adrese gitmiyor", () => {
  for (const file of Object.values(RESUME_PDF))
    expect(fs.readFileSync(path.join(process.cwd(), "public", file), "latin1"), file).not.toMatch(/localhost|127\.0\.0\.1/);
});
