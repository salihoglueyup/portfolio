import { RESUME_PROJECTS } from "./data/oneCikan";
import type { Locale } from "./i18n";
import { getProjects } from "./projects";

/** Özgeçmişteki projeler, basılacak başlık ve metinleriyle. Listedeki adres ve maddelerin iki dilde de bulunduğunu lib/projects.test.ts denetler. */
export function resumeProjects(locale: Locale) {
  const all = getProjects(locale);
  return RESUME_PROJECTS.map(({ slug, lines, title, text }) => {
    const project = all.find((p) => p.slug === slug)!;
    const done = lines.length ? [...lines.map((i) => project.highlights[i]), project.note].filter(Boolean).join(" ") : undefined;
    return { ...project, title: title?.[locale] ?? project.title, text: done ?? text?.[locale] ?? project.summary };
  });
}
