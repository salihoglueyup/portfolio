// Canlı sitedeki dış bağlantıları tarar: site haritasındaki her sayfanın bağlantıları toplanır,
// 404/410 dönenler yazdırılır ve çıkış kodu 1 olur. Kullanım: node scripts/izleme/dis-baglantilar.mjs [site]
import { atlanirMi, kirikMi } from "./baglanti-kurallari.mjs";

const SITE = process.argv[2] ?? process.env.SITE ?? "https://salihoglueyup.vercel.app";
const site = new URL(SITE);
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));

const harita = await (await fetch(new URL("/sitemap.xml", site))).text();
const sayfalar = [...harita.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!sayfalar.length) {
  console.log("- site haritası okunamadı");
  process.exit(1);
}

const dis = new Map(); // adres → bulunduğu ilk sayfa
for (const sayfa of sayfalar) {
  const html = await (await fetch(sayfa)).text();
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"#]+)/g)) {
    const adres = new URL(href.replace(/&amp;/g, "&"), sayfa);
    if (!adres.protocol.startsWith("http") || adres.origin === site.origin || atlanirMi(adres.href)) continue;
    const anahtar = adres.origin + adres.pathname;
    if (!dis.has(anahtar)) dis.set(anahtar, new URL(sayfa).pathname);
  }
}

const kiriklar = [];
for (const [adres, sayfa] of dis) {
  // Bazı sunucular HEAD'i desteklemez; GET ile, gövde okunmadan
  const durum = await fetch(adres, { redirect: "follow", headers: { "User-Agent": "portfolyo-baglanti-kontrolu" }, signal: AbortSignal.timeout(15000) })
    .then((r) => r.status)
    .catch(() => 0);
  if (kirikMi(durum)) kiriklar.push(`- ${durum} ${adres} (${sayfa})`);
  await bekle(200);
}

console.log(`Taranan sayfa: ${sayfalar.length}, dış bağlantı: ${dis.size}`);
if (kiriklar.length) {
  console.log(kiriklar.join("\n"));
  process.exit(1);
}
