// Yerel dil modeli için kaba bellek hesabı. Donanım yazısındaki tabloyla aynı formül:
// gereken bellek ≈ parametre sayısı × ağırlık başına bayt + %15 pay (çalışma alanı; uzun bağlam ayrıca bellek ister).

export const PRECISIONS = { 16: 2, 8: 1, 4: 0.5 } as const;
export type Precision = keyof typeof PRECISIONS;

/** Araçta seçilebilen model boyutları (milyar parametre) */
export const SIZES = [1, 3, 7, 8, 14, 32, 70];

const HEADROOM = 1.15;

/** Milyar parametre ve bit hassasiyetinden yaklaşık GB */
export function memoryGb(billions: number, bits: Precision) {
  return billions * PRECISIONS[bits] * HEADROOM;
}

export type Tier = "gpu8" | "gpu12" | "gpu16" | "gpu24" | "gpu48" | "server";

/** Ekran kartlarının etiketinde yazan bellek (GB); çubuktaki işaretler */
export const TIER_GB = { gpu8: 8, gpu12: 12, gpu16: 16, gpu24: 24, gpu48: 48 } as const;

/** Modelin tamamının sığacağı en küçük donanım sınıfı (kullanılabilir bellek biraz daha azdır). */
export function tierFor(gb: number): Tier {
  if (gb <= 7) return "gpu8";
  if (gb <= 11) return "gpu12";
  if (gb <= 15) return "gpu16";
  if (gb <= 22) return "gpu24";
  if (gb <= 44) return "gpu48";
  return "server";
}
