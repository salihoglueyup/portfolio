import type { Locale } from "../i18n";
import type { Service } from "../types";

// Her hizmetin /hizmetler/<slug> sayfası vardır.
// Fiyat, süre, garanti veya doğrulanamayan deneyim iddiası yazma.
const tr: Service[] = [
  {
    id: "ai",
    slug: "yapay-zeka-ve-rag",
    tag: "AI",
    example: "univercity",
    flow: "rag-belge-asistani",
    title: "Yapay zekâ ve RAG",
    question: "Aradığın bilgi belgelerin arasında kayboluyor mu?",
    description:
      "Kendi belgelerine bakıp kaynağını göstererek yanıt veren asistanlar kuruyorum. İstersen elindeki sisteme de dil modeli bağlıyorum.",
    signs: [
      "Aynı sorular ekipte tekrar tekrar soruluyor.",
      "Bilgi farklı dosyalara ve kişilere dağılmış durumda.",
      "Genel bir sohbet aracı senin işine ait bilgiyi bilmiyor ya da uyduruyor.",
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
    example: "axiar-one",
    flow: "kucuk-isletmede-otomasyon",
    title: "Otomasyon",
    question: "Aynı işi her gün elle mi yapıyorsun?",
    description:
      "Kullandığın araçları birbirine bağlıyorum: veri taşıma, bildirim, rapor ve her gün tekrarlanan adımlar kendiliğinden yürüyor.",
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
    needs: ["İşin bugün nasıl yapıldığının anlatımı", "Kullandığın araçların listesi", "Örnek bir girdi ve beklenen çıktı"],
  },
  {
    id: "web",
    slug: "web-uygulamasi",
    tag: "Web",
    example: "axiar-one",
    flow: "web-uygulamasi",
    title: "Web uygulaması",
    question: "İşin tablolara ve mesaj gruplarına sığmıyor mu?",
    description:
      "Sana ne lazımsa onu yapıyorum: site, yönetim paneli ya da uygulama. Arayüzden veritabanına kadar hepsi bende.",
    signs: [
      "Ortak tabloda kimin neyi değiştirdiği belli olmuyor.",
      "Müşteri veya ekip için tek bir giriş noktası yok.",
      "Hazır araçlar senin çalışma şekline uymuyor.",
    ],
    scope: [
      "İhtiyacı ekranlara ve veri modeline dönüştürme",
      "Arayüz, sunucu tarafı ve veritabanını birlikte geliştirme",
      "Kullanıcı girişi ve rol bazlı yetkilendirme",
      "Yayına alma ve nasıl kullanılacağını anlatma",
    ],
    needs: ["Kimin kullanacağı ve ne yapacağı", "Bugün kullandığın tablo veya formlar", "Olmazsa olmaz üç özellik"],
  },
  {
    id: "security",
    slug: "guvenlik",
    tag: "Güvenlik",
    example: "universite-bilgi-sistemi",
    flow: "yetki-kontrolu",
    title: "Güvenlik",
    question: "Kim neyi görebiliyor, emin misin?",
    description:
      "Giriş ve yetki akışına, yaygın web açıklarına bakıyorum. Bulduklarımı önem sırasına koyup çözüm önerileriyle yazıyorum.",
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

const english: Record<string, Pick<Service, "slug" | "title" | "question" | "description" | "signs" | "scope" | "needs">> = {
  ai: {
    slug: "ai-and-rag",
    title: "AI and RAG",
    question: "Does it take too long to find things in your documents?",
    description: "I build assistants that answer from your own documents and show the source. I can also connect a language model to a system you already use.",
    signs: [
      "The same questions keep coming up in your team.",
      "Knowledge is scattered across files and people.",
      "A general chatbot does not know your organisation's information, or makes it up.",
    ],
    scope: [
      "Splitting documents into parts and making them searchable",
      "Finding the passages closest to a question and answering only from them",
      "Showing the source next to the answer",
      "Answer rules that say so plainly when the information is not enough",
    ],
    needs: ["Sample documents", "About ten of the most frequent questions", "Whether the data may leave your premises"],
  },
  automation: {
    slug: "automation",
    title: "Automation",
    question: "Are you doing the same task by hand every day?",
    description: "I connect the tools you already use, so moving data, notifications, reports and the steps you repeat every day run on their own.",
    signs: [
      "Data copied from one place is pasted into another by hand.",
      "Tasks that need follow-up get forgotten.",
      "The same report is prepared again every week.",
    ],
    scope: [
      "Mapping the current steps and deciding what to automate",
      "Building the flow with n8n or code and connecting the tools",
      "Steps that retry and tell you when something fails",
      "A short document explaining how the flow works",
    ],
    needs: ["How the task is done today", "The tools you use", "A sample input and the expected output"],
  },
  web: {
    slug: "web-apps",
    title: "Web applications",
    question: "Has your work outgrown spreadsheets and group chats?",
    description: "I build what you need: a website, an admin panel or an application. I handle everything from the interface to the database.",
    signs: [
      "In a shared spreadsheet nobody knows who changed what.",
      "There is no single entry point for customers or the team.",
      "Off-the-shelf tools do not fit the way you work.",
    ],
    scope: [
      "Turning the need into screens and a data model",
      "Developing interface, server and database together",
      "Sign-in and role-based authorisation",
      "Deploying it and explaining how to use it",
    ],
    needs: ["Who will use it and what they will do", "The spreadsheets or forms you use today", "Three must-have features"],
  },
  security: {
    slug: "security",
    title: "Security",
    question: "Not sure who can access what?",
    description: "I review sign-in, permissions and common web vulnerabilities. Then I write up what I find in priority order, with suggested fixes.",
    signs: [
      "Everyone shares one account or the same permissions.",
      "Keys and passwords sit inside the code.",
      "The system's security has never been reviewed.",
    ],
    scope: [
      "Reviewing sign-in, session and permission flows",
      "Separating secrets from the code",
      "Checking for common web vulnerabilities (OWASP Top 10)",
      "Writing up findings by priority with suggested fixes",
    ],
    needs: ["Written permission for the system to be reviewed", "Access to the code or a test environment", "The data that matters most"],
  },
};

const en: Service[] = tr.map((service) => ({ ...service, ...english[service.id] }));

export const servicesByLocale: Record<Locale, Service[]> = { tr, en };
export const services = tr;
