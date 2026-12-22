// Kırık bağlantı kuralları: uçtan uca test (e2e/baglantilar.e2e.ts) ve haftalık canlı tarama
// (scripts/izleme/dis-baglantilar.mjs) aynı kuralları kullanır.

/** Otomatik istekleri engelleyen siteler: sonuçları anlamsız olduğu için taranmaz */
export const ATLANACAK = ["linkedin.com"];

/** Dış bağlantılarda yalnızca "yok" yanıtları kırık sayılır; 403/429 gibi engeller sayılmaz. */
export const kirikMi = (durum) => durum === 404 || durum === 410;

export const atlanirMi = (adres) => ATLANACAK.some((alan) => adres.includes(alan));
