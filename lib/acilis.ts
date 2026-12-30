/** Bu ziyarette açılmış adresler. Kendiliğinden başlayan çizim adres başına bir kezdir; işaretler DOM'da durduğu için sayfa atılıp yeniden kurulunca kaybolurdu. */
const acilan = new Set<string>();

/** Bulunulan adres bu ziyarette ilk kez mi açılıyor? `Sayfa` (components/ui) kendi etkisinde `acildi` diyene kadar doğrudur. */
export const ilkKez = () => !acilan.has(location.pathname);

/** Ziyaretin ilk sayfası mı? O sayfa betikten önce görülmüştür. */
export const ilkSayfa = () => acilan.size === 0;

export const acildi = () => void acilan.add(location.pathname);

/**
 * Öğe, açılan sayfanın ilk ekranının altında mı? İlk açılışta ziyaretçi sayfayı betikten önce görür: ekrandaki çizgi
 * silinip yeniden çizilmesin. Bağlantıyla gelince yer sayfanın başına göre ölçülür, kaydırma henüz eski sayfanınki olabilir.
 */
export const altta = (e: Element) => e.getBoundingClientRect().top + (ilkSayfa() ? 0 : scrollY) >= innerHeight;
