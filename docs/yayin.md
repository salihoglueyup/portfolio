# Yayına alma

Site Vercel üzerinde yayında: https://salihoglueyup.vercel.app. `main` dalına yapılan her push otomatik olarak canlıya çıkar. Aşağıdaki adımlar yeniden kurulum ve domain içindir.

## Önce

- [ ] `docs/icerik-rehberi.md` içindeki kontrol listesi tüm projeler için geçti
- [ ] Gerçek ekran görüntüleri eklendi
- [ ] GitHub'da son kontrol yeşil

## Vercel

1. Vercel'de **Add New → Project** ile `salihoglueyup/portfolio` deposunu içe aktar. Next.js kendiliğinden tanınır; ortam değişkeni gerekmez.
2. İlk dağıtımdan sonra verilen adreste sayfaları gez.
3. Eski sitenin (`salihoglueyup.vercel.app`) bağlı olduğu projeyi, yenisi doğrulanmadan silme.

## Domain

1. Domaini al ve Vercel projesinde **Settings → Domains** altına ekle.
2. Gösterilen DNS kayıtlarını domain sağlayıcında tanımla.
3. `lib/data/profile.ts` içindeki `siteUrl` değerini yeni adresle değiştir. Sitemap, robots, `llms.txt` ve paylaşım görseli bunu kullanır.
4. GitHub deposunun About bölümündeki web adresini doldur.

## Canlı izleme

`.github/workflows/canli-izleme.yml` her gün bütün sayfaları, 4 saatte bir hızı ve güvenlik başlıklarını, haftada bir dış bağlantıları yoklar; sorun bulunca "canlı-izleme" etiketli issue açar. GitHub, 60 gün boyunca hiç commit almayan depoda zamanlanmış işleri durdurur ve e-postayla haber verir. O e-posta gelirse Actions sekmesinden işi yeniden etkinleştir.

Askerlik dönemi için ayrı liste: `docs/gitmeden-once.md`.

## Sonra

- [ ] `/sitemap.xml`, `/robots.txt`, `/llms.txt` yeni adresi gösteriyor
- [ ] Paylaşım görseli LinkedIn'de doğru görünüyor
- [ ] Telefonda ana sayfa, bir proje sayfası ve iletişim butonları çalışıyor
- [ ] Google Search Console'a sitemap gönderildi
