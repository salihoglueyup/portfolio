// Özgeçmiş sayfalarını PDF'e basar. Önce site açık olmalı: npm run build && npm run start, sonra npm run ozgecmis [adres]
import fs from "node:fs";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3000";
const PAGES = [
  { locale: "tr", path: "/ozgecmis", file: "Eyup-Zeki-Salihoglu-Ozgecmis.pdf" },
  { locale: "en", path: "/en/resume", file: "Eyup-Zeki-Salihoglu-Resume.pdf" },
];
const hashes = {};

fs.mkdirSync("public/ozgecmis", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
for (const { locale, path, file } of PAGES) {
  const response = await page.goto(base + path, { waitUntil: "networkidle" });
  if (!response?.ok()) throw new Error(`${path}: ${response?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  hashes[locale] = await page.locator("[data-ozet]").getAttribute("data-ozet");
  // Site içi bağlantılar PDF'te yerel adrese değil yayındaki siteye gitsin
  await page.evaluate(() => {
    const site = new URL(document.querySelector('link[rel="canonical"]').href).origin;
    for (const a of document.querySelectorAll("main a[href]")) if (a.origin === location.origin) a.href = site + a.pathname + a.hash;
  });
  const pdf = await page.pdf({ path: `public/ozgecmis/${file}`, format: "A4", preferCSSPageSize: true, printBackground: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g)?.length;
  if (pages !== 1) throw new Error(`${file}: ${pages} sayfa, tek sayfa olmalı`);
  console.log(file, Math.round(pdf.length / 1024), "KB");
}
await browser.close();
// Basılan sayfanın özeti kaydedilir; bilgi değişip PDF yenilenmezse lib/ozgecmisPdf.test.ts uyarır
fs.writeFileSync("lib/generated/ozgecmis.json", JSON.stringify(hashes, null, 2) + "\n");
