import type { Metadata } from "next";
import { profile } from "./data/profile";

/**
 * Sayfaya özel paylaşım bilgisi. Next.js `openGraph` alanını sayfalar arasında
 * birleştirmediği için her alan burada yeniden verilir.
 */
export function pageMetadata(title: string, description: string, path: string, image = "/opengraph-image"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      url: path,
      type: "website",
      locale: "tr_TR",
      // Alt sayfada openGraph yeniden tanımlanınca kökteki görsel düşer; açıkça ekleniyor.
      images: [{ url: image, width: 1200, height: 630, alt: `${title} | ${profile.name}` }],
    },
  };
}
