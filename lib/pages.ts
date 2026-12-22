import { SERVICE_SLUGS, paths, type Locale } from "./i18n";
import { getPosts } from "./posts";
import { getProjects } from "./projects";

/** Sitenin tüm sayfaları, iki dildeki adresleriyle (site haritası ve .md sürümleri bunu kullanır). */
export function allPages(): Record<Locale, string>[] {
  return [
    { tr: paths.tr.home, en: paths.en.home },
    { tr: paths.tr.projects, en: paths.en.projects },
    { tr: paths.tr.about, en: paths.en.about },
    { tr: paths.tr.services, en: paths.en.services },
    ...Object.values(SERVICE_SLUGS).map((s) => ({ tr: paths.tr.service(s.tr), en: paths.en.service(s.en) })),
    { tr: paths.tr.resume, en: paths.en.resume },
    { tr: paths.tr.tools, en: paths.en.tools },
    { tr: paths.tr.blog, en: paths.en.blog },
    ...getPosts().map((p) => ({ tr: paths.tr.post(p.slug), en: paths.en.post(p.slug) })),
    ...getProjects().map((p) => ({ tr: paths.tr.project(p.slug), en: paths.en.project(p.slug) })),
  ];
}

/** Bir sayfanın Markdown sürümünün adresi: /projeler/x → /projeler/x.md, ana sayfa → /index.md */
export const markdownPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);
