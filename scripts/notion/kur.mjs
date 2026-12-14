// Notion'da üç tabloyu bir kerede kurar: Talepler, Yazılar, Site raporları.
// Kullanım: NOTION_TOKEN=... NOTION_UST_SAYFA=<sayfa kimliği> node scripts/notion/kur.mjs
// Üst sayfa, bağlantının (connection) erişimi olan bir Notion sayfası olmalı.
import { gerekli, notion } from "./ortak.mjs";

gerekli("NOTION_TOKEN", "NOTION_UST_SAYFA");

const secenek = (...adlar) => ({ select: { options: adlar.map((name) => ({ name })) } });

const tablolar = {
  NOTION_TALEPLER_ID: {
    baslik: "Talepler",
    ozellikler: {
      Başlık: { title: {} },
      Durum: secenek("Yeni", "Görüşülüyor", "Teklif verildi", "Kapandı"),
      Konu: { rich_text: {} },
      "E-posta": { email: {} },
      Ad: { rich_text: {} },
      Kurum: { rich_text: {} },
      Zaman: { rich_text: {} },
      Bütçe: { rich_text: {} },
      Dil: secenek("tr", "en"),
      Tarih: { date: {} },
    },
  },
  NOTION_YAZILAR_ID: {
    baslik: "Yazılar",
    ozellikler: {
      Başlık: { title: {} },
      Durum: secenek("Fikir", "Taslak", "Yayına hazır", "İncelemede", "Yayında"),
      Slug: { rich_text: {} },
      Dil: secenek("tr", "en"),
      Özet: { rich_text: {} },
      Etiketler: { multi_select: { options: ["AI", "Otomasyon", "Web", "Güvenlik"].map((name) => ({ name })) } },
      Tarih: { date: {} },
      Proje: { rich_text: {} },
      Bağlantı: { url: {} },
      Not: { rich_text: {} },
    },
  },
  NOTION_RAPOR_ID: {
    baslik: "Site raporları",
    ozellikler: {
      Başlık: { title: {} },
      Tarih: { date: {} },
      Durum: secenek("Temiz", "Sorun var"),
      Okuma: { number: {} },
      Soru: { number: {} },
      "Harcama ($)": { number: { format: "dollar" } },
    },
  },
};

for (const [degisken, { baslik, ozellikler }] of Object.entries(tablolar)) {
  const db = await notion("POST", "/databases", {
    parent: { type: "page_id", page_id: process.env.NOTION_UST_SAYFA },
    title: [{ text: { content: baslik } }],
    initial_data_source: { properties: ozellikler },
  });
  console.log(`${degisken}=${db.data_sources?.[0]?.id ?? db.id}   # ${baslik}: ${db.url}`);
}
console.log("\nBu kimlikleri Vercel ortam değişkenlerine ve GitHub Secrets'a ekleyin (docs/notion.md).");
