import type { Locale } from "../i18n";

// Proje akışları. Sayfadaki çizim (components/ui/Akis.tsx) ve düz metin sürümü (lib/llms.ts) aynı veriyi kullanır.

export interface FlowStep {
  name: string;
  detail: string;
  /** Şeritte işin asıl yapıldığı adım; şerit başına en fazla bir tane */
  key?: boolean;
}

export interface FlowLane {
  title?: string;
  steps: FlowStep[];
  /** Adımlar sıra değil, yan yana duran parçalar: ok ve numara konmaz */
  unordered?: boolean;
}

export interface Flow {
  /** Çizimin altında görünen kısa anlatım; adımlar zaten çizimde yazdığı için onları tekrarlamaz */
  label: string;
  lanes: FlowLane[];
  /** İkinci şerit birincinin devamı; numaralar sürer */
  continues?: boolean;
}

const step = (name: string, detail: string): FlowStep => ({ name, detail });
const key = (name: string, detail: string): FlowStep => ({ name, detail, key: true });

export const flows: Record<string, Record<Locale, Flow>> = {
  "cyberguard-ai": {
    tr: {
      label: "Trafik kayıtları dizilere ayrılır, model her diziyi normal ya da saldırı diye sınıflandırır.",
      continues: true,
      lanes: [
        { title: "Önce veri hazırlanır", steps: [step("Trafik kayıtları", "CICIDS2017"), step("Ölçekleme", "sayısal özellikler"), step("Dizilere ayırma", "10 kayıtlık pencereler")] },
        { title: "Sonra model sınıflandırır", steps: [step("Evrişim katmanı", "komşu kayıtlardaki örüntü"), key("LSTM katmanı", "kayıtların sırası"), step("Normal mi, saldırı mı", "ikili sınıflandırma")] },
      ],
    },
    en: {
      label: "Traffic records are cut into sequences and the model classifies each one as normal or attack.",
      continues: true,
      lanes: [
        { title: "First the data is prepared", steps: [step("Traffic records", "CICIDS2017"), step("Scaling", "numeric features"), step("Sequencing", "windows of 10")] },
        { title: "Then the model classifies it", steps: [step("Convolution layer", "patterns in nearby records"), key("LSTM layer", "order of records"), step("Normal or attack", "binary classification")] },
      ],
    },
  },
  carbontrace: {
    tr: {
      label: "Bir kolda emisyon verisinden maliyet tahmini ve rapor çıkar, öbüründe mevzuat soruları yanıtlanır.",
      lanes: [
        { title: "Maliyet ve rapor", steps: [step("Emisyon verisi", "ekip ve tedarikçiler"), key("Maliyet tahmini", "emisyon × fiyat × oran"), step("PDF rapor", "indirilebilir çıktı")] },
        { title: "Mevzuat yardımcısı", steps: [step("Mevzuat PDF'leri", "yönetici yükler"), step("Vektör dizini", "FAISS"), key("Soruya yanıt", "dil modeli")] },
      ],
    },
    en: {
      label: "One branch turns emission data into a cost estimate and a report, the other answers questions about regulation.",
      lanes: [
        { title: "Cost and report", steps: [step("Emission data", "team and suppliers"), key("Cost estimate", "emissions × price × rate"), step("PDF report", "downloadable")] },
        { title: "Regulation assistant", steps: [step("Regulation PDFs", "uploaded by admin"), step("Vector index", "FAISS"), key("Answer", "language model")] },
      ],
    },
  },
  univercity: {
    tr: {
      label: "Veri parçalanıp vektör deposuna yazılır; soru gelince en yakın 5 parça bulunur ve Gemini yalnızca bunlardan yanıt yazar.",
      lanes: [
        { title: "Hazırlık (açılışta)", steps: [step("Örnek veri", "2.292 kayıt"), step("Parçalara bölme", "3 cümle, 1 örtüşme"), step("Gömme modeli", "Türkçe, parça başına bir vektör"), step("Vektör deposu", "bellekte (Haystack)")] },
        { title: "Her soruda", steps: [step("Kullanıcının sorusu", "sohbet ekranı"), step("Soru vektörü", "aynı gömme modeli"), key("En yakın 5 parça", "benzerlik araması"), step("Gemini yanıt yazar", "kaynak göstererek")] },
      ],
    },
    en: {
      label: "Data is split and written to a vector store; for each question the five closest parts are found and Gemini answers only from them.",
      lanes: [
        { title: "Setup (at start)", steps: [step("Sample data", "2,292 records"), step("Splitting", "3 sentences, 1 overlap"), step("Embedding model", "Turkish, one vector per part"), step("Vector store", "in memory (Haystack)")] },
        { title: "For each question", steps: [step("User question", "chat screen"), step("Question vector", "same embedding model"), key("5 closest parts", "similarity search"), step("Gemini answers", "with sources")] },
      ],
    },
  },
  "ecozyon-tech": {
    tr: {
      label: "Sayfalar yayından önce HTML olarak üretilir, form gönderimleri sunucuda doğrulanır.",
      lanes: [
        { title: "Yayın öncesi", steps: [step("React sayfaları", "Türkçe ve İngilizce"), key("Ön üretim", "her adres için HTML"), step("Statik dosyalar", "sitemap ve robots ile")] },
        { title: "Ziyaretçi formu", steps: [step("Bülten ve başvuru formu", "tarayıcıda doğrulama"), key("Sunucusuz fonksiyon", "sunucuda doğrulama"), step("Kayıt ve e-posta", "yapılandırılmışsa")] },
      ],
    },
    en: {
      label: "Pages are generated as HTML before release; form submissions are validated on the server.",
      lanes: [
        { title: "Before release", steps: [step("React pages", "Turkish and English"), key("Prerendering", "HTML for every URL"), step("Static files", "with sitemap and robots")] },
        { title: "Visitor form", steps: [step("Newsletter and application forms", "browser validation"), key("Serverless function", "server validation"), step("Storage and email", "if configured")] },
      ],
    },
  },
  "universite-bilgi-sistemi": {
    tr: {
      label: "İstekler API'de kimlik kontrolünden, gerekirse yetki kontrolünden geçer; önbellek, kuyruk ve arama ayrı servislerdedir.",
      lanes: [
        { title: "İstek yolu", steps: [step("React arayüzü", "öğrenci, akademisyen, yönetici"), key("Express API", "kimlik ve yetki kontrolü, Socket.io"), step("MongoDB", "kalıcı veri")] },
        { title: "Yardımcı servisler", unordered: true, steps: [step("Redis", "önbellek"), step("RabbitMQ", "kuyruk"), step("MeiliSearch", "arama")] },
      ],
    },
    en: {
      label: "Requests pass a sign-in check in the API, and a permission check where needed; cache, queue and search are separate services.",
      lanes: [
        { title: "Request path", steps: [step("React interface", "students, faculty, administrators"), key("Express API", "sign-in and permission checks, Socket.io"), step("MongoDB", "persistent data")] },
        { title: "Supporting services", unordered: true, steps: [step("Redis", "cache"), step("RabbitMQ", "queue"), step("MeiliSearch", "search")] },
      ],
    },
  },
  portfolyo: {
    tr: {
      label: "İçerik dosyaları her gönderimde denetlenir, site yayınlanır, canlı hâli düzenli olarak yoklanır.",
      lanes: [
        {
          steps: [
            step("İçerik", "MDX dosyaları, iki dil"),
            key("Kontroller", "test, erişilebilirlik, hız"),
            step("Yayın", "Vercel"),
            step("Canlı izleme", "günlük, 4 saatte bir, haftalık"),
          ],
        },
      ],
    },
    en: {
      label: "Content files are checked on every push, the site is published, and the live version is checked regularly.",
      lanes: [
        {
          steps: [
            step("Content", "MDX files, two languages"),
            key("Checks", "tests, accessibility, speed"),
            step("Live", "Vercel"),
            step("Monitoring", "daily, every 4 hours, weekly"),
          ],
        },
      ],
    },
  },
  // Yazılardaki akışlar: anahtar yazının dosya adıdır.
  "rag-belge-asistani": {
    tr: {
      label: "Yanıt, belgelerin soruya en yakın parçalarından yazılır ve kaynağını gösterir.",
      lanes: [
        {
          steps: [
            step("Parçala", "belge ve bölüm bilgisiyle"),
            step("Aranabilir yap", "anlam vektörü"),
            step("En yakınları getir", "soruya göre"),
            key("Kaynakla yanıtla", "bilgi yoksa söyler"),
          ],
        },
      ],
    },
    en: {
      label: "The answer is written from the parts of the documents closest to the question and shows its sources.",
      lanes: [
        {
          steps: [
            step("Split", "with document and section"),
            step("Make searchable", "embedding"),
            step("Fetch the closest", "for the question"),
            key("Answer with sources", "says when it does not know"),
          ],
        },
      ],
    },
  },
  "kucuk-isletmede-otomasyon": {
    tr: {
      label: "Bir olay akışı başlatır, adımlar bilgiyi taşır; bir şey bozulursa akış bunu haber verir.",
      lanes: [
        { title: "Akış", steps: [step("Tetikleyici", "form, saat, e-posta"), key("Adımlar", "al, düzenle, yaz"), step("Sonuç", "yeni satır, ekibe mesaj")] },
        { title: "Sessizce bozulmasın", unordered: true, steps: [step("Haber verir", "hata olunca"), step("Yeniden dener", "geçici hatalarda"), step("Kayıt tutar", "her çalışmada")] },
      ],
    },
    en: {
      label: "An event starts the workflow, the steps move the information, and it tells you when something breaks.",
      lanes: [
        { title: "Workflow", steps: [step("Trigger", "form, time, email"), key("Steps", "take, tidy, write"), step("Result", "new row, team message")] },
        { title: "So it does not fail silently", unordered: true, steps: [step("Notifies", "on errors"), step("Retries", "on temporary errors"), step("Keeps a log", "every run")] },
      ],
    },
  },
  // Hizmet sayfalarındaki örnek akışlar: hangi hizmette durduğu lib/data/services.ts içinde (`flow`).
  "web-uygulamasi": {
    tr: {
      label: "Herkes kendi hesabıyla girer ve yalnızca rolüne açık olan ekranları görür; kayıtlar tek yerde durur.",
      lanes: [{ steps: [step("Giriş", "kişiye özel hesap"), step("Rol", "kim neyi yapabilir"), key("Ekran", "o role açık olan işler"), step("Veritabanı", "herkes için tek kayıt")] }],
    },
    en: {
      label: "Everyone signs in with their own account and sees only the screens open to their role; records live in one place.",
      lanes: [{ steps: [step("Sign-in", "one account per person"), step("Role", "who can do what"), key("Screen", "the tasks open to that role"), step("Database", "one record for everyone")] }],
    },
  },
  "yetki-kontrolu": {
    tr: {
      label: "Giriş yapmış olmak yetmez: sunucu her istekte kaydın o kişiye açık olup olmadığına da bakar.",
      lanes: [{ steps: [step("İstek gelir", "örneğin bir faturayı açma"), step("Kim soruyor?", "oturum kontrolü"), key("Bu kayıt ona açık mı?", "yetki kontrolü"), step("Yanıt ya da ret", "karar sunucuda")] }],
    },
    en: {
      label: "Being signed in is not enough: on every request the server also checks whether that person may see the record.",
      lanes: [{ steps: [step("A request arrives", "opening an invoice, say"), step("Who is asking?", "session check"), key("May they see this record?", "permission check"), step("Answer or refusal", "decided on the server")] }],
    },
  },
};

/** Akış tanımlı değilse build durur; boş çizim yayınlanmaz. */
export function getFlow(project: string, locale: Locale): Flow {
  const flow = flows[project]?.[locale];
  if (!flow) throw new Error(`lib/data/flows.ts: "${project}" (${locale}) akışı yok`);
  return flow;
}

/** Akışın düz metin hâli (.md sürümleri ve llms-full.txt) */
export function flowText(project: string, locale: Locale) {
  const { label, lanes, continues } = getFlow(project, locale);
  const line = (lane: FlowLane) => lane.steps.map((s) => `${s.name} (${s.detail})`).join(lane.unordered ? "; " : " → ");
  if (continues) return `${label}\n\n- ${lanes.map(line).join(" → ")}`;
  return [label, "", ...lanes.map((lane) => `- ${lane.title ? `${lane.title}: ` : ""}${line(lane)}`)].join("\n");
}

/** Birçok parçanın tek uygulamada birleştiği projeler (components/ui/Merkez.tsx) */
export interface Hub {
  /** Çizimin altında görünen kısa anlatım */
  label: string;
  parts: string[];
  center: FlowStep;
  outside: FlowStep[];
}

export const hubs: Record<string, Record<Locale, Hub>> = {
  "axiar-one": {
    tr: {
      label: "Beş modül tek uygulamada ve tek veritabanında birleşir; tekrar eden işler dışarıya n8n ile bağlanır.",
      parts: ["Müşteri", "Stok", "Finans", "İnsan kaynakları", "Proje"],
      center: step("Tek uygulama", "React ve Express"),
      outside: [step("MongoDB", "veritabanı"), step("n8n ve webhook", "tekrar eden işler")],
    },
    en: {
      label: "Five modules come together in one application and one database; repetitive work is connected through n8n.",
      parts: ["Customers", "Stock", "Finance", "HR", "Projects"],
      center: step("One application", "React and Express"),
      outside: [step("MongoDB", "database"), step("n8n and webhooks", "repetitive work")],
    },
  },
};

export function getHub(project: string, locale: Locale): Hub {
  const hub = hubs[project]?.[locale];
  if (!hub) throw new Error(`lib/data/flows.ts: "${project}" (${locale}) şeması yok`);
  return hub;
}
