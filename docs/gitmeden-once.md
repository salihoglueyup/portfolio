# Gitmeden önce

Askerlik boyunca (Şubat 2027 – 2028) site tek başına ayakta kalsın diye. Son gün: ocak sonu. Bu depo herkese açık: buraya hesap adı, kurtarma kodu ya da kişi bilgisi yazılmaz.

## Kendiliğinden olanlar

- **Müsaitlik cümleleri** `lib/donem.ts` içindeki iki tarihe göre değişir: giriş, Hakkımda, form bölümleri, iki soru-cevap, `llms.txt` ve `.md` sürümleri. Yayın gerekmez. Sayfalar günde bir yenilendiği için değişim bir iki gün gecikebilir.
- **Katkı tablosu** gidiş gününden sonra depodaki son kaydı gösterir, altında "Askerlikten önceki bir yılda" yazar.
- **`security.txt`** haftada bir yenilenir, süresi dolmaz.
- **Özgeçmiş PDF'i** değişmez; içindeki cümle her dönemde doğrudur.

## Yapılacaklar

- [ ] Gidiş günü kesinleşti: `lib/donem.ts` içindeki `GIDIS` satırı doğru. Ay değiştiyse `lib/data/profile.ts`, `lib/data/faq.ts` ve `lib/donem.test.ts` içindeki "Şubat 2027" ve "February 2027" de değişti, PDF yeniden basıldı
- [ ] Son hafta `npm run katki` çalıştı, değişen `lib/data/katki.json` yayında
- [ ] AFAD için yazan "devam ediyor" ve "liderlik ediyorum" sözleri o dönemde de doğru (`lib/data/resume.ts`, `lib/data/profile.ts`); değilse düzeltildi, PDF yeniden basıldı
- [ ] Actions sekmesinden "Canlı izleme" elle bir kez çalıştı, yeşil
- [ ] Açık Dependabot istekleri kapandı ya da birleşti
- [ ] Hesap ve e-posta kontrolleri yapıldı (depoda değil, özel notta)

PDF basmak için: `npm run build`, `npm run start`, başka bir pencerede `npm run ozgecmis`.

## Bilinen sınır

GitHub, 60 gün commit almayan herkese açık depoda zamanlanmış işleri durdurur. Site çalışmaya devam eder; canlı izleme ve Notion işleri susar. GitHub e-postayla haber verir, Actions sekmesinden yeniden açılır.

## Site kapanırsa

1. Vercel'de projenin **Deployments** sekmesine bak. Son yayın bozuksa bir önceki sağlam yayına **Instant Rollback** ile dön.
2. Vercel projeyi durdurduysa panelde nedeni yazar. Site `npm run build` ve `npm run start` çalıştırabilen herhangi bir sunucuya taşınabilir; ortam değişkeni gerekmez.
3. Adres değişirse: `lib/data/profile.ts` içindeki `siteUrl`, `.github/workflows/` altındaki `SITE` satırları, `content/projeler/portfolyo.mdx` ile `content/projects/portfolyo.mdx` içindeki `liveUrl`. Sonra PDF yeniden basılır.

## Dönünce

1. Üç dönemli metinler tek cümleye iner: `lib/data/profile.ts`, `lib/data/faq.ts`, `lib/ui.ts` içindeki `captionPaused` ve `ctaAskerde`.
2. `lib/katki.ts` içindeki dönem koşulu kalkar, katkı tablosu canlıya döner.
3. `lib/donem.ts` ve `lib/bugun.ts` ile bunları kullanan yerler temizlenir; derleme ve testler kalanları gösterir.
4. Node sürümü o günkü uzun süreli sürüme yükselir: `.nvmrc`, `package.json` ve `@types/node` birlikte.
5. PDF yeniden basılır, bekleyen Dependabot istekleri birleşir, canlı izleme açık mı bakılır.
