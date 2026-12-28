# Ölçüm

Site çerez kullanmaz ve ziyaretçiyi takip etmez. Neyin işe yaradığını iki yoldan görürsün.

## 1. İletişim mesajındaki "Yazdığım sayfa" satırı

Formdan gelen her mesajın sonunda, formun gönderildiği sayfa yazar (ör. `Yazdığım sayfa: /hizmetler/otomasyon ← /yazilar/kucuk-isletmede-otomasyon`). Oktan sonraki, gönderenin o oturumda en son okuduğu yazı, proje ya da araç sayfasıdır (`components/ui/SayfaIzi.tsx`, yalnızca tarayıcının oturum belleğinde durur). Formun altında bunu söyleyen bir not var; gönderen isterse satırı siler. Satır yalnızca e-posta uygulamasıyla, Gmail'le ve kopyalayarak gönderimde eklenir; sunucudan gönderimde (anahtarlar girilince) eklenmez, çünkü orada gönderen metni görmez.

Siteye dışarıdan verdiğin bağlantıların sonuna `?ref=` eklersen, kaynak da satıra yazılır:

- LinkedIn profilindeki site bağlantısı: `https://salihoglueyup.vercel.app/?ref=linkedin`
- GitHub profili ve depo açıklamaları: `?ref=github`
- Özgeçmiş PDF'i ya da başvuru formları: `?ref=cv`, `?ref=basvuru`

Değer yalnızca harf, rakam ve tireden oluşabilir (en çok 30 karakter). Oturum boyunca tarayıcıda (sessionStorage) tutulur, sunucuya gitmez. Bu bağlantıları kendi profillerinde senin değiştirmen gerekir.

## 2. Vercel Analytics, ayda bir

Ölçüm şu an kapalı. Açmak için Vercel'de projede **Analytics → Enable** de, ortam değişkenlerine `NEXT_PUBLIC_ANALYTICS=1` ekle ve yeniden yayınla (ayrıntı `docs/backend.md`). Açıldıktan sonra Vercel panelinde projeyi aç → **Analytics**:

- **Pages:** en çok ziyaret alan sayfalar. Yazılar mı, hizmet sayfaları mı, projeler mi?
- **Referrers:** ziyaretçiler nereden geliyor (Google, LinkedIn, GitHub)?
- **Countries / Devices:** telefondan gelen oranı yüksekse telefon görünümüne öncelik ver.

Bunları "Geldiğim sayfa" satırlarıyla yan yana koy: çok ziyaret alıp mesaj getirmeyen sayfa, ya yanlış kişiye ulaşıyor ya da sonunda yol göstermiyor demektir. Ücretli özel olay ölçümü (track) kullanılmıyor.
