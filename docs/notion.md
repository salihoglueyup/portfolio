# Notion entegrasyonu

Dört akış var; hepsi anahtar girilene kadar kapalıdır ve site bundan etkilenmez.

| Akış | Ne yapar | Nerede çalışır |
|---|---|---|
| Talepler | İletişim formundaki her mesaj "Talepler" tablosuna satır olarak düşer (Durum: Yeni) | Sitenin sunucusu (`app/api/iletisim`) |
| Yayındaki yazılar | Yayından sonra her yazı "Yazılar" tablosunda "Yayında" olur, bağlantısı eklenir | GitHub Actions (`notion.yml`, `gonder`) |
| Notion'dan yazı | "Yayına hazır" satırlar MDX'e çevrilip PR olarak açılır | GitHub Actions (`notion.yml`, `al`), her gün 08:00 veya elle |
| Haftalık rapor | Sağlık, okuma sayıları, asistan kullanımı "Site raporları" tablosuna | GitHub Actions (`notion-rapor.yml`), pazartesi 07:00 |

## Kurulum (bir kez)

1. **Bağlantı:** Notion → Settings → Connections → Develop or manage connections → yeni *internal* bağlantı.
   Yetkiler: Read content, Update content, Insert content. Anahtarı kopyala (`NOTION_TOKEN`).
2. **Üst sayfa:** Notion'da "Portfolyo" adlı boş bir sayfa aç, sağ üst ⋯ → Connections → bağlantıyı ekle.
   Sayfa adresindeki son 32 karakter sayfa kimliğidir.
3. **Tabloları kur** (kendi bilgisayarında):

   ```powershell
   $env:NOTION_TOKEN="..."; $env:NOTION_UST_SAYFA="..."; node scripts/notion/kur.mjs
   ```

   Çıktıdaki üç kimliği not et: `NOTION_TALEPLER_ID`, `NOTION_YAZILAR_ID`, `NOTION_RAPOR_ID`.
4. **Vercel** (Settings → Environment Variables, Production): `NOTION_TOKEN`, `NOTION_TALEPLER_ID`.
   Form için Turnstile anahtarları da gerekir (`docs/backend.md`); Resend isteğe bağlı olur. Sonra Redeploy.
5. **GitHub** (Settings → Secrets and variables → Actions): `NOTION_TOKEN`, `NOTION_YAZILAR_ID`, `NOTION_RAPOR_ID`;
   rapora okuma sayıları girsin istersen `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`.
6. **GitHub** (Settings → Actions → General): "Allow GitHub Actions to create and approve pull requests" açık olmalı.

## Notion'da yazı yazmak

"Yazılar" tablosunda her yazı için **iki satır** açılır: aynı `Slug`, biri `Dil: tr`, diğeri `Dil: en`
(site her yazının iki dilde olmasını bekler). Doldurulacaklar: Başlık, Slug (küçük harf ve tire),
Özet (en fazla 160 karakter), Tarih, Etiketler (AI, Otomasyon, Web, Güvenlik; en az biri), isteğe bağlı Proje (ör. `cyberguard-ai`). Metin sayfanın içine yazılır.

Hazır olunca Durum → **Yayına hazır**. Ertesi sabah (ya da Actions → Notion → Run workflow ile hemen)
PR açılır ve satır **İncelemede** olur. PR'ı okuyup birleştirince yayına çıkar, satır **Yayında** olur.
Bir sorun varsa satırın **Not** alanına yazılır (ör. özet uzun, slug geçersiz).

Güvenlik: Notion metni MDX'e çevrilirken `{ }` ve `<` kaçışlanır, kod olarak çalışmaz.
Görseller atılır (Notion bağlantıları geçicidir); görseli `public/` altına koyup PR'da elle bağlayın.
