// Site → Notion: yayındaki yazıları "Yazılar" tablosunda "Yayında" olarak işaretler.
// Satır yoksa (yazı depoda yazıldıysa) metniyle birlikte oluşturur. Notion'daki metne dokunmaz.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { enPostSlug } from "../../lib/data/adresler.ts";
import { SITE, gerekli, notion, oku, sorgula, yaz } from "./ortak.mjs";

gerekli("NOTION_TOKEN", "NOTION_YAZILAR_ID");

const KLASOR = { tr: ["yazilar", "/yazilar/"], en: ["blog", "/en/blog/"] };
const satirlar = await sorgula(process.env.NOTION_YAZILAR_ID);
const bul = (slug, dil) => satirlar.find((s) => oku(s, "Slug") === slug && oku(s, "Dil") === dil);

let yeni = 0;
let guncel = 0;
for (const [dil, [klasor, onEk]] of Object.entries(KLASOR)) {
  const dizin = path.join("content", klasor);
  for (const dosya of fs.readdirSync(dizin).filter((d) => d.endsWith(".mdx") && !d.startsWith("_"))) {
    const { data, content } = matter(fs.readFileSync(path.join(dizin, dosya), "utf8"));
    if (data.draft === true) continue;
    const slug = dosya.replace(/\.mdx$/, "");
    // İngilizce yazıların adresi İngilizce adıdır (lib/data/adresler.ts); Slug sütunu dosya adı kalır.
    const adres = `${SITE}${onEk}${dil === "en" ? enPostSlug(slug) : slug}`;
    const ozellikler = {
      Başlık: yaz.baslik(data.title),
      Durum: yaz.secim("Yayında"),
      Slug: yaz.metin(slug),
      Dil: yaz.secim(dil),
      Özet: yaz.metin(data.summary),
      Etiketler: yaz.coklu(data.tags),
      Tarih: yaz.tarih(data.date),
      Proje: yaz.metin(data.project ?? ""),
      Bağlantı: yaz.url(adres),
    };
    const satir = bul(slug, dil);
    if (satir) {
      if (oku(satir, "Durum") !== "Yayında" || oku(satir, "Bağlantı") !== adres) {
        await notion("PATCH", `/pages/${satir.id}`, { properties: ozellikler });
        guncel++;
      }
    } else {
      await notion("POST", "/pages", {
        parent: { data_source_id: process.env.NOTION_YAZILAR_ID },
        properties: ozellikler,
        markdown: content.replace(/\r/g, "").replace(/^<[A-Z][^>]*\/>\s*$/gm, "").trim(),
      });
      yeni++;
    }
  }
}
console.log(`Notion: ${yeni} yeni, ${guncel} güncellenen yazı.`);
