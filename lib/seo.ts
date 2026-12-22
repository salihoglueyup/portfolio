import type { Metadata } from "next";
import { profiles } from "./data/profile";
import type { SearchText } from "./data/seo";
import { paths, type Locale } from "./i18n";
import { markdownPath } from "./pages";

const OG_LOCALE = { tr: "tr_TR", en: "en_US" };

/** <head> içinde RSS akışının adresi */
export const feedLink = (locale: Locale) => ({ "application/rss+xml": paths[locale].rss });

/**
 * İki dilli sayfanın canonical adresi, dil eşleri, RSS akışı ve Markdown sürümü.
 * Next.js alternates alanını birleştirmediği için hepsi tek yerde verilir.
 */
export function languageAlternates(locale: Locale, urls: Record<Locale, string>) {
  return {
    canonical: urls[locale],
    languages: { tr: urls.tr, en: urls.en, "x-default": urls.tr },
    types: { ...feedLink(locale), "text/markdown": markdownPath(urls[locale]) },
  };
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
  /** Yazı sayfası: paylaşımda "makale" olarak ve tarihiyle görünür. */
  publishedTime?: string;
  /**
   * Arama sonucundaki başlık ve açıklama (lib/data/seo.ts). Sayfadaki başlık ve paylaşım kartı değişmez.
   * `alone`: başlığın sonuna site adı eklenmez (uzun yazı başlıkları için).
   */
  search?: SearchText & { alone?: boolean };
}): Metadata {
  const { locale, title, description, urls, ownImage, publishedTime, search } = options;
  const name = profiles[locale].name;
  return {
    title: search ? (search.alone ? { absolute: search.title } : search.title) : title,
    description: search?.description ?? description,
    alternates: languageAlternates(locale, urls),
    openGraph: {
      title: `${title} | ${name}`,
      description,
      url: urls[locale],
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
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
    alternates: { types: feedLink(locale) },
    openGraph: {
      title,
      description: profile.intro,
      type: "website",
      locale: OG_LOCALE[locale],
      // İngilizce kökün kendi görsel dosyası var (app/(en)/en/opengraph-image.tsx); açıkça yazılırsa onu ezer.
      ...(locale === "tr" && { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }] }),
    },
  };
}
