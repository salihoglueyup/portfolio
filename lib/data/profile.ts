import type { Locale } from "../i18n";
import type { Profile } from "../types";

const tr: Profile = {
  name: "Eyüp Zeki Salihoğlu",
  title: "Yapay Zekâ Sistem Analisti · Full-Stack Developer",
  roles: ["Yapay Zekâ Sistem Analisti", "Full-Stack Developer"],
  headline: "Yapay zekâyla çalışan sistemler kuruyorum.",
  intro:
    "Otomasyon, web uygulaması ve güvenliği bir araya getirip işini kolaylaştıran sistemleri baştan sona kuruyorum.",
  tagline: "Otomasyon, web uygulamaları ve güvenlik: sorundan yayına kadar uçtan uca.",
  about: [
    "Yönetim Bilişim Sistemleri mezunuyum. Yapay zekâ, veri, bilgi teknolojileri ve güvenlik tarafında stajlar yaptım. AFAD'da da gönüllü bir ekibe liderlik ediyorum.",
    "Bana bir iş anlatıldığında aklıma önce teknoloji gelmez. Seni neyin yorduğunu, zamanını neyin yediğini sorarım. Sonra o derdi çözecek kadarını kurarım, fazlasını değil.",
  ],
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
    { title: "Arayüz", items: ["TypeScript", "React", "Next.js"] },
    { title: "Sunucu", items: ["Node.js", "Express", "Python", "FastAPI"] },
    { title: "Veri ve yapay zekâ", items: ["PostgreSQL", "MongoDB", "Redis", "LangChain / RAG"] },
    { title: "Otomasyon ve altyapı", items: ["n8n", "Docker", "Linux", "Git"] },
  ],
};

const en: Profile = {
  ...tr,
  title: "AI Systems Analyst & Full-Stack Developer",
  roles: ["AI Systems Analyst", "Full-Stack Developer"],
  headline: "I build systems that run on AI.",
  intro: "I combine automation, web applications and security, and build solutions end to end that make your work easier.",
  tagline: "Automation, web applications and security: from the problem to production.",
  about: [
    "I have a degree in Management Information Systems and did internships in AI, data, IT and security. I also lead a volunteer team at AFAD, Türkiye's disaster and emergency authority.",
    "When someone describes a job to me, technology isn't the first thing I think of. I ask what slows you down and where your time goes. Then I build enough to fix that, and no more.",
  ],
  resumeSummary: [
    "I hold a degree in Management Information Systems and have completed internships in AI, data, IT and security. I also lead a volunteer team at AFAD, Türkiye's disaster and emergency authority.",
    "I start from the problem rather than the technology: first I find what wastes time, then I build just enough system to fix it.",
  ],
  location: "Istanbul, Türkiye",
  skillGroups: [
    { title: "Frontend", items: ["TypeScript", "React", "Next.js"] },
    { title: "Backend", items: ["Node.js", "Express", "Python", "FastAPI"] },
    { title: "Data and AI", items: ["PostgreSQL", "MongoDB", "Redis", "LangChain / RAG"] },
    { title: "Automation and infrastructure", items: ["n8n", "Docker", "Linux", "Git"] },
  ],
};

export const profiles: Record<Locale, Profile> = { tr, en };
export const profile = tr;
