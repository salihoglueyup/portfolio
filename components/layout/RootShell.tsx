import { Geist, Geist_Mono } from "next/font/google";
import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { RefCapture } from "@/components/ui/RefCapture";
import { Spotlight } from "@/components/ui/Spotlight";
import type { Locale } from "@/lib/i18n";
import { siteGraph } from "@/lib/jsonld";
import { themeScript } from "@/lib/theme";
import { ui } from "@/lib/ui";
import "@/app/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin", "latin-ext"] });

/** İki dilin kök düzeni: <html lang> doğru olsun diye her dil kendi kökünü kurar. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    // Tema betiği <html> üzerinde data-theme ayarlar; sunucu HTML'iyle farkı beklenen bir durum.
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-bg font-sans antialiased">
        {/* İçerik boyanmadan önce çalışır, yanlış temanın bir an görünmesini önler. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <JsonLd data={siteGraph(locale)} />
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-bg"
        >
          {ui[locale].skip}
        </a>
        <Header locale={locale} />
        <div id="icerik" tabIndex={-1} className="outline-none">
          <ViewTransition default="sayfa">{children}</ViewTransition>
        </div>
        <Footer locale={locale} />
        <Spotlight />
        <RefCapture />
        {/* Çerezsiz ziyaret ölçümü; Vercel panelinde açılıp NEXT_PUBLIC_ANALYTICS=1 verilince çalışır. */}
        {process.env.NEXT_PUBLIC_ANALYTICS === "1" && <Analytics />}
      </body>
    </html>
  );
}
