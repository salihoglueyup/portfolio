# İçerik rehberi

## Yeni proje

1. `content/projeler/_sablon.mdx` dosyasını kopyala: `content/projeler/proje-adi.mdx`. Dosya adı adres olur.
2. Üst bilgiyi doldur; bilmediğin satırı sil.
3. Gövdede en az `## Problem` ve `## Benim rolüm` başlıkları olsun (adlarını değiştirme).
4. Akışını ve sistem çizimini ekle ("Proje akışları" ve "Sistem çizimi" bölümleri). Yayındaki her projede ikisi de bulunur, `npm test` çizimi denetler.
5. `draft: false` yap, `npm run build` ile kontrol et.

Ana sayfada ilk üç proje (`order`) çizimiyle, kalanlar kısa satırla durur. İlk projenin `## Benim rolüm` maddeleri ve araçları da ana sayfada görünür. İlk üçe girecek projenin çizimi (`components/ui/drawings/`) olmalıdır, yoksa derleme durur.

Üst bilgideki `note` satırı ana sayfadaki çizimli kartta ve maddeleri özgeçmişe giren projede (`RESUME_PROJECTS`) uyarı olarak çıkar (ör. verinin örnek olduğu). Kısa satırlarda görünmez; aynı uyarıyı projenin "Sınırlar" bölümüne de yaz. Projenin simgesi `components/ui/Simge.tsx` içinde seçilir.

## Güncellenme tarihi

Proje veya yazı anlamlı biçimde değiştiğinde üst bilgiye `updated: "YYYY-AA-GG"` eklenir. Sayfada "Son güncelleme" olarak ve yapılandırılmış veride `dateModified` olarak görünür.

## İlgili içerik

Hizmet, proje ve yazı bağlantıları elle yazılmaz: projelerin etiketlerinden ve yazının `project` alanından üretilir (`lib/related.ts`). Hizmet sayfasında etiketi hizmetle aynı olan yazılar çıkar; bunlar ikiden azsa projesi üzerinden bağlananlar da eklenir.

## İki dil

Her proje iki dosyadır: `content/projeler/<ad>.mdx` ve `content/projects/<ad>.mdx`. Etiket, tür ve durum değerleri iki dosyada da Türkçe yazılır (ekranda çevrilir). İngilizce gövdede rol başlığı `## My role` olmalı. Karşılığı eksik proje testte hata verir. Akış adımları iki dilde `lib/data/flows.ts` dosyasındadır.

Yeni bir yazı ya da projenin İngilizce adresini `lib/data/adresler.ts` dosyasına ekle (ör. `"yeni-yazi": "new-post"`), sonra `npm run yollar` çalıştır. Eklemezsen İngilizce tarafta da Türkçe adıyla açılır. Yayındaki bir adı sonradan değiştirirsen eski adres yeni adrese kendiliğinden yönlenir.

## Yazılar

Her yazı iki dosyadır: `content/yazilar/<ad>.mdx` ve `content/blog/<ad>.mdx` (ad aynı olmalı). Üst bilgi:

```yaml
title: "Başlık"
summary: "En fazla 160 karakter"
tags: ["AI"]             # AI | Otomasyon | Web | Güvenlik
date: "2026-12-11"        # tırnak içinde
project: "cyberguard-ai"  # isteğe bağlı, ilgili proje
draft: true               # yayınlanmasın (depoda yine görünür)
```

Etkileşimli demo gömmek için bileşeni `mdx-components.tsx` içine ekleyip yazıda `<LeakDemo locale="tr" />` gibi kullanın. Tarayıcıda çalışan demo `components/lab/gec.tsx` üzerinden alınır; böylece kodunu yalnızca demolu sayfa indirir.

Liste, RSS, site haritası ve llms dosyaları kendiliğinden güncellenir. En az bir yayınlanmış yazı kalmalı, yoksa build durur.

Ana sayfada öne çıkan yazı (`lib/data/oneCikan.ts`) özetiyle başta durur, ardından en yeni iki yazı gelir. Yazılar sayfasında da en üsttedir; yanındaki şekil (`components/ui/OrtakKayitlar.tsx`) o yazıya özeldir, öne çıkan yazı değişirse şekli de değiştir.

## Görseller

| Tür | Yer | Ölçü |
|---|---|---|
| Kapak | `public/projeler/<ad>/kapak.webp` | 16:9, yaklaşık 1600×900 |
| Yazı içi | `public/projeler/<ad>/` | genişlik en az 1200 |

Görüntüde yazı varsa İngilizcesi `kapak-en.webp` adıyla kaydedilir ve `content/projects/<ad>.mdx` içinde `cover` olarak yazılır; ikisi birlikte yenilenir.

Kapak proje metninin üstünde görünür; yoksa sayfa sistem çizimiyle açılır. Ekran görüntüsünü örnek verilerle al.

## Diğer içerikler

- Ad, unvan, başlık, iletişim: `lib/data/profile.ts`
- Özgeçmişteki projeler: `lib/data/oneCikan.ts` içindeki `RESUME_PROJECTS`. `lines`, projenin "Benim rolüm" maddelerinin sırasıdır; maddelerin yerini değiştirirsen burayı da güncelle
- Ne aradığın: `lib/data/profile.ts` içindeki `availability`, `formNote` ve `hiring`; iki soru-cevap da `lib/data/faq.ts` içinde. Her birinin askerlikten önce, askerde ve sonrası için ayrı cümlesi var, hangisinin görüneceğini `lib/donem.ts` içindeki tarihler seçer. Özgeçmişte `resumeAvailability` yazar. Ayrıntı: `docs/gitmeden-once.md`
- Özgeçmişin resmî dilli tanıtımı: aynı dosyada `resumeSummary` (sitedeki samimi metin `about`)
- Hizmetler ve hizmet sayfaları: `lib/data/services.ts`. Her hizmetin `scenario` alanı örnek senaryodur; Hizmetler sayfasında ve kendi sayfasında "yapılmış iş değil" notuyla görünür. Müşteri adı, rakam ya da sonuç iddiası yazma; `flow` akışıyla aynı şeyi anlatsın. `note`, formda hazır gelen cümledir
- Çalışma adımları: `lib/data/process.ts` (buradaki "Elinize geçen" satırları müşteriye verilmiş sözdür)
- Deneyim, eğitim, sertifika: `lib/data/resume.ts`
- Sık sorulan sorular: `lib/data/faq.ts` (her yanıt tek başına anlaşılmalı; rakam veya süre sözü yazma; fiyat ve ödeme yöntemi Eyüp'ün 30 Aralık 2026'daki cevabıdır). `HOME` listesindekiler ana sayfada, kalanlar Hizmetler sayfasında durur

## Yayından önce kontrol

- [ ] Görsellerde gerçek müşteri adı, telefon, e-posta, IP veya sunucu adı yok
- [ ] Şirket işiyse yazılı izin var; iç ekran ve iç sistem adı yok
- [ ] Rakamlar gerçek ve gösterilebilir; tahminse "yaklaşık" yazıyor
- [ ] Her görselin alt metni var
- [ ] Depo herkese açık: CV (siteden üretilen telefonsuz `public/ozgecmis/` PDF'leri dışında), anahtar ve `.env` eklenmedi

## Taslaklar

`draft: true` olan yazılar canlı sitede görünmez. Okumak için `SHOW_DRAFTS=1 npm run build` ve `.claude/launch.json` içindeki `taslaklar` önizlemesi (port 3103); taslak sayfalarda "TASLAK" etiketi çıkar. Yayınlamak için iki dildeki dosyadan da `draft: true` satırını silin.

Tablolar ve üstü çizili metin için `remark-gfm` açık.

## Proje akışları

Akış çizimi resim değil, yazıdır. Adımlar iki dilde `lib/data/flows.ts` dosyasına yazılır, proje metnine `<Akis proje="<ad>" locale="tr" />` satırı eklenir (İngilizce dosyada `locale="en"`). `label` çizimin altında "Şek. 1" diye görünür: en çok 130 karakter, çizimde yazan adımları tekrarlamaz. Numarayı stil dosyası verir. Hizmet sayfalarındaki örnek akışların adı `lib/data/services.ts` içindeki `flow` alanındadır. Aynı veri `.md` sürümlerinde ve `llms-full.txt` dosyasında düz yazı olarak çıkar. Birbirini izlemeyen parçalar için şeride `unordered: true` verilir; o zaman aralarına çizgi konmaz.

Tek uygulamada toplanan parçalar için `hubs` kullanılır: parçalar solda, uygulama ortada, bağlandığı yerler sağda durur. Metne `<Merkez proje="<ad>" locale="tr" />` eklenir. Bir projede ya akış ya merkez şeması olur.

## Sistem çizimi

Çizim proje sayfasının başında, ilk üç projede ana sayfada, projeler listesinde (geniş ekranda) ve paylaşım görselinde görünür. Kapak görseli olan projede kapak başta durur, çizim "Nasıl çalışıyor" bölümüne `<Pafta proje="ecozyon-tech" locale="tr" />` ile konur. Çizim ekran okuyucudan gizlidir; aynı akış sayfada `<Akis>` ya da `<Merkez>` ile yazıyla da durmalıdır.

**Koddan bir parça:** proje sayfasına en çok 15 satır kod ve tam commit numaralı GitHub bağlantısı konur. Satır aralığını ve iki dilin aynı olduğunu `lib/kodParcasi.test.ts` denetler. Kodu mülakatta anlatabiliyor olmalısın.

1. Yalnızca `lib/data/flows.ts` içinde olan ve projenin kodundan doğrulanmış bir akışı çiz. Akış bilinmiyorsa çizme, proje taslak kalsın.
2. `components/ui/drawings/<Ad>Drawing.tsx`: 640×360 alan, çizgi kalınlıkları `style.ts` dosyasından, renkler yalnızca `var(--color-*)`. Yazı eklenmez, köşeler düzdür. Her parçaya hangi adımda belireceğini yazan `data-adim` verilir (`style.ts` anlatır); birbirini izlemeyen parçalar aynı adımdadır.
3. Proje adını `drawings/index.ts` listesine, bölüm adlarını ve genişliklerini `drawings/bolumler.ts` dosyasına ekle. Adlar akıştaki adımlardan gelir.
4. Sayfada ve paylaşım görselinde ortalanması için `drawings/shareSvg.ts` içindeki `LEFT` değerini ver ve görsele bak (adresi sayfanın `og:image` etiketinde).
5. Akış değişince çizimi de güncelle. CarbonTrace çizimindeki oran (`ARC`) her yıl değişir.

## Sınırlar notu

"Sınırlar" ve "Veri hakkında" başlıkları (İngilizcede "Limitations", "About the data") not olarak vurgulanır. Vurgu başlıktan sonraki ilk paragrafı kapsar, bu yüzden tek paragraf yaz.
