# Sunucu özellikleri ve anahtarlar

Üç özellik hazır ama **anahtar girilene kadar kapalı**. Kapalıyken site eskisi gibi çalışır:
form e-posta uygulamasını açar, okuma sayısı ve "Sor" seçeneği görünmez.

Anahtarlar Vercel → Proje → Settings → Environment Variables altına **Production** için girilir.
Girdikten sonra **yeniden yayın** gerekir (Deployments → son yayın → Redeploy), çünkü özelliklerin
açık olup olmadığı yayın sırasında okunur. Anahtarlar depoya hiçbir zaman yazılmaz.

## 1. İletişim formu (Resend + Cloudflare Turnstile)

| Değişken | Nereden |
|---|---|
| `RESEND_API_KEY` | resend.com → API Keys (yalnızca "Sending access") |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile → site ekle (alan adı: `salihoglueyup.vercel.app`) |
| `TURNSTILE_SECRET_KEY` | aynı sayfadaki gizli anahtar |
| `CONTACT_FROM` (isteğe bağlı) | Resend'de alan adı doğrulanınca ör. `Portfolyo <form@alanadi.com>`; yoksa Resend'in deneme adresi kullanılır |
| `CONTACT_TO` (isteğe bağlı) | mesajların geleceği adres; yoksa sitedeki e-posta |

Resend'in deneme adresiyle e-posta yalnızca Resend hesabının e-postasına gönderilebilir; hesabı sitedeki adresle açın.

**Yayından sonra bir deneme mesajı gönderin** ve gelen kutusuna, yoksa spam klasörüne bakın. Gelmediyse nedeni Vercel → Logs altında (`/api/iletisim`) ve Resend → Emails sayfasında yazar:

| Log | Anlamı |
|---|---|
| `Turnstile doğrulaması çalışmadı: invalid-input-secret` | `TURNSTILE_SECRET_KEY` yanlış |
| `İletişim e-postası gönderilemedi: 401` | `RESEND_API_KEY` yanlış ya da silinmiş |
| `İletişim e-postası gönderilemedi: 403` | Resend hesabı sitedeki e-posta adresiyle açılmamış |

Yanlış bir ayar formu kilitlemez. Bot kontrolü yüklenemezse (reklam engelleyici, yanlış site anahtarı ya da alan adı) form anahtarsız hâline döner. Gönderim başarısız olursa mesaj yerinde kalır; e-posta bağlantısı, Gmail ve kopyala düğmeleri çıkar.

Korumalar: Turnstile doğrulaması, görünmeyen bot tuzağı alanı, kişi başı saatte 5 mesaj, alan uzunluk sınırları.

## 2. Okuma sayısı ve istek sınırı (Upstash Redis)

| Değişken | Nereden |
|---|---|
| `UPSTASH_REDIS_REST_URL` | upstash.com → Redis veritabanı → REST API |
| `UPSTASH_REDIS_REST_TOKEN` | aynı yer |
| `HASH_SALT` | uzun, rastgele bir metin (ziyaretçi özetlerini tahmin edilemez yapar) |

IP adresi saklanmaz: günlük değişen tuzlu bir özet tutulur, aynı kişi aynı gün bir kez sayılır.
Redis'e ulaşılamazsa sayaç gizlenir, istek sınırı sunucu belleğinde tutulur.

Ziyaret ölçümü (çerezsiz): Vercel → Analytics → Enable, ardından `NEXT_PUBLIC_ANALYTICS=1`.

## 3. "Bana sor" asistanı (Claude API)

Redis de tanımlı olmalı (aylık harcama orada tutulur).

| Değişken | Açıklama |
|---|---|
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `ASSISTANT_MONTHLY_USD` | aylık harcama tavanı, dolar (varsayılan 5). Aşılınca ay sonuna kadar kapanır |
| `ASSISTANT_MODEL` (isteğe bağlı) | varsayılan `claude-opus-5-5`; çok daha ucuzu `claude-haiku-5-5` |

Ayrıca Anthropic Console'da organizasyon için bir harcama sınırı koyun; sitedeki tavan yaklaşık hesaptır.

Nasıl çalışır: soru Ctrl+K menüsüne yazılır, "Sor" seçilir. Model yalnızca sitenin metnini
(`llms-full.txt` ile aynı içerik) görür, kaynak sayfa bağlantısı verir, site dışı soruları geri çevirir.
Site metni önbelleğe alınır; tekrar eden sorularda giriş maliyeti düşer.
Sınırlar: kişi başı saatte 10, günde 30 soru; soru 3–500 karakter.

Yaklaşık maliyet (soru başına, site metni önbellekten okunduğunda): Opus 5.5 ile birkaç sent, Haiku 5.5 ile bir sentin onda biri civarı.

## Yerelde deneme

`.claude/launch.json` içindeki `deneme-anahtarli` yapılandırması Cloudflare'in resmi test anahtarlarıyla
(her zaman reddeden gizli anahtar) ve sahte değerlerle çalışır; dışarıya gerçek e-posta veya model isteği gitmez.
Bu özellikler build sırasında okunduğu için aynı değişkenlerle `npm run build` yapılması gerekir.

Formun anahtarlı hâlinin testleri (`e2e/form-sunucu.e2e.ts`) Cloudflare'i ve e-postayı taklit eder:

```powershell
$env:NEXT_PUBLIC_TURNSTILE_SITE_KEY="1x00000000000000000000AA"; $env:TURNSTILE_SECRET_KEY="2x0000000000000000000000000000000AA"; $env:RESEND_API_KEY="deneme"; $env:FORM_DENEME="1"
npm run build; npx playwright test form-sunucu
```

Sonra bu pencereyi kapatıp anahtarsız `npm run build` yap; yoksa öbür testler anahtarlı derlemeyle çalışır.
