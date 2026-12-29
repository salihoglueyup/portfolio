import type { Locale } from "../i18n";
import type { Profile } from "../types";

const WORK_MODE = { tr: "Uzaktan ya da İstanbul Avrupa yakasında hibrit", en: "Remote, or hybrid on the European side of Istanbul" };
const LANGUAGES = { tr: "Türkçe (ana dil), İngilizce (B1)", en: "Turkish (native), English (B1)" };

const tr: Profile = {
  name: "Eyüp Zeki Salihoğlu",
  title: "Yapay Zekâ Sistem Analisti · Full-Stack Developer",
  roles: ["Yapay Zekâ Sistem Analisti", "Full-Stack Developer"],
  headline: "Yapay zekâyla çalışan sistemler kuruyorum.",
  intro:
    "Otomasyonu, web uygulamasını ve güvenliği bir araya getirip günlük işini kolaylaştırıyorum.",
  about: [
    "Yönetim Bilişim Sistemleri mezunuyum. Yapay zekâ, veri, bilgi teknolojileri ve güvenlik tarafında stajlar yaptım. AFAD'da da gönüllü bir ekibe liderlik ediyorum.",
    "Bana bir iş anlatıldığında aklıma önce teknoloji gelmez. Seni neyin yorduğunu, zamanını neyin yediğini sorarım. Sonra o derdi çözecek kadarını kurarım, fazlasını değil.",
  ],
  // Güncellenmese de doğru kalsın diye "bu ay", "şu an" gibi sözler yok. Dönüşte bu satır, `hiring` ve faq.ts'teki destek yanıtı yenilenir.
  availability: "Şubat 2027'de askere gidiyorum. Ondan önce kısa projelere, 2028'den itibaren tam zamanlı işe açığım.",
  hiring: [
    ["Aradığım pozisyonlar", "Yapay zekâ ve otomasyon geliştirici, full-stack geliştirici, veri analisti, sistem ve iş analisti"],
    ["Başlangıç", "2028. Şubat 2027'de askere gidiyorum."],
    ["Çalışma şekli", WORK_MODE.tr],
    ["Diller", LANGUAGES.tr],
  ],
  languages: LANGUAGES.tr,
  workMode: WORK_MODE.tr,
  resumeSummary: [
    "Yönetim Bilişim Sistemleri mezunuyum. Yapay zekâ, veri, bilgi teknolojileri ve güvenlik alanlarında staj yaptım; AFAD'da gönüllü bir ekibe liderlik ediyorum.",
    "Bir işe teknolojiden değil, sorundan başlarım. Önce neyin zaman kaybettirdiğini belirler, sonra ihtiyacı karşılayacak kadar sistem kurarım.",
  ],
  location: "İstanbul, Türkiye",
  email: "eyupzekisalihoglu@gmail.com",
  github: "https://github.com/salihoglueyup",
  linkedin: "https://linkedin.com/in/eyupzekisalihoglu",
  siteUrl: "https://salihoglueyup.vercel.app",
  featuredSkills: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "PostgreSQL", "n8n", "LangChain / RAG", "Docker"],
  skillGroups: [
    { title: "Arayüz", items: ["TypeScript", "JavaScript", "React", "Next.js"] },
    { title: "Sunucu", items: ["Node.js", "Express", "Python", "FastAPI"] },
    { title: "Veri ve yapay zekâ", items: ["SQL", "PostgreSQL", "MongoDB", "Redis", "Power BI", "LangChain / RAG"] },
    { title: "Otomasyon ve altyapı", items: ["n8n", "Docker", "Linux", "Git"] },
  ],
};

const en: Profile = {
  ...tr,
  title: "AI Systems Analyst & Full-Stack Developer",
  roles: ["AI Systems Analyst", "Full-Stack Developer"],
  headline: "I build systems that run on AI.",
  intro: "I bring automation, web applications and security together to make your daily work easier.",
  about: [
    "I have a degree in Management Information Systems and did internships in AI, data, IT and security. I also lead a volunteer team at AFAD, Türkiye's disaster and emergency authority.",
    "When someone describes a job to me, technology isn't the first thing I think of. I ask what slows you down and where your time goes. Then I build enough to fix that, and no more.",
  ],
  availability: "I start my military service in February 2027. Open to short projects before then, and to full-time work from 2028.",
  hiring: [
    ["Roles I'm looking for", "AI and automation developer, full-stack developer, data analyst, systems and business analyst"],
    ["Start", "2028. I start my military service in February 2027."],
    ["Way of working", WORK_MODE.en],
    ["Languages", LANGUAGES.en],
  ],
  languages: LANGUAGES.en,
  workMode: WORK_MODE.en,
  resumeSummary: [
    "I hold a degree in Management Information Systems and have completed internships in AI, data, IT and security. I also lead a volunteer team at AFAD, Türkiye's disaster and emergency authority.",
    "I start from the problem rather than the technology: first I find what wastes time, then I build just enough system to fix it.",
  ],
  location: "Istanbul, Türkiye",
  skillGroups: [
    { title: "Frontend", items: ["TypeScript", "JavaScript", "React", "Next.js"] },
    { title: "Backend", items: ["Node.js", "Express", "Python", "FastAPI"] },
    { title: "Data and AI", items: ["SQL", "PostgreSQL", "MongoDB", "Redis", "Power BI", "LangChain / RAG"] },
    { title: "Automation and infrastructure", items: ["n8n", "Docker", "Linux", "Git"] },
  ],
};

export const profiles: Record<Locale, Profile> = { tr, en };
export const profile = tr;
