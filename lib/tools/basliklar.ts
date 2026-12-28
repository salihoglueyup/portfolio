import type { Locale } from "../i18n";

/** Hesaplayıcıların başlıkları: yazıda aracın kendi üstünde, araç ve hizmet sayfasında bölüm başlığı olarak durur */
export const TOOL_TITLES: Record<"bellek" | "otomasyon" | "ilkIs", Record<Locale, string>> = {
  bellek: { tr: "Hangi model bilgisayarımda çalışır?", en: "Which model runs on my computer?" },
  otomasyon: { tr: "Bu işi otomatikleştirmek ne kazandırır?", en: "What does automating this task save?" },
  ilkIs: { tr: "Önce hangi işi otomatikleştireyim?", en: "Which task should I automate first?" },
};
