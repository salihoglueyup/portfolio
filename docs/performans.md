# Performans ölçümü

Lighthouse 12, mobil profil (yavaş 4G ve 4 kat CPU yavaşlatma benzetimi), yerelde `next start` üzerinde.
Puanlar makineye göre oynar; özellikle toplam engelleme süresi (TBT) çalıştırmadan çalıştırmaya 70–800 ms arasında değişti. Karar verirken birkaç ölçümün ortası alınır.

## 12 Aralık 2026

| Sayfa | Performans | Erişilebilirlik | En iyi uygulamalar | SEO | FCP | LCP | CLS |
|---|---|---|---|---|---|---|---|
| Ana sayfa | 91–95 | 100 | 100 | 100 | 0,9 sn | 2,9–3,3 sn | 0 |
| Proje (CyberGuard AI) | 91–92 | 100 | 100 | 100 | 0,9 sn | 2,9–3,3 sn | 0 |
| Yazı (CyberGuard ölçüm hatası) | 92–95 | 100 | 100 | 100 | 0,8 sn | 3,0–3,3 sn | 0 |

Yapılanlar:
- Dil ve arama düğmelerinin ekran okuyucu adı görünen yazıyı da içeriyor.
- Açık temada kod renkleri yüksek kontrastlı temadan geliyor.

Denenip bırakılanlar:
- `experimental.inlineCss`: CSS'i sayfaya gömmek ilk boyamayı değiştirmedi (0,9 sn), bırakıldı.

Sıradaki adaylar: kullanılmayan JS (~29 KB) ve eski tarayıcı dönüşümleri (~13 KB).

## 23 Aralık 2026

Aynı profil, her sayfada üç ölçüm. Bu tarihten sonra bütçe CI'da zorunlu (`lighthouserc.json`): performans en az 90, LCP en çok 2,5 sn, TBT en çok 400 ms, JavaScript en çok 235 KB, yazı tipi en çok 95 KB, CLS en çok 0,1. Aşılırsa push kırmızı olur.

| Sayfa | Performans | LCP | TBT | JS | Yazı tipi |
|---|---|---|---|---|---|
| Ana sayfa | 98–99 | 0,94–0,95 sn | 96–153 ms | 205 KB | 87 KB |
| Proje (CyberGuard AI) | 100 | 0,91–0,95 sn | 28–57 ms | 204 KB | 87 KB |
| Yazı (CyberGuard ölçüm hatası) | 100 | 0,91–0,96 sn | 49–79 ms | 191 KB | 87 KB |
| İngilizce ana sayfa | 99–100 | 0,92–0,96 sn | 45–135 ms | 205 KB | 87 KB |
| Araçlar | 100 | 0,91–0,95 sn | 55–72 ms | 195 KB | 87 KB |
| Hizmetler | 100 | 0,91–0,95 sn | 56–89 ms | 214 KB | 87 KB |

Denenip bırakılan: kod yazı tipini (Geist Mono) önceden yüklememek. Girişteki proje kartlarının üst şeridi bu yazı tipiyle yazıldığı için ilk ekranda yine indiriliyor; kazanç olmuyor.
