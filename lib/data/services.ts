import type { Service } from "../types";

// Her hizmetin /hizmetler/<slug> sayfası vardır.
// Fiyat, süre, garanti veya doğrulanamayan deneyim iddiası yazma.
export const services: Service[] = [
  {
    id: "ai",
    slug: "yapay-zeka-ve-rag",
    tag: "AI",
    title: "Yapay zekâ ve RAG",
    question: "Dokümanlarınızda aradığınızı bulmak uzun mu sürüyor?",
    description:
      "Kendi belgelerinizden, kaynak göstererek yanıt veren asistanlar ve mevcut sisteminize LLM entegrasyonu.",
    signs: [
      "Aynı sorular ekipte tekrar tekrar soruluyor.",
      "Bilgi farklı dosyalara ve kişilere dağılmış durumda.",
      "Genel bir sohbet aracı kurumunuza özel bilgiyi bilmiyor ya da uyduruyor.",
    ],
    scope: [
      "Belgeleri parçalara ayırıp aranabilir hâle getirme",
      "Soruya en yakın bölümleri bulup yalnızca onlardan yanıt üretme",
      "Yanıtın yanında kaynağını gösterme",
      "Bilgi yetmediğinde bunu açıkça söyleyen yanıt kuralları",
    ],
    needs: ["Örnek belgeler", "En sık sorulan on kadar soru", "Verinin dışarıya çıkıp çıkamayacağı bilgisi"],
  },
  {
    id: "automation",
    slug: "otomasyon",
    tag: "Otomasyon",
    title: "Otomasyon",
    question: "Aynı işi her gün elle mi yapıyorsunuz?",
    description:
      "Araçlarınızı birbirine bağlayan akışlar: veri taşıma, bildirim, raporlama ve tekrar eden adımlar.",
    signs: [
      "Bir yerden kopyalanan veri başka bir yere elle yapıştırılıyor.",
      "Takip edilmesi gereken işler unutuluyor.",
      "Aynı rapor her hafta yeniden hazırlanıyor.",
    ],
    scope: [
      "Mevcut adımları çıkarıp neyin otomatikleşeceğine karar verme",
      "n8n veya kod ile akış kurma ve araçları bağlama",
      "Hata olduğunda haber veren, yeniden deneyen adımlar",
      "Akışın nasıl çalıştığını anlatan kısa bir belge",
    ],
    needs: ["İşin bugün nasıl yapıldığının anlatımı", "Kullandığınız araçların listesi", "Örnek bir girdi ve beklenen çıktı"],
  },
  {
    id: "web",
    slug: "web-uygulamasi",
    tag: "Web",
    title: "Web uygulaması",
    question: "İşiniz tablolara ve mesaj gruplarına mı sığmıyor?",
    description:
      "İhtiyacınıza göre site, yönetim paneli veya uygulama; arayüzden veritabanına kadar tek elden.",
    signs: [
      "Ortak tabloda kimin neyi değiştirdiği belli olmuyor.",
      "Müşteri veya ekip için tek bir giriş noktası yok.",
      "Hazır araçlar işinizin akışına uymuyor.",
    ],
    scope: [
      "İhtiyacı ekranlara ve veri modeline dönüştürme",
      "Arayüz, sunucu tarafı ve veritabanını birlikte geliştirme",
      "Kullanıcı girişi ve rol bazlı yetkilendirme",
      "Yayına alma ve nasıl kullanılacağını anlatma",
    ],
    needs: ["Kimin kullanacağı ve ne yapacağı", "Bugün kullandığınız tablo veya formlar", "Olmazsa olmaz üç özellik"],
  },
  {
    id: "security",
    slug: "guvenlik",
    tag: "Güvenlik",
    title: "Güvenlik",
    question: "Kimin neye erişebildiğinden emin değil misiniz?",
    description:
      "Kimlik doğrulama, rol bazlı yetkilendirme ve yaygın web açıklarına karşı gözden geçirme.",
    signs: [
      "Herkes aynı hesabı ya da aynı yetkiyi kullanıyor.",
      "Anahtarlar ve parolalar kodun içinde duruyor.",
      "Sistemin güvenliği hiç gözden geçirilmedi.",
    ],
    scope: [
      "Giriş, oturum ve yetki akışını gözden geçirme",
      "Gizli bilgileri koddan ayırma",
      "Yaygın web açıkları (OWASP Top 10) için kontrol",
      "Bulguları öncelik sırasıyla ve çözüm önerisiyle yazma",
    ],
    needs: ["İncelenecek sistem için yazılı izin", "Koda veya test ortamına erişim", "En çok korunması gereken veriler"],
  },
];
