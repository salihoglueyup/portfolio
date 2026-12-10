import type { Profile } from "../types";

export const profile: Profile = {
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
