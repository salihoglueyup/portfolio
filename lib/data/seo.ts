// Arama sonucunda görünen başlık ve açıklama. Sayfadaki başlık (H1) değişmez; burası yalnızca
// <title> ve meta açıklamadır. Google yaklaşık 60 karakterden sonra keser: yazılarda başlık tek
// başına (site adı eklenmeden) yazılır. Yazı dosyaları Notion aktarımıyla baştan yazıldığı için
// bu bilgi ön bilgide değil burada durur. Yalnızca yazının ve sayfanın zaten söylediği şeyler yazılır.
import type { Locale } from "../i18n";

export interface SearchText {
  title: string;
  description?: string;
}

/** Yazı kimliği (dosya adı) → arama başlığı; başlık site adı olmadan görünür */
export const POST_SEARCH: Record<string, Record<Locale, SearchText>> = {
  "cyberguard-olcum-hatasi": {
    tr: { title: "Yüzde 99,96 doğruluk neden güvenilir değildi: veri sızıntısı" },
    en: { title: "Why 99.96% accuracy could not be trusted: data leakage" },
  },
  "kucuk-isletmede-otomasyon": {
    tr: { title: "Küçük işletmede otomasyon: neyle başlamalı?" },
    en: { title: "Small business automation: where to start" },
  },
  "nextjs-iki-dilli-site": {
    tr: { title: "Next.js 16 ile iki dilli site: yapı ve tuzaklar" },
    en: { title: "A bilingual Next.js 16 site: setup and traps" },
  },
  "rag-belge-asistani": {
    tr: { title: "RAG asistanı nasıl kurulur, nerede yanılır?" },
    en: { title: "How to build a RAG assistant and where it goes wrong" },
  },
  "web-guvenligi-temelleri": {
    tr: { title: "Web uygulamalarında en sık açıklar ve önlemler" },
    en: { title: "Common web app vulnerabilities and what to do" },
  },
  "yerelde-yapay-zeka-donanimi": {
    tr: { title: "Yapay zekâ modelini yerelde çalıştırmak: hangi donanım?" },
    en: { title: "Running an AI model locally: what hardware is enough?" },
  },
};

/** Hizmet kimliği → arama başlığı (sonuna site adı eklenir) ve açıklaması */
export const SERVICE_SEARCH: Record<string, Record<Locale, Required<SearchText>>> = {
  ai: {
    tr: {
      title: "RAG ve belge asistanı kurulumu",
      description: "Kendi belgelerine bakıp kaynağını göstererek yanıt veren asistanlar. Bilgi yetmediğinde bunu açıkça söyler. İstersen elindeki sisteme dil modeli de bağlıyorum.",
    },
    en: {
      title: "RAG and document assistant setup",
      description: "Assistants that answer from your own documents, cite them and say so when the information is missing. LLM integration into your existing system, too.",
    },
  },
  automation: {
    tr: {
      title: "Otomasyon: n8n ve kodla iş akışları",
      description: "Kullandığın araçları n8n ya da kodla birbirine bağlıyorum: veri taşıma, bildirim, rapor. Hata olunca haber veren, yeniden deneyen akışlar.",
    },
    en: {
      title: "Automation with n8n and code",
      description: "I connect your tools with n8n or code: moving data, notifications, reports. Workflows that notify you and retry when something fails.",
    },
  },
  web: {
    tr: {
      title: "Web uygulaması ve yönetim paneli",
      description: "Site, yönetim paneli ya da uygulama: arayüz, sunucu tarafı ve veritabanı birlikte. Kullanıcı girişi ve rol bazlı yetki dahil.",
    },
    en: {
      title: "Web apps and admin panels",
      description: "A website, admin panel or application: interface, server side and database together, including sign-in and role-based access.",
    },
  },
  security: {
    tr: {
      title: "Web güvenliği: yetki ve OWASP Top 10",
      description: "Giriş, oturum ve yetki akışını, yaygın web açıklarını (OWASP Top 10) gözden geçiriyorum. Bulgular önem sırasıyla ve çözüm önerisiyle.",
    },
    en: {
      title: "Web security: access control, OWASP Top 10",
      description: "A review of sign-in, sessions, authorisation and common web vulnerabilities (OWASP Top 10), written up by priority with suggested fixes.",
    },
  },
};

/** Araçlar sayfası (sonuna site adı eklenir) */
export const TOOLS_SEARCH: Record<Locale, Required<SearchText>> = {
  tr: {
    title: "Otomasyon ve yapay zekâ hesaplayıcıları",
    description: "Elle yapılan bir işin yılda kaç saat götürdüğünü ve hangi dil modelinin bilgisayarına sığacağını hesapla. Tarayıcında çalışır, yazdıkların bir yere gitmez.",
  },
  en: {
    title: "Automation and local AI calculators",
    description: "See how many hours a year a manual task takes and which language model fits your computer. Runs in your browser; nothing you enter is sent.",
  },
};
