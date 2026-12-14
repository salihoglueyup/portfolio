import type { MetadataRoute } from "next";
import { profile } from "@/lib/data/profile";
import { LOCALES } from "@/lib/i18n";
import { allPages } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = allPages().map((page) => ({ ...page, tr: page.tr === "/" ? "" : page.tr }));

  return pages.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: `${profile.siteUrl}${page[locale]}`,
      alternates: { languages: { tr: `${profile.siteUrl}${page.tr}`, en: `${profile.siteUrl}${page.en}` } },
    })),
  );
}
