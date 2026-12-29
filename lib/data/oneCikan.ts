import type { Locale } from "@/lib/i18n";

/** Ana sayfadaki ve /yazilar sayfasındaki listenin başında duran yazı (dosya adı). Şekli components/ui/OrtakKayitlar.tsx; yazı değişirse o da değişir. Yazının kendi dosyasında durmaz: Notion aktarımı o dosyaları baştan yazar. */
export const FEATURED_POST = "cyberguard-olcum-hatasi";

/**
 * Özgeçmişteki "Seçili projeler", sırayla. `lines` projenin "Benim rolüm" maddelerinden basılacakların sırasıdır;
 * boşsa `text`, o da yoksa projenin özeti yazılır (UniverCity'nin örnek veriyle çalıştığı özette geçiyor).
 */
export const RESUME_PROJECTS: { slug: string; lines: number[]; title?: Record<Locale, string>; text?: Record<Locale, string> }[] = [
  { slug: "universite-bilgi-sistemi", lines: [0, 1] },
  { slug: "univercity", lines: [] },
  { slug: "axiar-one", lines: [0, 1] },
  {
    slug: "portfolyo",
    lines: [],
    // Sitedeki ad ve özet ziyaretçiye seslenir; özgeçmişte kendi başına anlaşılmalı ve dili resmî
    title: { tr: "Kişisel portfolyo sitesi", en: "Personal portfolio site" },
    text: { tr: "İki dilli, testli ve kendini izleyen bir Next.js sitesi. Kodu açık.", en: "A bilingual, tested and self-monitoring Next.js site. The code is public." },
  },
];
