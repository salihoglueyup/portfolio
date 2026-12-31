**Türkçe** · [English](README.en.md)

# Eyüp Zeki Salihoğlu · Portfolio

[![Kontrol](https://github.com/salihoglueyup/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/salihoglueyup/portfolio/actions/workflows/ci.yml)

Yapay Zekâ Sistem Analisti ve Full-Stack Developer olarak yaptığım işleri anlatan kişisel sitem. Müşterinin benimle konuşmadan önce kim olduğumu, ne yaptığımı ve bana nasıl ulaşacağını görmesi için tasarlandı.

![Ana sayfa: EZS harflerinin teknik çizimi, ad, tanıtım ve Hakkımda bölümü](docs/gorseller/ana-sayfa.webp)

## Sitede neler var

- **Ana sayfa:** teknik çizimli giriş, ben, projeler, hizmetler, çalışma adımlarım, son üç iş ve GitHub katkıları, teknolojiler, yazılar, sık sorulanlar, iletişim
- **Projeler:** etikete göre filtrelenen liste ve her proje için ayrı sayfa
- **Hakkımda:** deneyim, eğitim, sertifikalar, gönüllülük
- **İki dil:** Türkçe (`/`) ve İngilizce (`/en`)
- **Yazılar:** MDX ile blog ve RSS
- **Arama motorları ve yapay zekâ araçları için:** `sitemap.xml`, `robots.txt`, `llms.txt`, Schema.org kişi bilgisi
- **Erişilebilirlik:** klavyeyle gezinme, azaltılmış hareket tercihine uyum, mobil uyum

## Teknolojiler

Next.js (App Router, Cache Components) · React · TypeScript · Tailwind CSS · MDX. Animasyonların neredeyse tamamı saf CSS. Düzen [chanhdai.com](https://chanhdai.com) sitesinden esinlendi.

## Çalıştırma

Node 22 veya üzeri gerekir.

```bash
npm install
npm run dev
```

Göndermeden önce:

```bash
npm run lint
npm test
npm run build
```

## Klasörler

```
app/              sayfalar ve SEO dosyaları
components/       layout, sections, ui
content/projeler/ her proje bir .mdx dosyası
lib/data/         profil, hizmetler, süreç, özgeçmiş
docs/             belgeler
```

## Belgeler

- [Mimari](docs/mimari.md)
- [İçerik rehberi](docs/icerik-rehberi.md)
- [Yayına alma](docs/yayin.md)
- [Gitmeden önce](docs/gitmeden-once.md)
- [Yol haritası](docs/yol-haritasi.md)

## Haklar

© Eyüp Zeki Salihoğlu. Tüm hakları saklıdır. Kod incelenebilir; izinsiz kopyalanamaz veya yeniden yayınlanamaz. Ayrıntı: [LICENSE](LICENSE).
