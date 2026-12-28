import type { Locale } from "@/lib/i18n";

/** Çizimin bölümleri: genişlikleri (yüzde) ve adları. Adlar lib/data/flows.ts'teki adımlardan gelir; sınırlar çizimdeki parçaların arasına denk düşer. */
export const PARTS: Record<string, { widths: number[] } & Record<Locale, string[]>> = {
  "axiar-one": {
    widths: [37, 32, 31],
    tr: ["Beş modül", "Tek uygulama", "Veritabanı ve n8n"],
    en: ["Five modules", "One application", "Database and n8n"],
  },
  univercity: {
    widths: [30, 35, 35],
    tr: ["Kayıtlar", "Soru ve en yakın 5 parça", "Yanıt ve kaynakları"],
    en: ["Records", "The question and its 5 closest parts", "The answer and its sources"],
  },
  "cyberguard-ai": {
    widths: [44, 31, 25],
    tr: ["Trafik kayıtları", "Evrişim ve LSTM katmanları", "Normal mi, saldırı mı"],
    en: ["Traffic records", "Convolution and LSTM layers", "Normal or attack"],
  },
  carbontrace: {
    widths: [27, 21, 24, 28],
    tr: ["Emisyon verisi", "Fiyat", "Oran", "PDF rapor"],
    en: ["Emission data", "Price", "Rate", "PDF report"],
  },
  "universite-bilgi-sistemi": {
    widths: [45, 26, 29],
    tr: ["React arayüzü", "Express API", "MongoDB ve yardımcı servisler"],
    en: ["React interface", "Express API", "MongoDB and supporting services"],
  },
  "ecozyon-tech": {
    widths: [36, 28, 36],
    tr: ["Sayfalar ve form", "Ön üretim ve doğrulama", "HTML, kayıt ve e-posta"],
    en: ["Pages and form", "Prerendering and validation", "HTML, storage and email"],
  },
  portfolyo: {
    widths: [25, 25, 25, 25],
    tr: ["İçerik", "Kontroller", "Yayın", "Canlı izleme"],
    en: ["Content", "Checks", "Live", "Monitoring"],
  },
};
