import { metin, type Donem, type Donemli } from "../donem";
import type { Locale } from "../i18n";
import { processByLocale } from "./process";
import { profiles } from "./profile";
import { servicesByLocale } from "./services";

interface Question {
  question: string;
  answer: string;
}

/** Müşterinin işe başlamadan sorduğu sorular; hizmet sayfalarında da durur. Yanıtlar Eyüp'ün kendi cevabı: değiştirmeden önce sor. */
const CLIENT: Record<Locale, { question: string; answer: Donemli }[]> = {
  tr: [
    { question: "İlk görüşme ücretli mi?", answer: "Hayır. Önce derdini dinler, bana uygun bir iş olup olmadığını söylerim." },
    { question: "Fiyatı nasıl belirliyorsun?", answer: "İşe göre değişiyor. Kapsamı belli işe sabit fiyat veririm, ucu açık işte harcadığım süreye göre ücret alırım. Ödemenin yarısını genelde işe başlarken, kalanını teslimde alırım." },
    { question: "Küçük işler için de yazabilir miyim?", answer: {
      once: "Evet. Tek bir form, küçük bir düzeltme ya da tek bir otomasyon için de yazabilirsin. Şubat 2027'de askere gidene kadar kısa projelere açığım, sonra 2028'e kadar yeni iş alamayacağım.",
      askerde: "Şu an askerdeyim, 2028'e kadar yeni iş alamıyorum. 2028 için yazabilirsin; tek bir form, küçük bir düzeltme ya da tek bir otomasyon da olur.",
      sonra: "Evet. Tek bir form, küçük bir düzeltme ya da tek bir otomasyon için de yazabilirsin. Ne zaman başlayabileceğimi yanıtımda söylerim.",
    } },
    { question: "Kod ve hesaplar kimin oluyor?", answer: "Senin. İş bitince kod, alan adı ve hesaplar sende kalır." },
    { question: "Yayından sonra bir şey bozulursa?", answer: {
      once: "Bana yaz, bakarım. Teslimden sonra da destek veriyorum. Şubat 2027 ile 2028 arasında askerde olacağım için o dönemde yanıtım gecikebilir.",
      askerde: "Bana yaz, bakarım. Teslimden sonra da destek veriyorum. Şu an askerde olduğum için yanıtım gecikebilir.",
      sonra: "Bana yaz, bakarım. Teslimden sonra da destek veriyorum. Yanıtım biraz gecikebilir.",
    } },
    { question: "Fatura kesiyor musun?", answer: "Evet, fatura kesebiliyorum." },
  ],
  en: [
    { question: "Is the first conversation paid?", answer: "No. I listen to the problem first and tell you whether it is a good fit for me." },
    { question: "How do you set the price?", answer: "It depends on the work. If the scope is clear, I give a fixed price; if it is open-ended, I charge for the time I spend. I usually take half of the payment at the start and the rest at handover." },
    { question: "Can I write to you about a small job?", answer: {
      once: "Yes. A single form, a small fix or one automation is fine. I'm open to short projects until I start my military service in February 2027. After that I can't take on new work until 2028.",
      askerde: "I'm doing my military service now and can't take on new work until 2028. You can write to me about work in 2028, even if it is a single form, a small fix or one automation.",
      sonra: "Yes. A single form, a small fix or one automation is fine. In my reply I'll tell you when I can start.",
    } },
    { question: "Who owns the code and the accounts?", answer: "You do. When the work is done, the code, the domain and the accounts stay with you." },
    { question: "What if something breaks after launch?", answer: {
      once: "Write to me and I'll look into it. I also provide support after handover. I'll be doing my military service between February 2027 and 2028, so my reply may take longer in that period.",
      askerde: "Write to me and I'll look into it. I also provide support after handover. I'm doing my military service now, so my reply may take longer.",
      sonra: "Write to me and I'll look into it. I also provide support after handover. My reply may take a little longer.",
    } },
    { question: "Do you issue invoices?", answer: "Yes, I can issue an invoice." },
  ],
};

export const clientFaq = (locale: Locale, donem: Donem): Question[] => CLIENT[locale].map(({ question, answer }) => ({ question, answer: metin(answer, donem) }));

// Ziyaretçinin ve yapay zekâ aramalarının sorduğu sorular.
// Yanıtlar tek başına okununca anlaşılmalı; rakam veya süre sözü yazma.
export function allFaq(locale: Locale, donem: Donem): Question[] {
  const [first, price, ...rest] = clientFaq(locale, donem);
  const profile = profiles[locale];
  // Cümle içinde küçük harfle başlar; RAG gibi kısaltmalar olduğu gibi kalır.
  const names = (list: { title: string }[]) => list.map((i) => i.title.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLocaleLowerCase(locale))).join(", ");
  const services = servicesByLocale[locale];
  const steps = processByLocale[locale];
  const stack = profile.featuredSkills.join(", ");

  if (locale === "en") {
    return [
      {
        question: "I'm not technical. Can I still write to you?",
        answer: "Yes. Tell me how you do the work today and what you would like to change; that is enough to start.",
      },
      first,
      price,
      {
        question: "How does a project run?",
        answer: `In ${steps.length} steps: ${names(steps)}. At the start we put in writing what will and will not be done.`,
      },
      { question: "What do I have at the end?", answer: "A live system and usage notes. You also see working versions along the way." },
      ...rest,
      {
        question: "What is RAG and when is it useful?",
        answer:
          "RAG (retrieval-augmented generation) means a language model searches your documents before it answers. It is useful when answers must rest on your own information and show where they came from.",
      },
      { question: "What do you work on?", answer: `Four areas: ${names(services)}.` },
      {
        question: `Who is ${profile.name}?`,
        answer: `${profile.name} is an AI systems analyst and full-stack developer based in Istanbul, with a degree in Management Information Systems from Istanbul Aydın University.`,
      },
      { question: "Which technologies do you use?", answer: `Mainly ${stack}.` },
      { question: "How can I reach you?", answer: `Send an email to ${profile.email} or write on LinkedIn.` },
    ];
  }

  return [
    {
      question: "Teknik bilgim yok, yine de yazabilir miyim?",
      answer: "Evet. Bugün işi nasıl yaptığını ve neyin değişmesini istediğini yazman yeter.",
    },
    first,
    price,
    {
      question: "Bir proje nasıl ilerliyor?",
      answer: `${steps.length} adımda: ${names(steps)}. Ne yapacağımızı ve ne yapmayacağımızı işin başında yazıya dökeriz.`,
    },
    { question: "İşin sonunda elimde ne kalıyor?", answer: "Yayında bir sistem ve kullanım notu. Arada çalışan sürümleri de görürsün." },
    ...rest,
    {
      question: "RAG nedir, ne zaman işe yarar?",
      answer:
        "RAG (retrieval-augmented generation), bir dil modelinin yanıt vermeden önce senin belgelerinde arama yapmasıdır. Yanıtın kendi belgelerine dayanması ve kaynağını göstermesi gerektiğinde işe yarar.",
    },
    { question: "Hangi konularda çalışıyorsun?", answer: `Dört alanda çalışıyorum: ${names(services)}.` },
    {
      question: `${profile.name} kimdir?`,
      answer: `${profile.name}, İstanbul'da yaşayan bir yapay zekâ sistem analisti ve full-stack developer'dır. İstanbul Aydın Üniversitesi Yönetim Bilişim Sistemleri mezunudur.`,
    },
    { question: "Hangi teknolojileri kullanıyorsun?", answer: `En çok şunları: ${stack}.` },
    { question: "Sana nasıl ulaşabilirim?", answer: `${profile.email} adresine e-posta at ya da LinkedIn'den yaz.` },
  ];
}

/** Ana sayfada duran sorular: yazmadan önce akla gelenler. Bir kısmı hizmet sayfalarında da var. */
const HOME: Record<Locale, string[]> = {
  tr: ["Teknik bilgim yok, yine de yazabilir miyim?", "İlk görüşme ücretli mi?", "Fiyatı nasıl belirliyorsun?", "İşin sonunda elimde ne kalıyor?", "Kod ve hesaplar kimin oluyor?", "Yayından sonra bir şey bozulursa?"],
  en: ["I'm not technical. Can I still write to you?", "Is the first conversation paid?", "How do you set the price?", "What do I have at the end?", "Who owns the code and the accounts?", "What if something breaks after launch?"],
};
export const homeFaq = (locale: Locale, donem: Donem) => allFaq(locale, donem).filter(({ question }) => HOME[locale].includes(question));
/** Kalanlar Hizmetler sayfasında */
export const servicesFaq = (locale: Locale, donem: Donem) => allFaq(locale, donem).filter(({ question }) => !HOME[locale].includes(question));
