// Haftalık site raporu → Notion "Site raporları" tablosu.
// Okuma ve asistan sayıları Upstash Redis'ten (tanımlıysa), sağlık durumu canlı siteden.
import { SITE, gerekli, notion, yaz } from "./ortak.mjs";

gerekli("NOTION_TOKEN", "NOTION_RAPOR_ID");

async function redis(...komutlar) {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) return null;
  const res = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
    body: JSON.stringify(komutlar),
  });
  return res.ok ? (await res.json()).map((r) => r.result) : null;
}

// Sağlık: site haritasındaki sayfalar
const harita = await fetch(`${SITE}/sitemap.xml`).then((r) => (r.ok ? r.text() : ""));
const adresler = [...harita.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sorunlu = [];
for (const adres of adresler) {
  const kod = await fetch(adres, { method: "HEAD" }).then((r) => r.status).catch(() => 0);
  if (kod !== 200) sorunlu.push(`${kod} ${adres}`);
}
if (!adresler.length) sorunlu.push("Site haritası okunamadı");

// Okuma sayıları (yazı başına, toplam) ve bu ayın asistan kullanımı
const yazilar = adresler.filter((a) => /\/yazilar\/[^/]+$/.test(a)).map((a) => a.split("/").pop());
const ay = new Date().toISOString().slice(0, 7);
const sayilar = (await redis(...yazilar.map((s) => ["GET", `okuma:${s}`]), ["GET", `sor:sayi:${ay}`], ["GET", `sor:harcama:${ay}`])) ?? [];
const okumalar = yazilar.map((s, i) => [s, Number(sayilar[i] ?? 0)]);
const toplamOkuma = okumalar.reduce((t, [, n]) => t + n, 0);
const soru = Number(sayilar[yazilar.length] ?? 0);
const harcama = Number(sayilar[yazilar.length + 1] ?? 0) / 1_000_000;

const bugun = new Date().toISOString().slice(0, 10);
const redisVar = sayilar.length > 0;
const markdown = [
  `## Sağlık`,
  sorunlu.length ? sorunlu.map((s) => `- ${s}`).join("\n") : `Site haritasındaki ${adresler.length} sayfanın hepsi açılıyor.`,
  "",
  `## Okumalar (toplam, yazı başına)`,
  redisVar ? okumalar.map(([s, n]) => `- ${s}: ${n}`).join("\n") || "Yazı yok." : "Sayaç kapalı (Upstash tanımlı değil).",
  "",
  `## "Bana sor" (${ay})`,
  redisVar ? `- Soru: ${soru}\n- Yaklaşık harcama: $${harcama.toFixed(2)}` : "Asistan kapalı veya Upstash tanımlı değil.",
].join("\n");

await notion("POST", "/pages", {
  parent: { data_source_id: process.env.NOTION_RAPOR_ID },
  properties: {
    Başlık: yaz.baslik(`Site raporu ${bugun}`),
    Tarih: yaz.tarih(bugun),
    Durum: yaz.secim(sorunlu.length ? "Sorun var" : "Temiz"),
    Okuma: yaz.sayi(redisVar ? toplamOkuma : null),
    Soru: yaz.sayi(redisVar ? soru : null),
    "Harcama ($)": yaz.sayi(redisVar ? Number(harcama.toFixed(2)) : null),
  },
  markdown,
});
console.log(`Rapor yazıldı: ${sorunlu.length ? "sorun var" : "temiz"}, ${adresler.length} sayfa.`);
