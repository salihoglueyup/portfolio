# Mimari

## Genel bakış

Site tamamen statik üretilir; veritabanı ve sunucu tarafı veri çekme yoktur. İçerik depodaki dosyalardan okunur.

```
lib/data/*.ts ───────────┐
                         ├─► sunucu bileşenleri ─► statik HTML
content/projeler/*.mdx ──┘
```

## Sayfalar ve diller

İki dilin ayrı kök düzeni vardır: `app/(tr)` (`/`) ve `app/(en)/en` (`/en`). Sayfa dosyaları incedir; görünüm `components/views/` içinde ortaktır.

| Türkçe | İngilizce |
|---|---|
| `/` | `/en` |
| `/projeler`, `/projeler/<ad>` | `/en/projects`, `/en/projects/<ad>` |
| `/hakkimda` | `/en/about` |
| `/hizmetler`, `/hizmetler/<ad>` | `/en/services`, `/en/services/<ad>` |
| `/yazilar`, `/yazilar/<ad>`, `/rss.xml` | `/en/blog`, `/en/blog/<ad>`, `/en/rss.xml` |
| `/ozgecmis` (yazdırılabilir) | `/en/resume` |
| `/llms.txt`, `/llms-full.txt` | `/en/llms.txt`, `/en/llms-full.txt` |

- Arayüz yazıları `lib/ui.ts`, içerik `lib/data/` içinde dile göre tutulur.
- Dil eşleştirme ve adresler `lib/i18n.ts` içindedir.
- Eşleşmeyen adresler için `app/global-not-found.tsx` kullanılır. İngilizce sitedeki bilinmeyen adresleri `proxy.ts` yakalar ve `app/(en)/en/sayfa-yok` sayfasını 404 durum koduyla döndürür.
- Yazı ve proje dosyalarının adı Türkçedir ve sitenin içinde kimlik olarak kullanılır. İngilizce adresleri `lib/data/adresler.ts` dosyasında tutulur. Eski İngilizce adresler `next.config.ts` içinde kalıcı olarak (308) yönlendirilir. `<ad>` İngilizce tarafta bu eşlemedeki addır.

## Proje sistemi

`lib/projects.ts` içindeki `getProjects()` her `.mdx` dosyasının üst bilgisini okur, doğrular ve sıralar. `_` ile başlayan dosyalar ve `draft: true` olanlar atlanır. Her projenin bir kâğıt feneri olmalı (`public/sahne/v1/fener-<ad>.webp`), yoksa `lib/fenerler.test.ts` hata verir. `featured: true` olan projeler ana sayfada feneriyle, kalanlar altındaki "Diğer işler" listesinde görünür; proje listesinde de önce onlar gelir.

Build şu durumlarda **bilerek** hata verir:

- `title` veya `summary` yoksa, `summary` 160 karakteri geçerse
- etiket, tür veya durum listede yoksa
- kapak görseli tanımlı ama dosya veya `coverAlt` yoksa
- üçten fazla proje `featured: true` ise

`type: "şirket"` olan projede depo linki hiçbir zaman gösterilmez.

## Bileşenler

- `components/layout/`: üst menü, alt bilgi
- `components/sections/`: ana sayfa bölümleri
- `components/ui/`: kartlar, proje görseli, küçük parçalar

Ana sayfanın girişi `BogazFilmi` bileşenidir: koyu temada ışıkların yandığı 5 saniyelik film bir kez oynar, açık temada aynı yerin gündüz görseli durur. Film sayfa yüklendikten sonra iner; hareket azaltmada, veri tasarrufunda ve açık temada hiç inmez.

## Görünüm

Tasarımın adı kâğıt fener: arkadan ışıklı, kâğıttan kesilmiş Boğaz. Koyu tema akşam (lacivert, pencere sarısı), açık tema gündüz. Renkler `app/globals.css` içindeki `@theme` bloğunda, girişteki sahne ve animasyonlar aynı dosyada saf CSS. Başlıklar Young Serif, gövde Figtree, kod bilgisayarda bulunan sabit genişlikli yazı tipidir. Sahne dosyaları tarayıcıda bir yıl saklanır; değişirse yeni klasöre (`public/sahne/v2`) konur. Hareket süreleri üç değişkendedir: `--sure-kisa` (dokunma, renk), `--sure-orta` (yer değiştirme), `--sure-uzun` (açılış, sayfa geçişi); bileşende `duration-(--sure-orta)` gibi kullanılır. `prefers-reduced-motion` açıkken hareket kapanır.

Hareket bir şey anlatıyorsa vardır: girişte akşam olur ve ışıklar yanar, proje akışındaki oklar okudukça dolar (`.akis-ok`), sızıntı demosunda pencereler yer değiştirir, bellek çubuğu dolar. Sürekli çalışan animasyon eklenmez. Bunu `e2e/etkilesim.e2e.ts` denetler.

- Her projenin ve hizmetin kâğıt feneri vardır (`lib/data/fenerler.ts`, `public/sahne/v1`). Kartlar `LanternCard`, sayfa başları `PageHead` ile kurulur. İç sayfalarda kutu yerine çizgiyle ayrılmış bölümler kullanılır.
- `components/ui/drawings/` içindeki sistem çizimleri paylaşım görsellerinde kullanılır (gerçek akıştan).

## Bilinmesi gerekenler

- `next.config.ts` içinde `cacheComponents` açık. Dinamik rotada `generateStaticParams` en az bir kayıt döndürmeli, yani en az bir proje yayında kalmalı.
- Next.js sürümü yeni; kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili kılavuza bakılır (`AGENTS.md`).
- Üretim sunucusu açıkken yeniden build alınırsa sunucuyu yeniden başlat, yoksa stil dosyaları 500 verir.

## Arama ve yapay zekâ görünürlüğü

- Yapılandırılmış veri `lib/jsonld.ts` içinde üretilir (kişi, site, proje, liste, gezinti, soru-cevap).
- Sayfaya özel paylaşım bilgisi `lib/seo.ts` ile verilir; proje sayfalarının kendi paylaşım görseli vardır.
- Yalnızca sayfada da görünen, doğru bilgiler yapılandırılmış veriye yazılır.

## Tema ve hızlı geçiş

- Renkler `app/globals.css` içinde; açık tema `:root[data-theme="light"]` ile değişkenleri ezer. Tailwind'de `light:` öneki açık temaya özel stil verir.
- Seçim `localStorage` (`tema`) içinde tutulur. Seçim yoksa site koyu açılır, sistem ayarına bakılmaz (`lib/theme.ts`). Betik `<body>` başında çalışır; yanlış temanın bir an görünmesini önler.
- Ctrl+K / ⌘K menüsü (`components/ui/CommandMenu.tsx`) öğelerini build sırasında `Header.tsx` içindeki `commandItems` üretir: sayfalar, hizmetler, projeler, yazılar, dil ve tema.

- Sayfa geçişleri React `<ViewTransition>` ile: karttaki fener, gidilen proje ya da hizmet sayfasının başındaki fenere dönüşür (`proje-<ad>`, `hizmet-<id>`). Hareket azaltma ayarında animasyon kapanır.

## IndexNow

`.github/workflows/indexnow.yml`, Vercel yayını başarılı olunca site haritasındaki adresleri IndexNow'a bildirir. Anahtar `public/<anahtar>.txt` dosyasıdır ve gizli değildir.

- Sunucu özellikleri (form, sayaç, asistan) ve anahtarlar: `docs/backend.md`. Hepsi `lib/server/env.ts` üzerinden anahtar varsa açılır.

- Her sayfanın `.md` sürümü var (`/projeler/x.md`, ana sayfa `/index.md`): `next.config.ts` yönlendirmesi → `app/md/[...path]`, içerik `lib/markdown.ts`. Sayfalarda `<link rel="alternate" type="text/markdown">` ile duyurulur, `llms.txt` bunlara bağlanır.
- Görünür sayfa yolu `components/ui/Breadcrumbs.tsx`; yapılandırılmış verideki BreadcrumbList ile aynı öğeler.
- Hizmet sayfalarındaki bölüm başlıkları soru biçiminde; aynı içerik FAQPage verisi olarak da verilir (`lib/serviceFaq.ts`).

## Testler

- `npm test`: birim testleri (Vitest).
- `npm run build && npm run e2e`: uçtan uca testler (Playwright), iki dilde tüm sayfalar, etkileşimler, anahtarsız API davranışı ve kırık bağlantı taraması. Telefon ve masaüstü profilinde çalışır.
- `npm run lighthouse`: Lighthouse bütçesi (`lighthouserc.json`).
- İçerik eklenince `npm run yollar` (proxy.ts için bilinen adres listesi); unutulursa birim testi hata verir.
- Hepsi her pushta
## Canlı izleme

`.github/workflows/canli-izleme.yml` her gün canlı siteyi yoklar (tüm sayfalar, .md sürümleri, makine dosyaları, gerçek 404, API yanıtları). Sorun varsa "canlı-izleme" etiketli issue açar, düzelince kapatır. Actions sekmesinden elle de çalıştırılabilir.

- Notion entegrasyonu: `docs/notion.md` (betikler `scripts/notion/`, iş akışları `notion.yml`, `notion-rapor.yml`).

- Erişilebilirlik: `e2e/erisilebilirlik.e2e.ts` her sayfayı iki dilde ve iki temada axe ile (WCAG 2.1 AA) tarar; ihlal CI'ı durdurur. Görünen yazılı düğmelerde etiket `aria-label` yerine gizli metinle verilir (görünen yazı adın parçası olsun).

- Yazılara yorum (giscus): `components/ui/Comments.tsx`, kurulum `docs/yorumlar.md`. Kimlikler girilene kadar görünmez.
