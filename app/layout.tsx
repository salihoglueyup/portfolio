import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Spotlight } from "@/components/ui/Spotlight";
import { profile } from "@/lib/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const title = `${profile.name} | ${profile.title}`;

// Arama motorları ve yapay zekâ araçları için kişi bilgisi (Schema.org)
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.intro,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" },
  sameAs: [profile.github, profile.linkedin],
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.intro,
  authors: [{ name: profile.name }],
  openGraph: { title, description: profile.intro, type: "website", locale: "tr_TR" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-bg font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\u003c") }}
        />
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-bg"
        >
          İçeriğe geç
        </a>
        <Header />
        <div id="icerik" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
        <Spotlight />
      </body>
    </html>
  );
}
