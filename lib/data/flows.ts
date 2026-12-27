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
  /** Akışın tek cümlelik anlatımı */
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
      label: "Trafik kayıtları ölçeklenip 10 kayıtlık dizilere ayrılır, evrişim ve LSTM katmanlarından geçip normal veya saldırı olarak sınıflanır.",
      continues: true,
      lanes: [
        { title: "Önce veri hazırlanır", steps: [step("Trafik kayıtları", "CICIDS2017"), step("Ölçekleme", "sayısal özellikler"), step("Dizilere ayırma", "10 kayıtlık pencereler")] },
        { title: "Sonra model sınıflandırır", steps: [step("Evrişim katmanı", "komşu kayıtlardaki örüntü"), key("LSTM katmanı", "kayıtların sırası"), step("Normal mi, saldırı mı", "ikili sınıflandırma")] },
      ],
    },
    en: {
      label: "Traffic records are scaled and cut into sequences of ten, pass through convolution and LSTM layers and are classified as normal or attack.",
      continues: true,
      lanes: [
        { title: "First the data is prepared", steps: [step("Traffic records", "CICIDS2017"), step("Scaling", "numeric features"), step("Sequencing", "windows of 10")] },
        { title: "Then the model classifies it", steps: [step("Convolution layer", "patterns in nearby records"), key("LSTM layer", "order of records"), step("Normal or attack", "binary classification")] },
      ],
    },
  },
  carbontrace: {
    tr: {
      label: "Emisyon verisi girilir, karbon fiyatı ve yıllık oranla maliyet tahmin edilir, PDF rapor alınır; ayrı kolda mevzuat PDF'leri vektör dizinine eklenip sorular yanıtlanır.",
      lanes: [
        { title: "Maliyet ve rapor", steps: [step("Emisyon verisi", "ekip ve tedarikçiler"), key("Maliyet tahmini", "emisyon × fiyat × oran"), step("PDF rapor", "indirilebilir çıktı")] },
        { title: "Mevzuat yardımcısı", steps: [step("Mevzuat PDF'leri", "yönetici yükler"), step("Vektör dizini", "FAISS"), key("Soruya yanıt", "dil modeli")] },
      ],
    },
    en: {
      label: "Emission data is entered, cost is estimated from the carbon price and yearly rate and exported as PDF; separately, regulation PDFs are indexed and questions answered.",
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
      label: "Sayfalar yayın öncesi HTML olarak üretilir; form gönderimi sunucusuz fonksiyonda doğrulanır ve yapılandırılmışsa kaydedilip e-postayla bildirilir.",
      lanes: [
        { title: "Yayın öncesi", steps: [step("React sayfaları", "Türkçe ve İngilizce"), key("Ön üretim", "her adres için HTML"), step("Statik dosyalar", "sitemap ve robots ile")] },
        { title: "Ziyaretçi formu", steps: [step("Bülten ve başvuru formu", "tarayıcıda doğrulama"), key("Sunucusuz fonksiyon", "sunucuda doğrulama"), step("Kayıt ve e-posta", "yapılandırılmışsa")] },
      ],
    },
    en: {
      label: "Pages are generated as HTML before release; a form submission is validated in a serverless function and, if configured, stored and emailed.",
      lanes: [
        { title: "Before release", steps: [step("React pages", "Turkish and English"), key("Prerendering", "HTML for every URL"), step("Static files", "with sitemap and robots")] },
        { title: "Visitor form", steps: [step("Newsletter and application forms", "browser validation"), key("Serverless function", "server validation"), step("Storage and email", "if configured")] },
      ],
    },
  },
  "universite-bilgi-sistemi": {
    tr: {
      label: "React arayüzü Express API ile konuşur, anlık mesajlar aynı sunucudaki Socket.io bağlantısından gelir, veri MongoDB'de tutulur; önbellek, kuyruk ve arama ayrı servislerdedir.",
      lanes: [
        { title: "İstek yolu", steps: [step("React arayüzü", "öğrenci, akademisyen, yönetici"), key("Express API", "kimlik ve yetki kontrolü, Socket.io"), step("MongoDB", "kalıcı veri")] },
        { title: "Yardımcı servisler", unordered: true, steps: [step("Redis", "önbellek"), step("RabbitMQ", "kuyruk"), step("MeiliSearch", "arama")] },
      ],
    },
    en: {
      label: "The React interface talks to the Express API, live messages use a Socket.io connection on the same server, data lives in MongoDB; cache, queue and search are separate services.",
      lanes: [
        { title: "Request path", steps: [step("React interface", "students, faculty, administrators"), key("Express API", "sign-in and permission checks, Socket.io"), step("MongoDB", "persistent data")] },
        { title: "Supporting services", unordered: true, steps: [step("Redis", "cache"), step("RabbitMQ", "queue"), step("MeiliSearch", "search")] },
      ],
    },
  },
  portfolyo: {
    tr: {
      label: "Projeler ve yazılar iki dilde dosya olarak yazılır, her gönderimde testler, erişilebilirlik ve hız denetimi çalışır; site Vercel'de yayınlanır; canlı site düzenli olarak yoklanır.",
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
      label: "Projects and posts are written as files in two languages; every push runs tests, accessibility and speed checks; the site is published on Vercel; the live site is checked regularly.",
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
      label: "Belgeler parçalara ayrılır ve anlamına göre aranabilir hâle getirilir; soru gelince en yakın parçalar bulunur, yanıt yalnızca onlardan ve kaynağıyla yazılır.",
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
      label: "Documents are split into chunks and made searchable by meaning; when a question comes in, the closest chunks are found and the answer is written only from them, with sources.",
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
      label: "Bir tetikleyiciyle başlar, adımlar bilgiyi alıp düzenler ve başka araca yazar, sonuç bir kayıt ya da mesajdır; sessizce bozulmasın diye hata olunca haber verir, geçici hatada yeniden dener ve her çalışmanın kaydını tutar.",
      lanes: [
        { title: "Akış", steps: [step("Tetikleyici", "form, saat, e-posta"), key("Adımlar", "al, düzenle, yaz"), step("Sonuç", "yeni satır, ekibe mesaj")] },
        { title: "Sessizce bozulmasın", unordered: true, steps: [step("Haber verir", "hata olunca"), step("Yeniden dener", "geçici hatalarda"), step("Kayıt tutar", "her çalışmada")] },
      ],
    },
    en: {
      label: "It starts with a trigger, the steps take the information, tidy it and write it to another tool, and the result is a record or a message; so it does not fail silently, it notifies on errors, retries temporary ones and logs every run.",
      lanes: [
        { title: "Workflow", steps: [step("Trigger", "form, time, email"), key("Steps", "take, tidy, write"), step("Result", "new row, team message")] },
        { title: "So it does not fail silently", unordered: true, steps: [step("Notifies", "on errors"), step("Retries", "on temporary errors"), step("Keeps a log", "every run")] },
      ],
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
  label: string;
  parts: string[];
  center: FlowStep;
  outside: FlowStep[];
}

export const hubs: Record<string, Record<Locale, Hub>> = {
  "axiar-one": {
    tr: {
      label: "Beş modül tek uygulamada birleşir; uygulama MongoDB veritabanını kullanır, tekrar eden işler n8n ve webhook ile bağlanır.",
      parts: ["Müşteri", "Stok", "Finans", "İnsan kaynakları", "Proje"],
      center: step("Tek uygulama", "React ve Express"),
      outside: [step("MongoDB", "veritabanı"), step("n8n ve webhook", "tekrar eden işler")],
    },
    en: {
      label: "Five modules come together in one application; it stores data in MongoDB, and repetitive work is connected through n8n and webhooks.",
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
