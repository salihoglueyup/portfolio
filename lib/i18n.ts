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
    post: (slug: string) => `/en/blog/${slug}`,
    project: (slug: string) => `/en/projects/${slug}`,
    service: (slug: string) => `/en/services/${slug}`,
    section: (id: string) => `/en#${id}`,
  },
};

/** Bulunulan adresin diğer dildeki karşılığı. Proje ve yazı adları iki dilde aynıdır. */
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
  if (post) return paths[to].post(post);

  const project = pathname.startsWith(paths[from].project("")) && pathname.slice(paths[from].project("").length);
  if (project) return paths[to].project(project);

  const service = pathname.startsWith(paths[from].service("")) && pathname.slice(paths[from].service("").length);
  const match = service && Object.values(SERVICE_SLUGS).find((slugs) => slugs[from] === service);
  if (match) return paths[to].service(match[to]);

  return paths[to].home;
}
