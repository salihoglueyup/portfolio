// Notion → Site: "Yayına hazır" yazıları MDX dosyası olarak yazar ve satırı "İncelemede" yapar.
// Değişiklikler iş akışında bir PR olarak açılır; yayına çıkması için PR'ın birleştirilmesi gerekir.
import fs from "node:fs";
import path from "node:path";
import { gerekli, notion, oku, sorgula, yaz } from "./ortak.mjs";
import { yaziDosyasi } from "./donustur.mjs";

gerekli("NOTION_TOKEN", "NOTION_YAZILAR_ID");

const KLASOR = { tr: "yazilar", en: "blog" };
const hazir = await sorgula(process.env.NOTION_YAZILAR_ID, {
  filter: { property: "Durum", select: { equals: "Yayına hazır" } },
});

const ozet = [];
for (const satir of hazir) {
  const dil = oku(satir, "Dil");
  const slug = oku(satir, "Slug");
  const etiket = `${oku(satir, "Başlık") || "(başlıksız)"} [${dil}/${slug}]`;
  if (!KLASOR[dil]) {
    await notion("PATCH", `/pages/${satir.id}`, { properties: { Not: yaz.metin("Dil tr veya en olmalı") } });
    ozet.push(`- ✗ ${etiket}: Dil tr veya en olmalı`);
    continue;
  }
  const { page_markdown } = await notion("GET", `/pages/${satir.id}/markdown?markdown_version=v2`);
  const sonuc = yaziDosyasi({
    baslik: oku(satir, "Başlık"),
    slug,
    ozet: oku(satir, "Özet"),
    tarih: oku(satir, "Tarih"),
    proje: oku(satir, "Proje"),
    etiketler: oku(satir, "Etiketler") || [],
    markdown: typeof page_markdown === "string" ? page_markdown : (page_markdown?.markdown ?? ""),
  });
  if (sonuc.hatalar) {
    await notion("PATCH", `/pages/${satir.id}`, { properties: { Not: yaz.metin(sonuc.hatalar.join("; ")) } });
    ozet.push(`- ✗ ${etiket}: ${sonuc.hatalar.join("; ")}`);
    continue;
  }
  fs.writeFileSync(path.join("content", KLASOR[dil], `${slug}.mdx`), sonuc.icerik);
  await notion("PATCH", `/pages/${satir.id}`, { properties: { Durum: yaz.secim("İncelemede"), Not: yaz.metin("") } });
  ozet.push(`- ✓ ${etiket}${sonuc.uyarilar.length ? ` (${sonuc.uyarilar.join(" ")})` : ""}`);
}

const metin = ozet.length ? ozet.join("\n") : "Yayına hazır yazı yok.";
console.log(metin);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `ozet<<SON\n${metin}\nSON\n`);
