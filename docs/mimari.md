# Mimari

## Genel bakış

Site tamamen statik üretilir; veritabanı ve sunucu tarafı veri çekme yoktur. İçerik depodaki dosyalardan okunur.

```
lib/data/*.ts ───────────┐
                         ├─► sunucu bileşenleri ─► statik HTML
content/projeler/*.mdx ──┘
```

## Sayfalar

| Adres | Dosya |
|---|---|
| `/` | `app/page.tsx` |
| `/projeler` | `app/projeler/page.tsx` |
| `/projeler/<ad>` | `app/projeler/[slug]/page.tsx` |
| `/hakkimda` | `app/hakkimda/page.tsx` |
| `/hizmetler/<ad>` | `app/hizmetler/[slug]/page.tsx` (içerik `lib/data/services.ts`) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` |
| `/llms.txt`, `/llms-full.txt` | `app/llms*.txt/route.ts` (metin `lib/llms.ts` içinde) |

## Proje sistemi

`lib/projects.ts` içindeki `getProjects()` her `.mdx` dosyasının üst bilgisini okur, doğrular ve sıralar. `_` ile başlayan dosyalar ve `draft: true` olanlar atlanır. Gövdedeki `## Problem` ve `## Benim rolüm` bölümleri ana sayfadaki vitrinde de kullanılır.

Build şu durumlarda **bilerek** hata verir:

- `title` veya `summary` yoksa, `summary` 160 karakteri geçerse
- etiket, tür, durum veya çizim türü listede yoksa
- kapak görseli tanımlı ama dosya veya `coverAlt` yoksa
- üçten fazla proje `featured: true` ise

`type: "şirket"` olan projede depo linki hiçbir zaman gösterilmez.

## Bileşenler

- `components/layout/`: üst menü, alt bilgi
- `components/sections/`: ana sayfa bölümleri
- `components/ui/`: kartlar, proje görseli, küçük parçalar

İstemci tarafında çalışan yalnızca üç şey vardır: proje filtresi (`ProjectList`), e-posta kopyalama (`CopyEmailButton`) ve imleç ışığı (`Spotlight`).

## Görünüm

Renkler `app/globals.css` içindeki `@theme` bloğunda. Işık, ızgara ve animasyonlar aynı dosyada saf CSS. `prefers-reduced-motion` açıkken hareket kapanır.

## Bilinmesi gerekenler

- `next.config.ts` içinde `cacheComponents` açık. Dinamik rotada `generateStaticParams` en az bir kayıt döndürmeli, yani en az bir proje yayında kalmalı.
- Next.js sürümü yeni; kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili kılavuza bakılır (`AGENTS.md`).
- Üretim sunucusu açıkken yeniden build alınırsa sunucuyu yeniden başlat, yoksa stil dosyaları 500 verir.

## Arama ve yapay zekâ görünürlüğü

- Yapılandırılmış veri `lib/jsonld.ts` içinde üretilir (kişi, site, proje, liste, gezinti, soru-cevap).
- Sayfaya özel paylaşım bilgisi `lib/seo.ts` ile verilir; proje sayfalarının kendi paylaşım görseli vardır.
- Yalnızca sayfada da görünen, doğru bilgiler yapılandırılmış veriye yazılır.
