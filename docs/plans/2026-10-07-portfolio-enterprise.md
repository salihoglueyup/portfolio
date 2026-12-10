# Portfolio — Enterprise AI Systems Engineer
## Detaylı Uygulama Planı

> **Hedef:** "Kurumsal Yapay Zeka, Full-Stack Mühendislik ve DevOps" odaklı, sade ve kurumsal estetiğe sahip, interaktif bir portfolyo sitesi sıfırdan inşa etmek.

**Vizyon:** Ziyaretçi siteyi açtığında bir geliştirici portfolyosu değil, bir **kurumsal ürün** karşısındaymış gibi hissettirmek.
**Mimari:** Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 — tek repo, sıfır bağımlılık şişmesi.
**Tech Stack:** Next.js, TypeScript, Tailwind CSS v4, Lucide Icons, Framer Motion (minimal), Vercel Analytics.

---

## İçindekiler

1. [Proje Yapısı & Altyapı Kurulumu](#1-proje-yapısı--altyapı-kurulumu)
2. [Tasarım Sistemi (Design System)](#2-tasarım-sistemi-design-system)
3. [Sayfa Mimarisi & Bölümler](#3-sayfa-mimarisi--bölümler)
4. [Bölüm 1 — Navbar / Header](#4-bölüm-1--navbar--header)
5. [Bölüm 2 — Hero Section](#5-bölüm-2--hero-section)
6. [Bölüm 3 — 4 Uzmanlık Sütunu (Pillars)](#6-bölüm-3--4-uzmanlık-sütunu-pillars)
7. [Bölüm 4 — İnteraktif Mimari Şeması (Architecture Explorer)](#7-bölüm-4--interaktif-mimari-şeması-architecture-explorer)
8. [Bölüm 5 — Vaka Çalışmaları (Case Studies)](#8-bölüm-5--vaka-çalışmaları-case-studies)
9. [Bölüm 6 — Seçilmiş Projeler (Featured Projects)](#9-bölüm-6--seçilmiş-projeler-featured-projects)
10. [Bölüm 7 — Teknoloji Yığını (Tech Stack)](#10-bölüm-7--teknoloji-yığını-tech-stack)
11. [Bölüm 8 — DevOps & Production Readiness](#11-bölüm-8--devops--production-readiness)
12. [Bölüm 9 — İletişim (Contact)](#12-bölüm-9--iletisim-contact)
13. [Bölüm 10 — Footer](#13-bölüm-10--footer)
14. [SEO, Performans & Erişilebilirlik](#14-seo-performans--erişilebilirlik)
15. [Deployment & CI/CD](#15-deployment--cicd)
16. [İçerik & Metin Stratejisi](#16-içerik--metin-stratejisi)

---

## 1. Proje Yapısı & Altyapı Kurulumu

### 1.1 Dizin Yapısı

```
portfolyo/
├── app/
│   ├── layout.tsx              # Root layout (font, metadata, theme)
│   ├── page.tsx                # Ana sayfa (tüm bölümleri birleştirir)
│   ├── globals.css             # Tailwind direktifleri + CSS değişkenleri
│   └── favicon.ico
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Üst navigasyon çubuğu
│   │   └── Footer.tsx          # Alt bilgi
│   ├── sections/
│   │   ├── Hero.tsx            # Hero bölümü
│   │   ├── Pillars.tsx         # 4 uzmanlık sütunu (Bento Grid)
│   │   ├── ArchExplorer.tsx    # İnteraktif mimari şeması
│   │   ├── CaseStudies.tsx     # Vaka çalışmaları
│   │   ├── Projects.tsx        # Seçilmiş projeler
│   │   ├── TechStack.tsx       # Teknoloji yığını
│   │   ├── DevOpsPanel.tsx     # DevOps & Production bölümü
│   │   └── Contact.tsx         # İletişim formu
│   └── ui/
│       ├── Badge.tsx           # Etiket bileşeni (tech tag, role tag)
│       ├── Card.tsx            # Temel kart bileşeni (glassmorphism)
│       ├── MetricCard.tsx      # Canlı metrik kartı (uptime, latency vs.)
│       ├── PipelineStep.tsx    # Mimari akış adımı bileşeni
│       ├── SectionHeader.tsx   # Bölüm başlığı bileşeni
│       ├── StatusDot.tsx       # Canlı durum göstergesi (yeşil/sarı/kırmızı)
│       └── TerminalBlock.tsx   # Kod / terminal görünümlü blok
├── lib/
│   ├── data/
│   │   ├── projects.ts         # Proje verileri (statik)
│   │   ├── caseStudies.ts      # Vaka çalışmaları verileri
│   │   ├── techStack.ts        # Teknoloji listesi ve kategoriler
│   │   └── metrics.ts          # Üretim metrikleri (simüle)
│   ├── types.ts                # Paylaşılan TypeScript tipleri
│   └── utils.ts                # Yardımcı fonksiyonlar
├── public/
│   ├── og-image.png            # Open Graph / sosyal medya paylaşım görseli
│   └── icons/                  # SVG ikon varlıkları
├── docs/
│   └── plans/
│       └── 2026-10-07-portfolio-enterprise.md  # Bu dosya
├── .github/
│   └── workflows/
│       └── ci.yml              # CI/CD GitHub Actions pipeline
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

### 1.2 Kullanılacak Paketler

| Paket | Amaç | Versiyon |
|-------|------|---------|
| `next` | Framework | 15.x |
| `react` + `react-dom` | UI Kütüphanesi | 19.x |
| `typescript` | Tip Güvenliği | 5.x |
| `tailwindcss` | Stil | 4.x |
| `lucide-react` | İkon Seti | latest |
| `framer-motion` | Mikro Animasyonlar | 11.x |
| `@vercel/analytics` | Analitik | latest |
| `next-themes` | Koyu/Açık Mod | latest |

### 1.3 Kurulum Komutları

```bash
# Next.js projesini oluştur
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --no-git

# Bağımlılıkları ekle
npm install lucide-react framer-motion next-themes @vercel/analytics

# Dev server'ı başlat
npm run dev
```

---

## 2. Tasarım Sistemi (Design System)

### 2.1 Renk Paleti (CSS Değişkenleri)

`globals.css` içinde tanımlanacak tam renk sistemi:

```css
:root {
  /* Arka Plan Katmanları */
  --bg-base:        #090D16;    /* En derin, ana arka plan */
  --bg-surface:     #0F1520;    /* Kart ve panel yüzeyleri */
  --bg-elevated:    #141C2E;    /* Üste çıkan bileşenler (modal, dropdown) */

  /* Sınır Çizgileri */
  --border-subtle:  rgba(255, 255, 255, 0.06);  /* Çok ince, neredeyse görünmez */
  --border-default: rgba(255, 255, 255, 0.10);  /* Standart kart kenarlığı */
  --border-strong:  rgba(255, 255, 255, 0.18);  /* Hover veya aktif durum */

  /* Tipografi */
  --text-primary:   #F0F4FF;    /* Ana gövde metni */
  --text-secondary: #8A9BB8;    /* İkincil, açıklamalar */
  --text-muted:     #4A5A78;    /* Pasif etiketler, küçük notlar */

  /* Vurgu Renkleri */
  --accent-blue:    #2563EB;    /* Birincil eylem, linkler (Kurumsal Güven) */
  --accent-indigo:  #6366F1;    /* AI ve veri süreçleri */
  --accent-emerald: #10B981;    /* DevOps durumu, "sistem hazır", başarı */
  --accent-amber:   #F59E0B;    /* Uyarılar, dikkat çeken etiketler */

  /* Glow Efektleri */
  --glow-blue:      rgba(37, 99, 235, 0.15);
  --glow-indigo:    rgba(99, 102, 241, 0.15);
  --glow-emerald:   rgba(16, 185, 129, 0.12);
}
```

### 2.2 Tipografi Sistemi

`layout.tsx` içinde Google Fonts üzerinden yüklenecek:

```typescript
import { Inter, JetBrains_Mono } from 'next/font/google';

// Ana metin fontu — okunabilir, kurumsal, modern
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Kod, terminal, metrik görünümlü yazılar için
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});
```

**Tipografi Ölçeği:**

| Kullanım | Boyut | Ağırlık | Renk |
|----------|-------|---------|------|
| H1 (Hero Başlık) | `text-5xl` / `text-6xl` | 700 | `--text-primary` |
| H2 (Bölüm Başlığı) | `text-3xl` / `text-4xl` | 600 | `--text-primary` |
| H3 (Kart Başlığı) | `text-xl` / `text-2xl` | 600 | `--text-primary` |
| Gövde | `text-base` | 400 | `--text-secondary` |
| Küçük/Etiket | `text-sm` | 400-500 | `--text-muted` |
| Mono (Kod/Metrik) | `text-sm` | 400 | `--accent-emerald` |

### 2.3 Temel Bileşen Stili

**`Card.tsx` — Tüm kartların temel tasarımı:**
- Arka plan: `var(--bg-surface)`
- Kenar: `1px solid var(--border-default)`
- Köşe yarıçapı: `rounded-xl` (12px)
- Hover efekti: `border-color` → `var(--border-strong)` geçişi + çok hafif `translateY(-2px)` yükselme
- Geçiş süresi: `transition: all 200ms ease`

**`Badge.tsx` — Teknoloji etiketleri:**
- Küçük, yuvarlak kenarlıklı etiketler (`rounded-full`)
- Renk varyantları: `blue`, `indigo`, `emerald`, `amber`, `neutral`
- Rengi hem arka plana hem de metne uygulanır

**`StatusDot.tsx` — Canlı durum indikatörü:**
- Küçük yuvarlak nokta (`w-2 h-2 rounded-full`)
- Renk duruma göre: yeşil (aktif), sarı (uyarı), kırmızı (hata)
- Animasyon: `animate-pulse` CSS sınıfı ile nabız efekti

### 2.4 Izgara & Boşluk Sistemi

- **Bölümler arası boşluk:** `py-24` (96px) — nefes alan, kurumsal ağırlık hissi.
- **Bento Grid:** `grid grid-cols-12 gap-4` — 12 sütunlu sistem.
  - Büyük kart: `col-span-12 md:col-span-8`
  - Orta kart: `col-span-12 md:col-span-6`
  - Küçük/Metrik kart: `col-span-12 md:col-span-4`
- **İçerik Genişliği (Container):** `max-w-7xl mx-auto px-6 lg:px-8`

### 2.5 Animasyon Felsefesi

**Kural:** Az ama güçlü animasyon. Aşırı efektlerden kaçın — kurumsal hissi korunmalı.

| Animasyon Türü | Uygulandığı Yer | Süre |
|---------------|----------------|------|
| `fadeInUp` | Bölümler scroll ile ekrana girdiğinde | 400ms, ease-out |
| `border glow` | Kart hover durumunda | 200ms |
| `opacity pulse` | StatusDot canlı durum göstergesi | 2s sonsuz döngü |
| `slide-in` | Architecture Explorer adımları | 300ms, stagger 80ms |
| `counter` | Metrik kartlardaki rakamlar | 1200ms |

---

## 3. Sayfa Mimarisi & Bölümler

**`app/page.tsx` — Tüm bölümlerin birleştiği ana sayfa sırası:**

```
Navbar           ← Sticky, blur-on-scroll
Hero             ← İlk izlenim, fold üzerinde tamamı görünsün
Pillars          ← 4 uzmanlık kartı (Bento Grid)
ArchExplorer     ← İnteraktif sistem mimarisi
CaseStudies      ← 3 adet derinlemesine vaka analizi
Projects         ← 4-6 seçilmiş proje kartı
TechStack        ← Kategorize teknoloji rozet/ikonları
DevOpsPanel      ← DevOps & Production pipeline görseli
Contact          ← İletişim formu + bilgileri
Footer
```

---

## 4. Bölüm 1 — Navbar / Header

**Dosya:** `components/layout/Navbar.tsx`

### Tasarım
- **Yapı:** Sticky (sayfada sabit) + scroll yapıldığında arka plan `backdrop-blur` ile donuklaşır.
- **Arka Plan:** Başlangıçta transparan → scroll ile `bg-[#090D16]/80 backdrop-blur-xl border-b border-[var(--border-subtle)]`.
- **Yükseklik:** `h-16` (64px).

### İçerik Düzeni (Soldan Sağa)

```
[Logo/Monogram]   [Çözümler] [Projeler] [Tech Stack] [DevOps] [İletişim]   [● Projelere Açık]  [İletişime Geç]
```

### Bileşenler

1. **Logo/Monogram:** Initials veya kısa bir kelime, zarif mono font ile.
2. **Menü Linkleri:** `text-sm text-[var(--text-secondary)]` hover'da `text-[var(--text-primary)]` geçişi. Aktif bölümde alt çizgi göstergesi.
3. **Durum Rozeti:** `<StatusDot/>` bileşeni + `"Projelere Açık"` metni (yeşil nabız).
4. **CTA Butonu:** `"İletişime Geç"` — kobalt mavi, solid buton `h-8 px-4 text-sm rounded-lg`.
5. **Mobil Menü:** Hamburger ikonu → tam ekran overlay menü.

### Teknik Notlar
- Scroll pozisyonunu dinlemek için `useEffect` + `window.addEventListener('scroll', ...)`.
- Aktif bölümü takip etmek için `IntersectionObserver` API.

---

## 5. Bölüm 2 — Hero Section

**Dosya:** `components/sections/Hero.tsx`

### Tasarım
- **Layout:** İki sütunlu `grid grid-cols-1 lg:grid-cols-2` — Sol: Metin. Sağ: Sistem Durumu Kartı.
- **Arka Plan Efekti:** `radial-gradient` ile hafif kobalt/indigo renk geçişi (%5-10 opaklık) + ince noktalı grid.
- **Bölüm Yüksekliği:** `min-h-screen` — ekranın tamamını kaplar.

### Sol Sütun — Metin İçeriği

**Üst Etiket (eyebrow):**
```
▸ Enterprise Systems Architect
```
`text-xs tracking-widest text-[var(--accent-blue)] uppercase`

**Ana Başlık:**
```
Şirketlerin Karmaşık
Süreçlerini Ölçekleyen
Kurumsal Sistemler.
```
`text-5xl lg:text-6xl font-bold leading-tight` — "Ölçekleyen" kelimesi kobalt mavisi ile vurgulanır.

**Alt Açıklama:**
```
Full-Stack mühendislik, DevOps altyapısı ve yapay zeka otomasyonlarını
kurumsal güvenilirlik standartlarıyla birleştiren end-to-end çözümler.
```
`text-lg text-[var(--text-secondary)] leading-relaxed mt-6 max-w-lg`

**Aksiyon Butonları:**
1. `"Vaka Çalışmalarını İncele"` — Birincil, kobalt mavi solid.
2. `"GitHub'da Görüntüle"` — İkincil, outline + GitHub ikonu.

**İstatistik Çubuğu:**
```
3+             12+              %99.9           10+
Yıl Deneyim    Kurumsal Proje   Sistem Uptime   Entegre Sistem
```
`text-2xl font-bold text-[var(--text-primary)]` / açıklama `text-xs text-[var(--text-muted)]`

### Sağ Sütun — Sistem Durumu Kartı (System Status Card)

Kurumsal bir SaaS dashboard'una ait "Health Check" ekranı simülasyonu:

```
┌──────────────────────────────────┐
│  ◉ System Health Dashboard       │
│  Tüm Sistemler Çalışıyor         │
├──────────────────────────────────┤
│  🟢  API Gateway          Aktif  │
│  🟢  Database Cluster     Aktif  │
│  🟢  AI Inference Engine  Aktif  │
│  🟢  CI/CD Pipeline      Passing │
│  🟢  Worker Queue        12 job/s│
├──────────────────────────────────┤
│  Yanıt Süresi: 24ms              │
│  Uptime:       99.98%            │
│  Son Deploy:   2 saat önce       │
│  Ortam:        production        │
└──────────────────────────────────┘
```

- Kart stili: `var(--bg-surface)` arka plan, `rounded-2xl`.
- Alt metrikler `font-mono text-sm text-[var(--accent-emerald)]` — terminal hissi.
- Hafif glow: `box-shadow: 0 0 60px var(--glow-blue)`.

---

## 6. Bölüm 3 — 4 Uzmanlık Sütunu (Pillars)

**Dosya:** `components/sections/Pillars.tsx`

### Bento Grid Düzeni (Desktop, 12 sütun)

```
[  Enterprise SaaS (col-span-6, Büyük)  ] [  Full-Stack Engineering (col-span-6, Büyük)  ]
[  Applied AI (col-span-8, Orta-Büyük)  ] [      DevOps & Platform (col-span-4, Orta)     ]
```

### Her Kartın Anatomisi
1. Büyük ikon (`Lucide React`, `w-8 h-8`, tema renginde)
2. Başlık (`text-xl font-semibold`)
3. Kısa açıklama (2-3 satır `text-[var(--text-secondary)]`)
4. Yetenek etiketleri (`<Badge/>` listesi)

### Kart 1: Enterprise SaaS & Architecture
- **İkon:** `Building2` — kobalt mavi.
- **Başlık:** `Enterprise SaaS Mimarisi`
- **Açıklama:** Çok kiracılı (multi-tenant) altyapı, gelişmiş rol ve yetki yönetimi (RBAC), büyük ölçekli veri akışı ve servis odaklı sistem tasarımı.
- **Etiketler:** `Multi-Tenancy` `RBAC` `Event-Driven` `Microservices` `CRM/ERP` `Webhook Hub` `Background Jobs`

### Kart 2: Full-Stack Engineering
- **İkon:** `Layers` — indigo.
- **Başlık:** `Full-Stack Mühendislik`
- **Açıklama:** React/Next.js ile kurumsal arayüzlerden, Node.js API katmanına ve PostgreSQL veri modeline kadar eksiksiz uçtan uca geliştirme.
- **Etiketler:** `Next.js` `TypeScript` `React` `Node.js` `PostgreSQL` `Prisma ORM` `Redis` `REST API`

### Kart 3: Applied AI & Automation
- **İkon:** `BrainCircuit` — indigo/mor.
- **Başlık:** `Uygulamalı Yapay Zeka`
- **Açıklama:** Üretim ortamında çalışan RAG sistemleri, LLM ajan mimarileri, ses-metin dönüşümü ve iş süreçlerini otomatize eden akıllı pipeline'lar.
- **Etiketler:** `LLM / GPT` `RAG` `Vector DB` `AI Agents` `Whisper / STT` `Prompt Engineering` `Document AI`

### Kart 4: DevOps & Platform
- **İkon:** `Container` — zümrüt yeşil.
- **Başlık:** `DevOps & Platform`
- **Açıklama:** Docker konteynerleştirme, CI/CD otomasyonu, sunucu yönetimi ve üretim altyapısı kurulumu.
- **Etiketler:** `Docker` `GitHub Actions` `Nginx` `Linux` `CI/CD` `Monitoring`

---

## 7. Bölüm 4 — İnteraktif Mimari Şeması (Architecture Explorer)

**Dosya:** `components/sections/ArchExplorer.tsx`

### Konsept
Ziyaretçi, sol paneldeki katmanlara tıklayarak bir kurumsal sistemin mimarisini keşfeder. Sağ panelde seçilen katmanın detayları animasyonla güncellenir.

### Layout (İki Sütun)
- **Sol Panel (5/12):** Tıklanabilir katman adımları listesi.
- **Sağ Panel (7/12):** Seçilen katmanın detay kartı (animasyonlu geçiş ile).

### 6 Mimari Katman

| # | Katman | İkon | Teknolojiler | Açıklama |
|---|--------|------|--------------|----------|
| 1 | **İstemci / UI** | `Monitor` | Next.js, React 19, TypeScript, Tailwind | Server Components, streaming SSR, optimistik UI, Web Vitals odaklı performans. |
| 2 | **API Gateway & Auth** | `ShieldCheck` | Route Handlers, JWT, Middleware, Rate Limiter | Kimlik doğrulama middleware'i, role-based erişim kontrolü, rate limiting, istek doğrulama. |
| 3 | **İş Mantığı & Kuyruk** | `GitBranch` | Node.js Workers, Redis, BullMQ | Asenkron iş akışları, hata toleranslı kuyruk, retry mantığı, event-driven mimari. |
| 4 | **AI Engine** | `BrainCircuit` | LLM API, Vector DB, RAG Pipeline, Whisper | Belge embedding, anlam tabanlı arama, LLM ajan koordinasyonu, girdi/çıktı doğrulama. |
| 5 | **Veritabanı & Önbellek** | `Database` | PostgreSQL, Prisma ORM, Redis, pgvector | Tenant bazlı veri izolasyonu, şema tabanlı çok kiracılık, sorgu optimizasyonu, önbellek. |
| 6 | **Platform & Altyapı** | `Server` | Docker, Nginx, GitHub Actions, Linux | Konteynerleştirilmiş deployment, zero-downtime deploy, CI/CD otomasyonu, izleme. |

### Teknik Uygulama

```typescript
const [activeLayer, setActiveLayer] = useState<number>(0);
// Sağ panelde framer-motion AnimatePresence + variants ile içerik geçişi
```

---

## 8. Bölüm 5 — Vaka Çalışmaları (Case Studies)

**Dosya:** `components/sections/CaseStudies.tsx`
**Veri:** `lib/data/caseStudies.ts`

### Kart Formatı (Her Vaka için)

Her kart şu 4 sütunu içerir:

| Problem | Mimari | Teknik Detay | Sonuç |
|---------|--------|--------------|-------|
| İş problemi kurumsal dille açıklanır | Akış ve çözüm yaklaşımı | Kullanılan teknoloji ve pattern | Ölçülebilir metrikler |

### Vaka 1: AI Destekli CRM & Telephony Platformu
- **Kategori:** `Enterprise SaaS` + `Applied AI`
- **Problem:** Satış ekibinin görüşmelerden manuel not tutması ve CRM'yi güncellemesi zaman alıyor ve hata içeriyor.
- **Mimari:** Gelen çağrı → Webhook → STT (Whisper) ile ses transkripsiyonu → LLM ile fırsat analizi ve duygu sınıflandırması → CRM'de otomatik fırsat ve aşama güncelleme → Anlık bildirim.
- **Teknik:** Multi-tenant PostgreSQL, Prisma ORM, Redis tabanlı asenkron kuyruk, Next.js, RBAC.
- **Sonuç:** `%70 Azalan Manuel Giriş Süresi` / `3 dk → 12 sn CRM Güncelleme` / `%40 Artan Fırsat Yakalama`

### Vaka 2: Yüksek Hacimli Kurumsal Veri İçe Aktarma Motoru
- **Kategori:** `Full-Stack Engineering`
- **Problem:** Onbinlerce satırlık CSV verilerinin aktarımında veri tutarsızlıkları, tekrarlı kayıtlar ve arayüz donmaları.
- **Mimari:** CSV yükleme → Background worker (BullMQ/Redis) → Validasyon + duplicate detection → Transactional toplu yazma → Gerçek zamanlı ilerleme (SSE).
- **Teknik:** Streaming CSV parser, cursor-based batching, DB transaction yönetimi, hata raporlama.
- **Sonuç:** `50.000+ Satır/Dakika` / `%0 Veri Kaybı` / `%99.7 Tekrar Tespit Doğruluğu`

### Vaka 3: Kurumsal AI Bilgi Bankası (Enterprise RAG)
- **Kategori:** `Applied AI`
- **Problem:** Binlerce sayfalık iç dokümanlara erişim saatler alıyor, bilgi silolanmış durumda.
- **Mimari:** Doküman yükleme → Parsing + chunking → Embedding → Vector DB → Kullanıcı sorusu → Semantic arama → LLM ile kaynak belirtili yanıt.
- **Teknik:** LLM API, pgvector, RAG pipeline, citation sistemi, rol bazlı içerik erişimi.
- **Sonuç:** `Bilgiye Erişim: Saatler → Saniyeler` / `%55 Verimlilik Artışı` / `Yıllık Operasyonel Tasarruf`

---

## 9. Bölüm 6 — Seçilmiş Projeler (Featured Projects)

**Dosya:** `components/sections/Projects.tsx`
**Veri:** `lib/data/projects.ts`

### Layout
- 3'lü grid `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`.

### Proje Kartı Yapısı
```
[Kategori İkonu]
Proje Adı
Kısa açıklama (2 satır)

[Tech Tag] [Tech Tag] [Tech Tag]

[GitHub ↗]  [Live Demo ↗]
```

### Proje Listesi

| # | Proje Adı | Kategori | Teknolojiler |
|---|-----------|----------|-------------|
| 1 | Multi-Tenant SaaS CRM Platform | Enterprise SaaS | Next.js, PostgreSQL, Prisma, Redis |
| 2 | AI Telephony & Transcript Engine | Applied AI | Whisper, LLM API, WebSocket, Node.js |
| 3 | Enterprise RAG Knowledge Base | Applied AI | Vector DB, pgvector, LLM, Next.js |
| 4 | High-Volume CSV Import Engine | Full-Stack | BullMQ, Redis, Prisma, TypeScript |
| 5 | DevOps Pipeline & Docker Orchestration | DevOps | Docker Compose, GitHub Actions, Nginx |
| 6 | Multi-Tenant RBAC Auth System | Enterprise SaaS | JWT, Middleware, PostgreSQL, Next.js |

---

## 10. Bölüm 7 — Teknoloji Yığını (Tech Stack)

**Dosya:** `components/sections/TechStack.tsx`
**Veri:** `lib/data/techStack.ts`

### Layout
Kategorize edilmiş, badge tabanlı grid yapısı. Her kategori başlığı altında teknoloji rozetleri.

### Kategoriler

| Kategori | Teknolojiler |
|----------|-------------|
| **Frontend** | Next.js, React 19, TypeScript, Tailwind CSS v4, Framer Motion |
| **Backend** | Node.js, REST API, WebSocket, BullMQ, Redis |
| **Veritabanı** | PostgreSQL, Prisma ORM, pgvector, Redis Cache |
| **Yapay Zeka** | OpenAI API, LLM Pipeline, RAG, Vector Embedding, Whisper/STT |
| **DevOps** | Docker, Docker Compose, GitHub Actions, Nginx, Linux |
| **Araçlar** | Git, VS Code, Postman, Sentry, Vercel |

---

## 11. Bölüm 8 — DevOps & Production Readiness

**Dosya:** `components/sections/DevOpsPanel.tsx`

### Konsept
Bir CI/CD pipeline'ın adımlarını gösteren yatay akış diyagramı + altında üretim ortamı özellik kartları.

### CI/CD Pipeline Akışı (Yatay)

```
[Kod Yazılır] → [PR Açılır] → [Testler] → [Docker Build] → [Registry Push] → [Deploy] → [Health Check] → [Monitoring]
```

Her adım bir kutu, başarılı adımlar zümrüt yeşili ✓ ile.

### Alt Panel — Üretim Ortamı Kartları (3'lü Grid)

**Kart 1: Konteynerleştirme**
- Docker multi-stage build (optimize edilmiş imaj boyutu)
- Docker Compose ile servis orkestrasyonu
- Volume yönetimi ve health check yapılandırması
- Ortam değişkeni yönetimi (`.env` disiplini)

**Kart 2: CI/CD**
- GitHub Actions ile tam otomasyon
- Otomatik tip denetimi, lint ve build kontrolü
- Sıfır kesintili deployment (zero-downtime)
- PR preview deployment (Vercel entegrasyonu)

**Kart 3: Sunucu & İzleme**
- Nginx reverse proxy + SSL/TLS yapılandırması
- Uygulama loglama ve hata izleme (Sentry)
- Uptime ve performans metrikleri
- Otomatik rollback mekanizması

---

## 12. Bölüm 9 — İletişim (Contact)

**Dosya:** `components/sections/Contact.tsx`

### Layout (İki Sütun)
- **Sol:** İletişim bilgileri + uygunluk bloğu.
- **Sağ:** Form.

### İletişim Formu Alanları

| Alan | Tür | Zorunlu |
|------|-----|---------|
| Ad Soyad | `text` | Evet |
| E-posta | `email` | Evet |
| Şirket / Kurum | `text` | Hayır |
| Konu | `select` dropdown | Evet |
| Mesaj | `textarea`, min 20 karakter | Evet |

**Konu Seçenekleri:** `Enterprise Çözüm` / `Full-Stack Proje` / `DevOps Danışmanlık` / `AI/Otomasyon` / `Diğer`

### Form Teknik Detayları
- `Next.js Server Action` ile form işleme.
- Client-side anlık doğrulama + Server-side doğrulama.
- Başarı: Animasyonlu onay mesajı.
- Hata: Net hata açıklamaları.

---

## 13. Bölüm 10 — Footer

**Dosya:** `components/layout/Footer.tsx`

```
Sol:   [Logo/Monogram] — "Kurumsal sistemler inşa ediyorum."
Orta:  [Hızlı Linkler: Çözümler, Projeler, İletişim]
Sağ:   [Sosyal: GitHub, LinkedIn]

Alt Bar: © 2026 [Ad Soyad]. Tüm hakları saklıdır.  |  Next.js ile inşa edildi.
```

---

## 14. SEO, Performans & Erişilebilirlik

### SEO Metadata (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  title: '[Ad Soyad] — Enterprise AI Systems Engineer',
  description: 'Full-Stack mühendislik, DevOps altyapısı ve yapay zeka otomasyonlarını kurumsal güvenilirlik standartlarıyla birleştiren sistemler.',
  keywords: ['enterprise software', 'full-stack developer', 'AI systems', 'devops', 'next.js', 'typescript'],
  openGraph: {
    title: '[Ad Soyad] — Enterprise AI Systems Engineer',
    description: 'Kurumsal düzeyde Full-Stack, DevOps ve AI çözümleri.',
    images: ['/og-image.png'], // 1200x630px
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};
```

### Performans Hedefleri

| Metrik | Hedef |
|--------|-------|
| Lighthouse Performance | ≥ 95 |
| LCP (Largest Contentful Paint) | < 1.5s |
| CLS (Cumulative Layout Shift) | < 0.05 |
| INP (Interaction to Next Paint) | < 50ms |
| Toplam JS Bundle (gzip) | < 150kB |

### Performans Teknikleri
- `next/image` ile otomatik görüntü optimizasyonu ve lazy loading.
- `next/font` ile font optimizasyonu (layout shift önleme).
- Kritik olmayan bileşenler için `React.lazy()` + `Suspense`.
- `framer-motion` yalnızca ihtiyaç duyulan bileşenlere dahil edilmeli.

### Erişilebilirlik (a11y)
- Tüm etkileşimli bileşenlerde `aria-label` tanımlaması.
- Klavye navigasyonu (Tab, Enter, Escape) tam desteği.
- WCAG 2.1 AA kontrast oranı (minimum `4.5:1`).
- Ekran okuyucu uyumluluğu.

---

## 15. Deployment & CI/CD

### Birincil Deployment: Vercel

```bash
npm i -g vercel
vercel        # İlk deployment (preview)
vercel --prod # Üretim ortamı
```

**`vercel.json`:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "regions": ["fra1"]
}
```

### GitHub Actions CI/CD (`.github/workflows/ci.yml`)

```yaml
name: CI / Quality Gate

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run type-check   # TypeScript tür denetimi
      - run: npm run lint          # ESLint kontrolü
      - run: npm run build         # Production build testi
```

### Docker (Kendi Sunucu Deployment)

**`Dockerfile`:**
```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## 16. İçerik & Metin Stratejisi

### Dil Tercihi
**İngilizce** — Uluslararası kurumsal müşterilere ve global iş fırsatlarına kapı açar. İsteğe bağlı dil seçici eklenebilir.

### Ton & Ses (Brand Voice)
- **Kurumsal ama erişilebilir:** Güvenilir bir danışman gibi, akademik değil.
- **Özlü:** Her cümle ya bilgi verir ya değer sunar — dolgu cümle yok.
- **Sonuç odaklı:** "Ne yaptım" değil, "Ne sağladım ve nasıl ölçtüm."

### Örnek İfadeler

| ❌ Zayıf | ✅ Güçlü |
|---------|---------|
| "Full-stack developer'ım, çeşitli projeler geliştirdim." | "Çok kiracılı mimarileri ve AI destekli iş akışlarını üretime taşıyan kurumsal sistemler inşa ediyorum." |
| "React ve Node.js biliyorum." | "Next.js ve TypeScript ile kurumsal SaaS ürünlerini sıfırdan üretime alan full-stack mimariler tasarlıyorum." |
| "Docker kullanıyorum." | "Sıfır kesintili deployment, otomatik CI/CD ve konteynerleştirilmiş servis orkestrasyonu ile üretim altyapısı kuruyorum." |

---

## Uygulama Fazları (Tavsiye Edilen Sıra)

| Faz | Kapsam | Tahmini Süre |
|-----|--------|-------------|
| **Faz 1** | Proje kurulumu, globals.css, temel UI bileşenleri (Card, Badge, StatusDot, SectionHeader) | Gün 1 |
| **Faz 2** | Navbar + Footer çatı bileşenleri | Gün 1-2 |
| **Faz 3** | Hero Section (metin + Sistem Durumu Kartı) + Pillars Bento Grid | Gün 2 |
| **Faz 4** | Architecture Explorer (interaktif) + Case Studies (3 vaka) | Gün 3 |
| **Faz 5** | Projects Grid + TechStack + DevOps Pipeline Panel | Gün 4 |
| **Faz 6** | Contact formu + metadata + OG görseli + a11y | Gün 5 |
| **Faz 7** | Vercel deployment + GitHub Actions + Lighthouse audit + ince ayar | Gün 5-6 |

---

*Plan Version: 1.0 — 07 Ekim 2026*
*Workspace: `c:\Gelistirme\portfolyo`*
