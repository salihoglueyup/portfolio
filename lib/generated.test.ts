import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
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
