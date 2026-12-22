import type { Locale } from "../i18n";

/** Araçlar sayfasındaki hesaplayıcıların düz metin tanımı (llms.txt de kullanır) */
export const TOOL_LINES: Record<Locale, string[]> = {
  tr: [
    "- Bellek hesaplayıcı: model boyutu (milyar parametre) × ağırlık başına bayt (16 bit: 2, 8 bit: 1, 4 bit: 0,5) + %15 pay; sonuca göre uygun donanım sınıfı.",
    "- Otomasyon hesaplayıcı: haftalık tekrar × dakika × kişi → haftalık ve yıllık saat (yılda 46 çalışma haftası); isteğe bağlı saatlik maliyetle yıllık karşılık.",
  ],
  en: [
    "- Memory calculator: model size (billion parameters) × bytes per weight (16-bit: 2, 8-bit: 1, 4-bit: 0.5) + 15% headroom; the hardware class that fits.",
    "- Automation calculator: times per week × minutes × people → weekly and yearly hours (46 working weeks a year); optional hourly cost for a yearly equivalent.",
  ],
};
