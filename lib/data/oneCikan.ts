import type { Locale } from "@/lib/i18n";

/** Ana sayfadaki yazı listesinin başında, özetiyle duran yazı (dosya adı). Yazının kendi dosyasında durmaz: Notion aktarımı o dosyaları baştan yazar. */
export const FEATURED_POST = "cyberguard-olcum-hatasi";

/**
 * Özgeçmişteki "Seçili projeler", sırayla. `lines` projenin "Benim rolüm" maddelerinden basılacakların sırasıdır;
 * boşsa `text`, o da yoksa projenin özeti yazılır (UniverCity'nin örnek veriyle çalıştığı özette geçiyor).
 */
export const RESUME_PROJECTS: { slug: string; lines: number[]; text?: Record<Locale, string> }[] = [
  { slug: "axiar-one", lines: [0, 1] },
  { slug: "universite-bilgi-sistemi", lines: [0, 1] },
  { slug: "univercity", lines: [] },
  {
    slug: "portfolyo",
    lines: [],
    // Sitedeki özet ziyaretçiye "sen" diye seslenir; özgeçmişin dili resmî
    text: { tr: "İki dilli, testli ve kendini izleyen bir Next.js sitesi. Kodu açık.", en: "A bilingual, tested and self-monitoring Next.js site. The code is open." },
  },
];
