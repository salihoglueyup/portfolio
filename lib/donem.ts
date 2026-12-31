/**
 * Askerlik dönemi: sitedeki müsaitlik cümleleri bu tarihlere göre kendiliğinden değişir, yayın gerekmez.
 * Gün değişirse yalnızca buradaki satır değişir. Ay değişirse metinlerdeki "Şubat 2027" de değişmeli (lib/donem.test.ts hatırlatır), PDF yeniden basılmalı.
 */
export const GIDIS = "2027-02-01";
export const DONUS = "2028-01-01";

/** "sonra" cümleleri bilerek temkinli: dönüş tarihi kayarsa site "müsaitim" demesin. Dönünce elle yenilenir. */
export type Donem = "once" | "askerde" | "sonra";
export const DONEMLER: Donem[] = ["once", "askerde", "sonra"];

/** Her dönemde aynı ya da döneme göre değişen metin */
export type Donemli = string | Record<Donem, string>;

/** O günün başı, İstanbul saatiyle */
const bas = (day: string) => Date.parse(`${day}T00:00:00+03:00`);

export function donemOf(now: Date): Donem {
  return now.getTime() < bas(GIDIS) ? "once" : now.getTime() < bas(DONUS) ? "askerde" : "sonra";
}

export const metin = (text: Donemli, donem: Donem) => (typeof text === "string" ? text : text[donem]);
