import type { Metadata } from "next";
import { profiles } from "./data/profile";
import type { Locale } from "./i18n";

const OG_LOCALE = { tr: "tr_TR", en: "en_US" };

/** İki dilli sayfanın canonical adresi ve dil eşleri. */
export function languageAlternates(locale: Locale, urls: Record<Locale, string>) {
  return { canonical: urls[locale], languages: { tr: urls.tr, en: urls.en, "x-default": urls.tr } };
}

/**
 * Sayfaya özel paylaşım bilgisi. Next.js `openGraph` alanını sayfalar arasında
 * birleştirmediği için her alan burada yeniden verilir.
 * `ownImage`: sayfanın kendi opengraph-image dosyası varsa görsel elle yazılmaz.
 */
export function pageMetadata(options: {
  locale: Locale;
  title: string;
  description: string;
  urls: Record<Locale, string>;
  ownImage?: boolean;
}): Metadata {
  const { locale, title, description, urls, ownImage } = options;
  const name = profiles[locale].name;
  return {
    title,
    description,
    alternates: languageAlternates(locale, urls),
    openGraph: {
      title: `${title} | ${name}`,
      description,
      url: urls[locale],
      type: "website",
      locale: OG_LOCALE[locale],
      // Alt sayfada openGraph yeniden tanımlanınca kökteki görsel düşer; açıkça ekleniyor.
      ...(!ownImage && { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${title} | ${name}` }] }),
    },
  };
}

/** Kök düzenin varsayılan bilgileri */
export function rootMetadata(locale: Locale): Metadata {
  const profile = profiles[locale];
  const title = `${profile.name} | ${profile.title}`;
  return {
    metadataBase: new URL(profile.siteUrl),
    title: { default: title, template: `%s | ${profile.name}` },
    description: profile.intro,
    authors: [{ name: profile.name }],
    openGraph: {
      title,
      description: profile.intro,
      type: "website",
      locale: OG_LOCALE[locale],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
  };
}
