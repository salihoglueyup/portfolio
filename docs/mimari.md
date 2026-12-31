# Mimari

## Genel bakış

Site statik üretilir; veritabanı yoktur. İçerik depodaki dosyalardan okunur; yalnızca GitHub katkıları ve depo bilgileri günde bir kez GitHub'dan alınır.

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

`lib/projects.ts` içindeki `getProjects()` her `.mdx` dosyasının üst bilgisini okur, doğrular ve sıralar. `_` ile başlayan dosyalar ve `draft: true` olanlar atlanır. Listelerdeki sırayı yalnızca `order` belirler. Ana sayfada ilk üçü çizimiyle, kalanlar kısa satırla gelir.

Build şu durumlarda **bilerek** hata verir:

- `title` veya `summary` yoksa, `summary` 160 karakteri geçerse
- etiket, tür veya durum listede yoksa
- kapak görseli tanımlı ama dosya veya `coverAlt` yoksa

`type: "şirket"` olan projede depo linki hiçbir zaman gösterilmez.

## Bileşenler

- `components/layout/`: üst menü, alt bilgi
- `components/sections/`: ana sayfa bölümleri
- `components/ui/`: satırlar (`Bolum`, `AcilirSatir`, `Kayitlar`), şemalar (`Akis`, `Merkez`), küçük parçalar

Ana sayfanın girişi `Hero` bileşenidir. EZS harflerinin eşölçülü çizimi `lib/cizim.ts` içindeki ölçülerden, Kız Kulesi `Cizim.tsx` içindeki çizgilerden SVG olarak üretilir; görsel dosyası inmez. Bulunamayan sayfadaki 404 aynı ölçülerle çizilir. Hakkımda'nın başındaki Boğaz çizimi `components/ui/Bogaz.tsx` içindedir. Kulenin feneri koyu temada yanar. Ana sayfada ilk üç proje çizimiyle (`ProjeKarti`), kalanlar kısa satırla (`ProjeSatirlari`) gelir. Son üç iş, GitHub katkıları ve en çok kullanılan araçlar arka arkaya durur; hepsi, eğitim ve sertifikalar Hakkımda sayfasındadır.

GitHub katkı tablosu (`components/ui/Katki.tsx`) herkese açık katkı sayfasından günde bir kez okunur (`lib/katki.ts`). Sayfa okunamazsa `lib/data/katki.json` içindeki son kayıt kendi tarihiyle gösterilir; askerlik boyunca da o kayıt durur (`npm run katki` yeniler).

Müsaitlik cümleleri tarihe bağlıdır: `lib/donem.ts` dönemi (`once`, `askerde`, `sonra`) belirler, `lib/bugun.ts` bunu günde bir önbelleğe alır, metinler `lib/data/profile.ts` ve `lib/data/faq.ts` içindedir. Dönemi okuyan sayfalar yayın olmadan günde bir yeniden üretilir. `/.well-known/security.txt` da aynı yolla haftada bir yenilenir.

## Görünüm

Tasarımın adı teknik çizim: açık gri zemin, ince çizgili çerçeve, taralı bantlar, tek mavi. Düzen [chanhdai.com](https://chanhdai.com) sitesinden esinlendi (kodu alınmadı). Renkler `app/globals.css` içindeki `@theme` bloğunda, koyu tema aynı dosyada. Yazılar Schibsted Grotesk, etiket ve bilgiler Geist Mono.

Sayfa 48rem genişliğinde tek sütundur ve satırlardan kurulur:

| Sınıf | İşi |
|---|---|
| `cerceveli` | sütunun iki yanındaki çizgiler |
| `satir` | ekran boyu alt çizgi, içerik sütunda |
| `ic` | satırın iç boşluğu |
| `bant` | bölümleri ayıran taralı şerit |
| `baslik`, `bilgi` | bölüm başlığı, küçük bilgi yazısı |
| `dugme`, `dugme-dolu` | düğmeler |

Yeni bölüm `Bolum` bileşeniyle açılır (bant, başlık, içerik). Köşeler düzdür, gölge ve kart yoktur. Bant yeni bir konuya geçildiğini söyler: sayfa sonundaki yardımcı bölümler (`kucuk`) küçük başlık alır, art arda gelenler yalnızca çizgiyle ayrılır (`bant={false}`).

Hareket süreleri değişkenlerdedir: `--sure-kisa` (dokunma, renk), `--sure-orta` (yer değiştirme), `--sure-uzun` (açılış). Sayfa geçişinin iki süresi ayrıdır: `--sure-gecis` (yeni sayfanın gelişi) ve `--sure-tasima` (listeden sayfaya taşınan parça). `prefers-reduced-motion` açıkken hareket kapanır. Sürekli çalışan animasyon eklenmez; bunu `e2e/etkilesim.e2e.ts` denetler.

Sayfa açılırken kendiliğinden başlayan en çok bir hareket olur; aşağı inildikçe yalnızca çizgiler çizilir. Ad, tanıtım, düğme ve gerçek yazı hiç beklemez. Çizimin bitmiş hâli varsayılandır, gizli hâli yalnızca `@keyframes` içinde durur; baskıda, hareket azaltmada ve JavaScript kapalıyken çizim tam görünür.

Öbür hareketler ziyaretçiye karşılık verir; `e2e/efektler.e2e.ts` denetler:

- Girişteki ve 404'teki harfler fareyle yükselir, basınca iner (`--yukselme`, `Cizim.tsx`).
- Taralı şeritler fareye yakınken aydınlanır (`Isik.tsx`, bütün site için tek dinleyici).
- Katkı tablosu ekrana gelince bir kez dolar; gelinen ya da dokunulan günün tarihi ve yoğunluğu yazar (`KatkiImleci.tsx`, `lib/katki-gun.ts`).
- Satır simgeleri fareyle ya da klavyeyle gelince yeniden çizilir (`Simge.tsx`).
- Hakkımda'daki vapur fareyi ya da dokunulan yeri izler, varınca durur; siteden bağlantıyla ilk gelişte bir kez yanaşır (`Vapur.tsx`).
- Akış listesi ekrana gelince durak durak çizilir; bir adıma gelince o adıma kadarki yol mavileşir (`Akis.tsx`).
- Konu seçince ya da işlerin sırası değişince kalan satırlar eski yerinden yenisine kayar (`useKayma.ts`). Kendisi CSS animasyonu olmadığı için hareket azaltma ayarına da kendisi bakar.
- Belge demosunda soru seçince eşleşen kelimelerin altı, ardından seçilen parçanın kenarı çizilir (`KaynakDemo.tsx`, `data-iz`).
- Otomasyon hesabının cetveli sonuçla birlikte dolar; sayılar beklemez (`OtomasyonHesapFormu.tsx`).
- Formda kendiliğinden dolan alan kısa süre renklenir (`BriefForm.tsx`, `data-doldu`). Mesaj gidince onay işareti, e-posta uygulamasına bırakılınca zarf çizilir.

- **Giriş:** `cizimScript` (`lib/theme.ts`) ana sayfa oturumda ilk kez açılırken `<html>`e `data-cizim` koyar, 1,6 saniye sonra kaldırır.
- **Proje çizimi:** `components/ui/Oynat.tsx` çizim görününce `data-adim` adımlarını sırayla bir kez oynatır. Next.js eski sayfayı gizleyip sakladığı için "bir kez" kuralı `data-durum` ile tutulur.
- **Düğmeler:** basınca 1 px iner. Kopyalama düğmeleri `components/ui/Kopyala.tsx` kullanır: sonuç 2,5 saniye (hata 5) durur, her kopyalamada süre baştan başlar. Düğmenin genişliği değişmez; kod bloğunda yalnızca hata yazısı genişletir. Formdaki "Mesajı kopyala" kendi uzun mesajını kullanır.
- **Aşağı inildikçe:** ekranın altında kalan taralı şeritler, bölüm başlıklarının çizgisi ve "Nasıl çalışırım" adımlarının çizgisi görününce bir kez çizilir. Durum `data-ciz`dedir, `components/ui/Sayfa.tsx` yönetir.
- **Senaryo oku, merkez şeması, deneyim çizgisi:** aynı `data-ciz` yolunu kullanır. `cizilir` sınıfı olan her parça ekrana gelince bir kez açılır; özgeçmişteki çizgi (`.deneyim`) çalışma adımları gibi kayıt kayıt iner. Ok, hizmetin kendi sayfasında durağandır; telefonda yoktur. Deneyim çizgisi kâğıtta ve PDF'te yoktur.
- **Öne çıkan yazının şekli:** `OrtakKayitlar.tsx`, `CanliCizim` ile satıra gelince oynar. Telefonda şekil gösterilmez.
- **Listeden ve ana sayfadan projeye:** iki çizim aynı `<ViewTransition name="cizim-…">` adını taşır. Tarayıcının geri düğmesinde oynamaz.
- **Karttaki çizim:** `components/ui/CanliCizim.tsx`. Fare karta gelince ya da klavyeyle gelinince sistemi bir kez oynatır, köşelerde seçim tutamaçları çıkar. Dokunmatik ekranda, sayfa ilk kez açıldıysa, görününce oynar.
- **Girişte fare:** `components/ui/OlcuImleci.tsx` çizimin üstünde iki ince çizgi ve o noktanın ölçüsünü gösterir, altındaki harf mavileşir.
- **İşaretler:** menüdeki alt çizgi (`menu-cizgi`) sayfa değişince eski addan yenisine, içindekilerdeki işaret okunan bölüme kayar.
- Bir sayfanın bu ziyarette ilk kez açılıp açılmadığını `lib/acilis.ts` bilir; kendiliğinden başlayan her çizim ona bakar.
- `pathLength` ile `non-scaling-stroke` birlikte kullanılmaz: Chrome'da çizgi yarım kalır. Yerine `scale`, `translate` ve `opacity`.

- `components/ui/drawings/` içindeki sistem çizimleri gerçek akıştan gelir: `Pafta` ile proje sayfasında, hareketsiz hâliyle (`PaftaCercevesi`) ana sayfada, küçük hâliyle projeler listesinde ve paylaşım görsellerinde durur. Liste tarayıcıda çalıştığı için çizimler `ProjectsView`da üretilip hazır verilir.

## Bilinmesi gerekenler

- `next.config.ts` içinde `cacheComponents` açık. Dinamik rotada `generateStaticParams` en az bir kayıt döndürmeli, yani en az bir proje yayında kalmalı.
- Next.js sürümü yeni; kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili kılavuza bakılır (`AGENTS.md`).
- Sayfa içi bağlantılar düz `<a href="#…">` olabilir: `components/ui/BolumGecmisi.tsx` (kök düzende) geçmiş kaydını Next.js'e tanıtır. O olmadan başka sayfadan geri dönünce adres değişir, ekran değişmez.
- Üretim sunucusu açıkken yeniden build alınırsa sunucuyu yeniden başlat, yoksa stil dosyaları 500 verir.

## Arama ve yapay zekâ görünürlüğü

- Yapılandırılmış veri `lib/jsonld.ts` içinde üretilir (kişi, site, proje, liste, gezinti, soru-cevap).
- Sayfaya özel paylaşım bilgisi `lib/seo.ts` ile verilir; proje sayfalarının kendi paylaşım görseli vardır.
- Yalnızca sayfada da görünen, doğru bilgiler yapılandırılmış veriye yazılır.

## Tema ve hızlı geçiş

- Renkler `app/globals.css` içinde; koyu tema `:root[data-theme="dark"]` ile değişkenleri ezer. Tailwind'de `dark:` öneki koyu temaya özel stil verir.
- Seçim `localStorage` (`tema`) içinde tutulur. Seçim yoksa site aydınlık açılır, sistem ayarına bakılmaz (`lib/theme.ts`). Betik `<body>` başında çalışır; yanlış temanın bir an görünmesini önler.
- Ctrl+K / ⌘K menüsü (`components/ui/CommandMenu.tsx`) öğelerini build sırasında `Header.tsx` içindeki `commandItems` üretir: sayfalar, hizmetler, projeler, yazılar, dil ve tema.

- Sayfa geçişleri React `<ViewTransition>` ile kısa bir yumuşamadır; hareket azaltma ayarında kapanır. Her sayfanın gövdesi `components/ui/Sayfa.tsx`tir: geçiş düzende dursaydı kaydırılmış sayfa yerinden uçardı. Yön bağlantıdaki `transitionTypes`tan gelir (`lib/gecis.ts`): içeri girerken ve menüde sağa gidince sağdan, listeye dönerken ve sola gidince soldan. Tıklanan satırın çizimi (`Pafta.tsx`), simgesi (`Simge.tsx`, `gecis`) ya da yazı başlığı (`TasinanBaslik.tsx`) yeni sayfadaki yerine taşınır; bir geçiş adı sayfada bir kez geçer. Tarayıcının geri düğmesinde oynamaz.
- Diller ayrı kök düzenler olduğu için dil değişince sayfa baştan yüklenir; oradaki yumuşama CSS'teki `@view-transition` kuralıdır, desteklemeyen tarayıcı doğrudan açar.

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
- Özgeçmiş bilgisi değişince indirilen PDF yenilenir: `npm run build`, `npm run start`, sonra `npm run ozgecmis`; unutulursa birim testi hata verir.
- İçerik eklenince `npm run yollar` (proxy.ts için bilinen adres listesi); unutulursa birim testi hata verir.
- Hepsi her pushta
## Canlı izleme

`.github/workflows/canli-izleme.yml` her gün canlı siteyi yoklar (tüm sayfalar, .md sürümleri, makine dosyaları, gerçek 404, API yanıtları). Sorun varsa "canlı-izleme" etiketli issue açar, düzelince kapatır. Actions sekmesinden elle de çalıştırılabilir.

- Notion entegrasyonu: `docs/notion.md` (betikler `scripts/notion/`, iş akışları `notion.yml`, `notion-rapor.yml`).

- Erişilebilirlik: `e2e/erisilebilirlik.e2e.ts` her sayfayı iki dilde ve iki temada axe ile (WCAG 2.1 AA) tarar; ihlal CI'ı durdurur. Görünen yazılı düğmelerde etiket `aria-label` yerine gizli metinle verilir (görünen yazı adın parçası olsun).

- Yazılara yorum (giscus): `components/ui/Comments.tsx`, kurulum `docs/yorumlar.md`. Kimlikler girilene kadar görünmez.
