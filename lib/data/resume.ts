// CV'den alınan özet. İç sistem adı, müşteri bilgisi ve güvenlik denetimi ayrıntısı yazma.

export interface Entry {
  place: string;
  role: string;
  period: string;
  summary?: string;
}

export const experience: Entry[] = [
  {
    place: "Metazon",
    role: "Yapay Zekâ Stajyeri",
    period: "Ara 2025 – Mar 2026",
    summary: "Üretken yapay zekâ ile içerik üretim akışları ve otomasyon entegrasyonları üzerinde çalıştım.",
  },
  {
    place: "Bluesense",
    role: "Yapay Zekâ Mühendisi Stajyeri",
    period: "Eyl 2025 – Kas 2025",
    summary: "Model eğitimi için veri toplama ve ön işleme yaptım.",
  },
  {
    place: "Techbros",
    role: "Veri Analizi Stajyeri",
    period: "Tem 2025 – Ağu 2025",
    summary: "Veri temizleme, analiz ve gösterge paneli çalışmalarında görev aldım.",
  },
  {
    place: "Öztiryakiler Savunma Ekipmanları Sanayi",
    role: "Bilgi Teknolojileri Stajyeri",
    period: "Mar 2025 – Haz 2025",
    summary: "Bilgi güvenliği, otomasyon ve veritabanı işlerinde görev aldım.",
  },
  {
    place: "İlkay Denizcilik ve İstanbul Aydın Üniversitesi Bilgi İşlem",
    role: "Bilgi Teknolojileri Stajyeri",
    period: "Eki 2024 – Ara 2025",
    summary: "Kısa süreli görevlerde BT altyapısı ve kullanıcı desteği sağladım.",
  },
];

export const education: Entry[] = [
  { place: "İstanbul Aydın Üniversitesi", role: "Yönetim Bilişim Sistemleri, Lisans", period: "2022 – 2026" },
];

export const certificates: Entry[] = [
  { place: "Siber Vatan", role: "Siber Güvenlik Programı: Red Team ve Blue Team", period: "Kas 2025 – Mar 2026" },
  { place: "Anthropic Academy", role: "Yapay zekâ eğitimleri", period: "2026" },
  { place: "Microsoft ve LinkedIn", role: "Career Essentials in Generative AI", period: "2026" },
  { place: "Global AI Hub", role: "Akbank GenAI Bootcamp", period: "2026" },
];

export const volunteering: Entry[] = [
  {
    place: "AFAD",
    role: "Gönüllü Ekip Lideri",
    period: "2022 – devam ediyor",
    summary: "15 kişilik müdahale ekibine liderlik ettim; saha koordinasyonu, lojistik ve kriz yönetimi.",
  },
  {
    place: "İstanbul Aydın Üniversitesi",
    role: "Sınıf Temsilcisi",
    period: "2024 – 2026",
    summary: "Öğrenci ve akademisyen iletişimini yürüttüm, akademik etkinlikler düzenledim.",
  },
];
