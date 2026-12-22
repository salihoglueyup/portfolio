import type { Metadata } from "next";
import { NotFoundView } from "@/components/views/NotFoundView";

// İngilizce sitedeki bilinmeyen adreslerin sayfası. proxy.ts bu sayfanın hazır HTML'ini 404 durum koduyla
// döndürür (adres çubuğu değişmez); doğrudan açılırsa da arama motorlarına kapalıdır.
export const metadata: Metadata = { title: "404 | Page not found", robots: { index: false } };

export default function Page() {
  return <NotFoundView locale="en" />;
}
