import { Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BolumGecmisi } from "@/components/ui/BolumGecmisi";
import { Isik } from "@/components/ui/Isik";
import { JsonLd } from "@/components/ui/JsonLd";
import { RefCapture } from "@/components/ui/RefCapture";
import type { Locale } from "@/lib/i18n";
import { siteGraph } from "@/lib/jsonld";
import { cizimScript, themeScript } from "@/lib/theme";
import { ui } from "@/lib/ui";
import "@/app/globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin", "latin-ext"] });
// Tek kalınlık: iki yazı tipi birlikte 95 KB sınırına sığar
const geistMono = Geist_Mono({ variable: "--font-geist-mono", weight: "400", subsets: ["latin", "latin-ext"] });

/** İki dilin kök düzeni: <html lang> doğru olsun diye her dil kendi kökünü kurar. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    // Tema betiği <html> üzerinde data-theme ayarlar; sunucu HTML'iyle farkı beklenen bir durum.
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${schibsted.variable} ${geistMono.variable}`}
    >
      <body className="bg-bg font-sans antialiased">
        {/* İçerik boyanmadan önce çalışır, yanlış temanın bir an görünmesini önler. */}
        <script dangerouslySetInnerHTML={{ __html: `${themeScript}${cizimScript}` }} />
        <JsonLd data={siteGraph(locale)} />
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-fg focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-bg"
        >
          {ui[locale].skip}
        </a>
        <Header locale={locale} />
        <div id="icerik" tabIndex={-1} className="cerceveli outline-none">
          {children}
        </div>
        <Footer locale={locale} />
        <BolumGecmisi />
        <Isik />
        <RefCapture />
        {/* Çerezsiz ziyaret ölçümü; Vercel panelinde açılıp NEXT_PUBLIC_ANALYTICS=1 verilince çalışır. */}
        {process.env.NEXT_PUBLIC_ANALYTICS === "1" && <Analytics />}
      </body>
    </html>
  );
}
