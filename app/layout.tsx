import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Enterprise Solutions & AI Systems Architect | 3D Command Center",
  description:
    "End-to-End Enterprise Engineering: Çok kiracılı (multi-tenant) SaaS mimarileri, Full-Stack sistemler, DevOps altyapıları ve kurumsal yapay zeka otomasyonları. İnteraktif 3D Komuta Merkezi Deneyimi.",
  keywords: [
    "Enterprise SaaS",
    "Full Stack Developer",
    "DevOps Engineer",
    "AI Systems Architect",
    "Next.js",
    "TypeScript",
    "Docker",
    "PostgreSQL",
    "RAG",
    "Multi-tenancy",
    "Three.js 3D Portfolio",
  ],
  authors: [{ name: "Enterprise Engineer" }],
  openGraph: {
    title: "Enterprise Solutions & AI Systems Architect | 3D Command Center",
    description:
      "Full-Stack mühendislik, DevOps altyapısı ve yapay zeka otomasyonlarını kurumsal güvenilirlik standartlarıyla birleştiren interaktif 3D portfolyo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable} dark h-full overflow-hidden`}>
      <body className="h-full w-full overflow-hidden bg-[#030706] text-slate-100 antialiased selection:bg-emerald-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
