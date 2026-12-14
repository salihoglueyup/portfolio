import { servicesByLocale } from "./data/services";
import type { Locale } from "./i18n";
import { getPosts } from "./posts";
import { getProjects } from "./projects";
import type { Project, Service } from "./types";

// Hizmet, proje ve yazılar arasındaki bağlantılar etiketlerden çıkarılır; elle liste tutulmaz.

export const servicesForProject = (locale: Locale, project: Project) =>
  servicesByLocale[locale].filter((service) => project.tags.includes(service.tag));

export const postsForProject = (locale: Locale, slug: string) => getPosts(locale).filter((post) => post.project === slug);

export function postsForService(locale: Locale, service: Service) {
  const slugs = new Set(getProjects(locale).filter((p) => p.tags.includes(service.tag)).map((p) => p.slug));
  return getPosts(locale).filter((post) => post.tags.includes(service.tag) || (post.project && slugs.has(post.project)));
}

/** Bir yazının kronolojik komşuları: önceki = daha eski, sonraki = daha yeni (uçlarda yok). */
export function postNeighbours(locale: Locale, slug: string) {
  const list = getPosts(locale);
  const i = list.findIndex((p) => p.slug === slug);
  return { older: list[i + 1], newer: i > 0 ? list[i - 1] : undefined };
}

/** Sıradaki ve önceki proje (liste sırası, uçlarda başa sarar) */
export function neighbours(locale: Locale, slug: string) {
  const list = getProjects(locale);
  const i = list.findIndex((p) => p.slug === slug);
  return { prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length] };
}
