import type { Locale } from "../i18n";

/** Araçlar sayfasındaki hesaplayıcıların düz metin tanımı (llms.txt de kullanır) */
export const TOOL_LINES: Record<Locale, string[]> = {
  tr: [
    "- Otomasyon hesaplayıcı: haftalık tekrar × dakika × kişi → haftalık ve yıllık saat (yılda 46 çalışma haftası, haftada 5 iş günü); isteğe bağlı saatlik maliyetle yıllık karşılık.",
    "- İlk iş sıralaması: en çok beş iş; kuralı net, bilgisi dijital ve hatası kolay düzelenler öne geçer, aralarında haftalık süre sıralar.",
    "- Bellek hesaplayıcı: model boyutu (milyar parametre) × ağırlık başına bayt (16 bit: 2, 8 bit: 1, 4 bit: 0,5) + %15 pay; sonuca göre uygun donanım sınıfı.",
  ],
  en: [
    "- Automation calculator: times per week × minutes × people → weekly and yearly hours (46 working weeks a year, 5 working days a week); optional hourly cost for a yearly equivalent.",
    "- First task list: up to five tasks; the ones with a clear rule, digital data and mistakes that are easy to fix come first, ordered by weekly time.",
    "- Memory calculator: model size (billion parameters) × bytes per weight (16-bit: 2, 8-bit: 1, 4-bit: 0.5) + 15% headroom; the hardware class that fits.",
  ],
};
