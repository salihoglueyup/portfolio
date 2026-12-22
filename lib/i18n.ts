import { enPostSlug, enProjectSlug, postIdFromEn, projectIdFromEn } from "./data/adresler";
import known from "./generated/yollar.json";

const knownPaths = new Set<string>(known);

export type Locale = "tr" | "en";

export const LOCALES: Locale[] = ["tr", "en"];

/** Hizmet adresleri iki dilde farklıdır; dil değiştirirken eşleştirmek için. */
export const SERVICE_SLUGS: Record<string, Record<Locale, string>> = {
  ai: { tr: "yapay-zeka-ve-rag", en: "ai-and-rag" },
  automation: { tr: "otomasyon", en: "automation" },
  web: { tr: "web-uygulamasi", en: "web-apps" },
  security: { tr: "guvenlik", en: "security" },
};

export const paths = {
  tr: {
    home: "/",
    projects: "/projeler",
    about: "/hakkimda",
    blog: "/yazilar",
    resume: "/ozgecmis",
    tools: "/araclar",
    services: "/hizmetler",
    rss: "/rss.xml",
    post: (slug: string) => `/yazilar/${slug}`,
    project: (slug: string) => `/projeler/${slug}`,
    service: (slug: string) => `/hizmetler/${slug}`,
    section: (id: string) => `/#${id}`,
  },
  en: {
    home: "/en",
    projects: "/en/projects",
    about: "/en/about",
    blog: "/en/blog",
    resume: "/en/resume",
    tools: "/en/tools",
    services: "/en/services",
    rss: "/en/rss.xml",
    // Yazı ve projeler kimlikle (Türkçe dosya adı) çağrılır; adres İngilizce adıdır (lib/data/adresler.ts).
    post: (id: string) => `/en/blog/${enPostSlug(id)}`,
    project: (id: string) => `/en/projects/${enProjectSlug(id)}`,
    service: (slug: string) => `/en/services/${slug}`,
    section: (id: string) => `/en#${id}`,
  },
};

/** Bulunulan adresin diğer dildeki karşılığı. Proje ve yazıların İngilizce adları lib/data/adresler.ts'te. */
export function switchPath(pathname: string, to: Locale) {
  const from: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "tr";
  if (from === to) return pathname;

  if (pathname === paths[from].projects) return paths[to].projects;
  if (pathname === paths[from].about) return paths[to].about;

  if (pathname === paths[from].blog) return paths[to].blog;
  if (pathname === paths[from].resume) return paths[to].resume;
  if (pathname === paths[from].tools) return paths[to].tools;
  if (pathname === paths[from].services) return paths[to].services;
  const post = pathname.startsWith(paths[from].post("")) && pathname.slice(paths[from].post("").length);
  // Bilinmeyen yazı ya da projede (404 sayfası) karşı dildeki liste açılır.
  if (post) {
    const target = paths[to].post(from === "en" ? postIdFromEn(post) : post);
    return knownPaths.has(target) ? target : paths[to].blog;
  }

  const project = pathname.startsWith(paths[from].project("")) && pathname.slice(paths[from].project("").length);
  if (project) {
    const target = paths[to].project(from === "en" ? projectIdFromEn(project) : project);
    return knownPaths.has(target) ? target : paths[to].projects;
  }

  const service = pathname.startsWith(paths[from].service("")) && pathname.slice(paths[from].service("").length);
  const match = service && Object.values(SERVICE_SLUGS).find((slugs) => slugs[from] === service);
  if (match) return paths[to].service(match[to]);
  if (service) return paths[to].services;

  return paths[to].home;
}
