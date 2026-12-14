# Yazılara yorum (giscus)

Yorumlar GitHub Discussions'ta tutulur; reklam ve çerez yoktur. Yorum yazmak için GitHub hesabı gerekir.
Aşağıdaki değerler girilene kadar yorum alanı görünmez.

## Kurulum (bir kez)

1. **Discussions'ı aç:** GitHub'da `salihoglueyup/portfolio` → Settings → General → Features → Discussions.
2. **Kategori:** Discussions sekmesinde yeni bir kategori aç, adı `Yorumlar`, biçimi **Announcement**
   (yeni başlığı yalnızca sen ve giscus açabilir, ziyaretçiler yalnızca yorum yazar).
3. **giscus uygulamasını kur:** https://github.com/apps/giscus → Install → yalnızca `portfolio` deposunu seç.
4. **Kimlikleri al:** https://giscus.app sayfasında depo olarak `salihoglueyup/portfolio`, kategori olarak
   `Yorumlar` seç. Sayfanın altındaki kodda `data-repo-id` ve `data-category-id` değerleri görünür.
5. **Vercel** (Settings → Environment Variables, Production):
   - `NEXT_PUBLIC_GISCUS_REPO_ID` = data-repo-id
   - `NEXT_PUBLIC_GISCUS_CATEGORY_ID` = data-category-id
   - (kategori adı farklıysa) `NEXT_PUBLIC_GISCUS_CATEGORY`
6. **Redeploy.**

## Nasıl çalışır

- Her yazının kendi başlığı olur (sayfa adresiyle eşlenir; Türkçe ve İngilizce sürüm ayrı).
- Yorum alanı okuyucu yazının sonuna yaklaşınca yüklenir; sayfa açılışını yavaşlatmaz.
- Sitenin teması değişince yorumların teması da değişir.
- Yorumları GitHub'daki Discussions sekmesinden yönetirsin (silme, kilitleme, yanıtlama).
