import type { Metadata } from "next";
import { NotFoundView } from "@/components/views/NotFoundView";
import { profile } from "@/lib/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: "404 | Sayfa bulunamadı · Page not found",
};

// Hiçbir rotaya uymayan adresler. İki kök düzen olduğu için kendi <html>'ini kurar.
export default function GlobalNotFound() {
  return (
    <html lang="tr">
      <body className="bg-bg font-sans antialiased">
        <NotFoundView locale="tr" />
        <p className="text-center">
          <a href="/en" lang="en" className="text-sm text-accent">
            English home page
          </a>
        </p>
      </body>
    </html>
  );
}
