// CV'den alınan özet. İç sistem adı, müşteri bilgisi ve güvenlik denetimi ayrıntısı yazma.

import type { Locale } from "../i18n";

/** Özgeçmişin son güncellendiği ay (YYYY-AA). Bilgiler değişince güncelle. */
export const RESUME_UPDATED = "2026-12";

/** `npm run ozgecmis` üretir; bilgiler değişince yenilenmesini lib/ozgecmisPdf.test.ts denetler */
export const RESUME_PDF: Record<Locale, string> = {
  tr: "/ozgecmis/Eyup-Zeki-Salihoglu-Ozgecmis.pdf",
  en: "/ozgecmis/Eyup-Zeki-Salihoglu-Resume.pdf",
};

export interface Entry {
  place: string;
  role: string;
  period: string;
  /** Uzaktan, hibrit ya da ofiste; kurum adının yanında yazar */
  mode?: string;
  summary?: string;
}

export interface Resume {
  experience: Entry[];
  education: Entry[];
  certificates: Entry[];
  volunteering: Entry[];
}

const experience: Entry[] = [
  {
    place: "Metazon",
    role: "Yapay Zekâ Stajyeri",
    period: "Ara 2025 – Mar 2026",
    mode: "hibrit",
    summary: "Metinden ve görselden video üreten akışlar tasarladım. Yerel modelleri (Ollama, ComfyUI) kurdum, n8n ile otomasyona bağladım.",
  },
  {
    place: "Bluesense",
    role: "Yapay Zekâ Mühendisi Stajyeri",
    period: "Eyl 2025 – Kas 2025",
    mode: "uzaktan",
    summary: "Python ile web'den model eğitimi için veri topladım, analize hazır hâle getirdim.",
  },
  {
    place: "Techbros",
    role: "Veri Analizi Stajyeri",
    period: "Tem 2025 – Ağu 2025",
    mode: "uzaktan",
    summary: "Python ve SQL ile veri temizledim ve dönüştürdüm, Power BI'da gösterge panelleri tasarladım.",
  },
  {
    place: "Öztiryakiler Savunma Ekipmanları Sanayi",
    role: "Bilgi Teknolojileri Stajyeri",
    period: "Mar 2025 – Haz 2025",
    mode: "ofiste",
    summary: "Python ile otomasyon betikleri yazdım; SQL veritabanı ve bilgi güvenliği işlerinde görev aldım.",
  },
  {
    place: "İlkay Denizcilik ve İstanbul Aydın Üniversitesi Bilgi İşlem",
    role: "Bilgi Teknolojileri Stajyeri",
    period: "Eki 2024 – Ara 2025",
    mode: "ofiste",
    summary: "Kısa süreli görevlerde BT altyapısı ve kullanıcı desteği sağladım.",
  },
];

const education: Entry[] = [
  { place: "İstanbul Aydın Üniversitesi", role: "Yönetim Bilişim Sistemleri, Lisans", period: "2022 – 2026" },
];

const certificates: Entry[] = [
  { place: "Siber Vatan", role: "Siber Güvenlik Programı: Red Team ve Blue Team", period: "Kas 2025 – Mar 2026" },
  { place: "Anthropic Academy", role: "Yapay zekâ eğitimleri", period: "2026" },
  { place: "Microsoft ve LinkedIn", role: "Career Essentials in Generative AI", period: "2026" },
  { place: "Global AI Hub", role: "Akbank GenAI Bootcamp", period: "2026" },
];

const volunteering: Entry[] = [
  {
    place: "AFAD",
    role: "Gönüllü Ekip Lideri",
    period: "2022 – devam ediyor",
    summary: "15 kişilik müdahale ekibine liderlik ediyorum; saha koordinasyonu, lojistik ve kriz yönetimi.",
  },
  {
    place: "İstanbul Aydın Üniversitesi",
    role: "Sınıf Temsilcisi",
    period: "2024 – 2026",
    summary: "Öğrenci ve akademisyen iletişimini yürüttüm, akademik etkinlikler düzenledim.",
  },
];

const en: Resume = {
  experience: [
    { place: "Metazon", role: "AI Intern", period: "Dec 2025 – Mar 2026", mode: "hybrid", summary: "Designed pipelines that turn text and images into video. Set up local models (Ollama, ComfyUI) and connected them to automation with n8n." },
    { place: "Bluesense", role: "AI Engineer Intern", period: "Sep 2025 – Nov 2025", mode: "remote", summary: "Collected data from the web with Python for model training and prepared it for analysis." },
    { place: "Techbros", role: "Data Analysis Intern", period: "Jul 2025 – Aug 2025", mode: "remote", summary: "Cleaned and transformed data with Python and SQL, and designed dashboards in Power BI." },
    { place: "Öztiryakiler Savunma Ekipmanları Sanayi", role: "IT Intern", period: "Mar 2025 – Jun 2025", mode: "on site", summary: "Wrote automation scripts in Python and worked on SQL database and information security tasks." },
    { place: "İlkay Denizcilik and Istanbul Aydın University IT", role: "IT Intern", period: "Oct 2024 – Dec 2025", mode: "on site", summary: "IT infrastructure and user support in short assignments." },
  ],
  education: [{ place: "Istanbul Aydın University", role: "BSc, Management Information Systems", period: "2022 – 2026" }],
  certificates: [
    { place: "Siber Vatan", role: "Cyber security programme: Red Team and Blue Team", period: "Nov 2025 – Mar 2026" },
    { place: "Anthropic Academy", role: "AI courses", period: "2026" },
    { place: "Microsoft and LinkedIn", role: "Career Essentials in Generative AI", period: "2026" },
    { place: "Global AI Hub", role: "Akbank GenAI Bootcamp", period: "2026" },
  ],
  volunteering: [
    { place: "AFAD", role: "Volunteer Team Leader", period: "2022 – present", summary: "I lead a 15-person response team: field coordination, logistics and crisis management." },
    { place: "Istanbul Aydın University", role: "Class Representative", period: "2024 – 2026", summary: "Handled communication between students and faculty and organised academic events." },
  ],
};

export const resume: Record<Locale, Resume> = { tr: { experience, education, certificates, volunteering }, en };
