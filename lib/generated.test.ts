import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { EN_STATIC_PATHS } from "./data/adresler";
import { allPages } from "./pages";

// proxy.ts bilinmeyen proje/yazı/hizmet adreslerine gerçek 404 vermek için bu listeyi kullanır.
// İçerik eklenince güncellemek için: npm run yollar
const FILE = path.join(process.cwd(), "lib/generated/yollar.json");
const DYNAMIC = /^\/(en\/)?(projeler|projects|yazilar|blog|hizmetler|services)\/[^/]+$/;

const expected = () =>
  allPages()
    .flatMap((p) => [p.tr, p.en])
    .filter((p) => DYNAMIC.test(p))
    .sort();

describe("üretilen adres listesi", () => {
  it("içerikle aynı", () => {
    if (process.env.YOLLARI_YAZ === "1") fs.writeFileSync(FILE, JSON.stringify(expected(), null, 2) + "\n");
    const current = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : null;
    expect(current, "lib/generated/yollar.json eski; npm run yollar çalıştırın").toEqual(expected());
  });
});

describe("İngilizce sabit sayfalar", () => {
  it("proxy.ts listesi eksik değil (yoksa sayfa 404 verir)", () => {
    const pages = allPages().map((p) => p.en).filter((p) => !DYNAMIC.test(p));
    for (const page of pages) expect(EN_STATIC_PATHS, page).toContain(page);
  });
});
