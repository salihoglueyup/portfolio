import type { Locale } from "../i18n";
import type { Service } from "../types";

// Her hizmetin /hizmetler/<slug> sayfası vardır.
// Fiyat, süre, garanti veya doğrulanamayan deneyim iddiası yazma. Senaryolar örnektir: müşteri adı, rakam ya da sonuç iddiası girmez.
const tr: Service[] = [
  {
    id: "ai",
    slug: "yapay-zeka-ve-rag",
    tag: "AI",
    example: "univercity",
    flow: "rag-belge-asistani",
    scenario: {
      title: "Cevabı belgede olan sorular",
      today: "İzin, masraf, iade: aynı sorular her hafta aynı iki kişiye geliyor. Cevap bir belgede yazıyor ama hangisinde olduğunu bulmak zaman alıyor.",
      after: "Ekip soruyu yazıyor, yanıt ilgili belgeden geliyor ve yanında kaynağı duruyor. Belgede yoksa asistan bilmediğini söylüyor.",
      note: "Ekibin sorularının kendi belgelerimizden yanıtlanmasını istiyorum.",
    },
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
    scenario: {
      title: "Her hafta elle hazırlanan rapor",
      today: "Her pazartesi biri üç ayrı yerden sayıları toplayıp tabloya yapıştırıyor, sonra ekibe gönderiyor. O kişi izindeyse rapor da çıkmıyor.",
      after: "Akış sayıları kendisi topluyor, raporu hazırlayıp ekibe gönderiyor. Bir adım takılırsa yeniden deniyor, olmazsa sana haber veriyor.",
      note: "Elle hazırladığımız raporun kendiliğinden çıkmasını istiyorum.",
    },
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
    example: "universite-bilgi-sistemi",
    flow: "web-uygulamasi",
    scenario: {
      title: "Tablodan panele",
      today: "Siparişler bir tabloda duruyor ama herkeste ayrı bir kopyası var, hangisinin güncel olduğu belli değil. Tabloyu açan her şeyi görüyor.",
      after: "Herkes kendi hesabıyla giriyor ve yalnızca kendi işini görüyor. Kayıtlar tek yerde duruyor, herkes aynı güncel listeye bakıyor.",
      note: "Tabloda yürüttüğümüz işi bir panele taşımak istiyorum.",
    },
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
    scenario: {
      title: "Başkasının faturasını açabilmek",
      today: "Müşteri kendi faturasına bakıyor. Adresteki numarayı değiştirince başkasının faturası da açılıyor ve bunu henüz kimse fark etmemiş.",
      after: "Elinde önem sırasına konmuş bir liste oluyor: hangi kayıt kime açık, nasıl kapatılır. Önce neyi düzelteceğin belli.",
      note: "Sistemimizde kimin neyi görebildiğini kontrol ettirmek istiyorum.",
    },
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

const english: Record<string, Pick<Service, "slug" | "title" | "question" | "description" | "signs" | "scope" | "needs" | "scenario">> = {
  ai: {
    slug: "ai-and-rag",
    scenario: {
      title: "Questions already answered in a document",
      today: "Leave, expenses, refunds: the same questions reach the same two people every week. The answer is written down somewhere, but finding the right document takes time.",
      after: "The team types the question, and the answer comes from the right document with its source next to it. If it is not in the documents, the assistant says it does not know.",
      note: "I'd like our team's questions to be answered from our own documents.",
    },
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
    scenario: {
      title: "The report someone builds by hand every week",
      today: "Every Monday someone collects numbers from three places, pastes them into a spreadsheet and sends it to the team. When that person is away, there is no report.",
      after: "The workflow collects the numbers, prepares the report and sends it to the team. If a step gets stuck it tries again, and if that fails it lets you know.",
      note: "I'd like a report we now prepare by hand to be produced automatically.",
    },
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
    scenario: {
      title: "From a spreadsheet to a web app",
      today: "Orders live in a spreadsheet, but everyone has their own copy and nobody is sure which one is current. Whoever opens it can see everything.",
      after: "Everyone signs in with their own account and sees only their own work. Records live in one place, so everyone works from the same up-to-date list.",
      note: "I'd like to move work we run in a spreadsheet to a web app.",
    },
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
    scenario: {
      title: "Opening someone else's invoice",
      today: "A customer looks at their own invoice. Changing the number in the address opens someone else's, and nobody has noticed yet.",
      after: "You get a list in order of importance: which record is open to whom, and how to close it. You know what to fix first.",
      note: "I'd like to have someone check who can see what in our system.",
    },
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
