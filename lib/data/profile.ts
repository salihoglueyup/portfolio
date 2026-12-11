import type { Locale } from "../i18n";
import type { Profile } from "../types";

const tr: Profile = {
  name: "Eyüp Zeki Salihoğlu",
  title: "Yapay Zekâ Sistem Analisti · Full-Stack Developer",
  headline: "Yapay zekâyla çalışan sistemler kuruyorum.",
  intro:
    "Otomasyon, web uygulamaları ve güvenliği bir araya getirip işinizi kolaylaştıran çözümleri uçtan uca kuruyorum.",
  tagline: "Otomasyon, web uygulamaları ve güvenlik: sorundan yayına kadar uçtan uca.",
  about: [
    "Yönetim Bilişim Sistemleri mezunuyum. Yapay zekâ, veri, bilgi teknolojileri ve güvenlik alanlarında stajlar yaptım; AFAD'da gönüllü ekip liderliği yapıyorum.",
    "Bir işe teknolojiden değil sorundan başlarım: önce neyin zaman kaybettirdiğini anlar, sonra ona yetecek kadar sistem kurarım.",
  ],
  location: "İstanbul, Türkiye",
  email: "eyupzekisalihoglu@gmail.com",
  github: "https://github.com/salihoglueyup",
  linkedin: "https://linkedin.com/in/eyupzekisalihoglu",
  siteUrl: "https://salihoglueyup.vercel.app",
  featuredSkills: ["TypeScript", "React", "Next.js", "Python", "FastAPI", "PostgreSQL", "LangChain / RAG", "Docker"],
  skillGroups: [
    { title: "Arayüz", items: ["TypeScript", "React", "Next.js"] },
    { title: "Sunucu", items: ["Node.js", "Python", "FastAPI"] },
    { title: "Veri ve yapay zekâ", items: ["PostgreSQL", "Redis", "LangChain / RAG"] },
    { title: "Altyapı", items: ["Docker", "Linux", "Git"] },
  ],
};

const en: Profile = {
  ...tr,
  title: "AI Systems Analyst & Full-Stack Developer",
  headline: "I build systems that run on AI.",
  intro: "I combine automation, web applications and security, and build solutions end to end that make your work easier.",
  tagline: "Automation, web applications and security: from the problem to production.",
  about: [
    "I hold a degree in Management Information Systems. I have interned in AI, data, IT and security, and I volunteer as a team leader at AFAD, Türkiye's disaster and emergency authority.",
    "I start from the problem rather than the technology: first I find what wastes time, then I build just enough system to fix it.",
  ],
  location: "Istanbul, Türkiye",
  skillGroups: [
    { title: "Frontend", items: ["TypeScript", "React", "Next.js"] },
    { title: "Backend", items: ["Node.js", "Python", "FastAPI"] },
    { title: "Data and AI", items: ["PostgreSQL", "Redis", "LangChain / RAG"] },
    { title: "Infrastructure", items: ["Docker", "Linux", "Git"] },
  ],
};

export const profiles: Record<Locale, Profile> = { tr, en };
export const profile = tr;
