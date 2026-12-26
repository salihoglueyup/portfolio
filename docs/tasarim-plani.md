> Bu plan 15 Aralık 2026 tarihlidir ve tamamlandı. Bugünkü görünüm (teknik çizim) `docs/mimari.md` içinde anlatılır; önceki tasarımlar `kagit-fener` ve `eski-kimlik` etiketlerinde durur.

# Tasarım planı

15 Aralık 2026'da canlı site üç bağımsız bakışla incelendi (görsel kimlik, ziyaretçi yolculuğu, hareket).
Temel bulgu: site temiz ama şablon gibi duruyor; en güçlü kanıtlar (ölçüm yazısı, canlı proje, sınırlar) gömülü.

## Kararlar

- Girişteki üç kartlı yelpaze aynen kalır. Axiar One önde kalır.
- Dil: resmî değil, doğal ve kişisel. Ziyaretçiye "sen" denir, kısa ve düz cümle kurulur.
- Yeni iddia, müşteri, rakam veya fiyat yazılmaz. WCAG 2.1 AA ve hareket azaltma korunur.
- Her paket ekran görüntüsüyle gösterilir, onayla yayınlanır.

## Paketler

| # | Paket | Ne görünecek | Dayandığı |
|---|---|---|---|
| 1 | Onarım ve doğal dil | Açık temada kaybolan çizgi, yanlış form yazısı, içindekiler, telefon şeridi, alan kontrastı; metinler samimi dile geçer | yok |
| 2 | İletişim ziyaretçinin yanında | Hizmet sayfası konusu seçili formla biter; mesaj kopyalanabilir; proje ve yazı sonunda kısa davet | 1 |
| 3 | Vaka sayfaları | Akış şeması HTML olur, telefonda okunur; kod ve canlı linkler üstte; "Sınırlar" belirgin | 1 |
| 4 | Ana sayfa sırası | Bilgi satırı, projeler, hizmetler, ben ve çalışma şeklim, sabit yazı; üst menüde özgeçmiş | 1 |
| 5 | Çizim dili ve açık tema | Sahte tarayıcı pencereleri yerine sistem çizimleri; açık temada çizim kâğıdı görünümü. Önce tek örnek gösterilir | 3 |
| 6 | Anlatan hareket | Akış okudukça dolar, sızıntı demosunda örtüşen pencereler görünür, süs hareketleri azalır | 1, 3 |

## Elenenler

Yeni başlık yazı tipi (telefonda açılış süresi zaten 2,9–3,3 sn), sayfa boyu ışık çizgisi, hizmet kartlarında
dolaşan animasyon, telefonda sabit okuma çubuğu, yazıları veya soru-cevabı ana sayfadan çıkarmak.

## İncelemede bakılmayanlar (paketlerle birlikte kontrol edilecek)

- İngilizce sayfaların görünümü, 640–1024 px arası ekranlar, çok geniş ekranlar
- Özgeçmişin yazdırılmış hâli (paket 4'te üst menüye girmeden önce)
- Paylaşım görsellerinin yeni çizim diline uyması (paket 5)
- Form hata ve gönderildi durumları, açık menü pencereleri
- Telefonda açılış süresinin girişteki ışık efektiyle ilişkisi (paket 6'da ölçülecek)
