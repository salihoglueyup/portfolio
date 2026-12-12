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
