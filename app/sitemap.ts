import type { MetadataRoute } from "next";
import { profile } from "@/lib/data/profile";
import { LOCALES, SERVICE_SLUGS, paths, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Record<Locale, string>[] = [
    { tr: "", en: paths.en.home },
    { tr: paths.tr.projects, en: paths.en.projects },
    { tr: paths.tr.about, en: paths.en.about },
    ...Object.values(SERVICE_SLUGS).map((s) => ({ tr: paths.tr.service(s.tr), en: paths.en.service(s.en) })),
    ...getProjects().map((p) => ({ tr: paths.tr.project(p.slug), en: paths.en.project(p.slug) })),
  ];

  return pages.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: `${profile.siteUrl}${page[locale]}`,
      alternates: { languages: { tr: `${profile.siteUrl}${page.tr}`, en: `${profile.siteUrl}${page.en}` } },
    })),
  );
}
