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

## 24 Aralık 2026 (kâğıt fener tasarımı, `yeni-kimlik` dalı)

Aynı profil, her sayfada üç ölçüm, orta değerler:

| Sayfa | Performans | LCP | TBT | JS | Yazı tipi |
|---|---|---|---|---|---|
| Ana sayfa | 94 | 1,45 sn | 240 ms | 181 KB | 64 KB |
| İngilizce ana sayfa | 93 | 1,46 sn | 324 ms | 181 KB | 64 KB |
| Proje (CyberGuard AI) | 96 | 0,95 sn | 219 ms | 206 KB | 64 KB |
| Yazı (CyberGuard ölçüm hatası) | 92 | 0,94 sn | 363 ms | 193 KB | 64 KB |
| Araçlar | 93 | 0,92 sn | 315 ms | 196 KB | 64 KB |
| Hizmetler | 95 | 0,95 sn | 270 ms | 215 KB | 64 KB |

O gün bilgisayar yüklüydü, TBT bu yüzden yüksek. Aynı yazı sayfası canlıdaki eski tasarımla sırayla dörder kez ölçülünce orta TBT eskide 280, yenide 284 ms çıktı.
Girişteki film (geniş 411 KB, dar 238 KB) sayfa yüklendikten sonra iner. Ana sayfa telefonda 11.033 pikselden 9.272'ye, bilgisayarda 7.872'den 5.754'e kısaldı.

İç sayfalar aynı gün yenilendi, son sürümde her sayfada tek ölçüm (bilgisayar boştayken):

| Sayfa | Performans | LCP | TBT | JS | Yazı tipi |
|---|---|---|---|---|---|
| Projeler | 100 | 1,36 sn | 56 ms | 203 KB | 62 KB |
| Proje (CyberGuard AI) | 100 | 1,44 sn | 53 ms | 203 KB | 62 KB |
| Hizmetler | 100 | 0,95 sn | 78 ms | 220 KB | 62 KB |
| Yazı (CyberGuard ölçüm hatası) | 100 | 0,96 sn | 78 ms | 204 KB | 62 KB |
| Hakkımda | 100 | 0,95 sn | 91 ms | 189 KB | 62 KB |

Site artık herkese koyu açılıyor, yani ana sayfadaki film açık temalı bilgisayarlara da iniyor (dar ekranda 233 KB, sayfa yüklendikten sonra). Ana sayfada sekiz ölçüm: performans yedisinde 97–100, birinde 89 (TBT 450 ms, tekrarlanmadı); LCP 1,44–2,18 sn.

Yayından sonra CI'da İngilizce ana sayfanın LCP'si 3,2 sn çıktı: akşam görseli CSS'ten çağrıldığı için geç fark ediliyordu. `BogazFilmi` artık onu `preload` ile önceden istiyor; iki ana sayfada altı ölçümün hepsinde LCP 1,28–1,29 sn. TBT yerelde 47–544 ms arasında oynadı.

## 26 Aralık 2026 (teknik çizim tasarımı, `teknik-kimlik` dalı)

Aynı profil, bilgisayar boştayken her sayfada üç ölçüm, orta değerler:

| Sayfa | Performans | LCP | TBT | JS | Yazı tipi |
|---|---|---|---|---|---|
| Ana sayfa | 98 | 1,10 sn | 158 ms | 176 KB | 87 KB |
| İngilizce ana sayfa | 99 | 1,10 sn | 136 ms | 176 KB | 87 KB |
| Proje (CyberGuard AI) | 100 | 0,91 sn | 84 ms | 193 KB | 87 KB |
| Yazı (CyberGuard ölçüm hatası) | 93 | 0,95 sn | 310 ms | 188 KB | 87 KB |
| Araçlar | 97 | 0,95 sn | 194 ms | 191 KB | 87 KB |
| Hizmetler | 100 | 0,91 sn | 64 ms | 189 KB | 87 KB |

JetBrains Mono ile yazı tipi 126 KB tutup sınırı aştı; bilgi yazıları tek kalınlıkta Geist Mono'ya geçti.

## 27 Aralık 2026 (sayfa düzeni ve içerik, `guclendirme` dalı)

Aynı profil, her sayfada üç ölçüm, orta değerler:

| Sayfa | Performans | LCP | TBT | JS | Yazı tipi |
|---|---|---|---|---|---|
| Ana sayfa | 99 | 1,08 sn | 133 ms | 177 KB | 87 KB |
| İngilizce ana sayfa | 98 | 1,10 sn | 153 ms | 177 KB | 87 KB |
| Proje (CyberGuard AI) | 99 | 0,95 sn | 108 ms | 194 KB | 87 KB |
| Yazı (CyberGuard ölçüm hatası) | 93 | 0,95 sn | 301 ms | 189 KB | 87 KB |
| Araçlar | 97 | 0,95 sn | 182 ms | 192 KB | 87 KB |
| Hizmetler | 98 | 0,95 sn | 170 ms | 190 KB | 87 KB |

Aynı gün yapılan ilk turda ana sayfa 93 çıktı (TBT 305 ms). Eski ve yeni sürüm sırayla ölçülünce eskisi 89–95 (beş ölçüm), yenisi 90–94 (dört ölçüm; biri sonuç vermedi) aldı: aralıklar örtüşüyor, fark ölçüm oynaması kadar. TBT bilgisayarın yüküne çok bağlı, tek tura bakıp karar verilmemeli.

## 28 Aralık 2026 (demo kodunun ayrılması)

`mdx-components.tsx` bütün demoları içe aktardığı için kodları demosuz yazı ve proje sayfalarına da iniyordu. `components/lab/gec.tsx` onları `next/dynamic` ile ayırıyor. Aynı kaynak iki kez derlenip tarayıcının indirdiği JavaScript sayıldı:

| Sayfa | Önce | Sonra |
|---|---|---|
| Proje | 193,5 KB | 183,5 KB |
| Demosuz yazı | 189,8 KB | 180,1 KB |
| Otomasyon yazısı (iki demo) | 189,8 KB | 187,3 KB |
| Araçlar (bütün hesaplar) | 196,3 KB | 198,4 KB |
