import { profile as base, profiles } from "./data/profile";
import { resume } from "./data/resume";
import { servicesByLocale } from "./data/services";
import { paths, type Locale } from "./i18n";
import type { Post } from "./posts";
import type { Project, Service } from "./types";
import { ui } from "./ui";

// Schema.org verileri. Yalnızca sitede de görünen, doğru bilgiler yazılır.

const url = (path = "") => `${base.siteUrl}${path === "/" ? "" : path}`;
const personId = url("/#kisi");
const siteId = url("/#site");
const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Her sayfada: kişi ve site */
export function siteGraph(locale: Locale) {
  const profile = profiles[locale];
  return graph(
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: url(),
      jobTitle: profile.title,
      description: profile.intro,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" },
      alumniOf: resume[locale].education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.place })),
      knowsAbout: [...servicesByLocale[locale].map((s) => s.title), ...profile.featuredSkills],
      knowsLanguage: ["tr", "en"],
      hasCredential: resume[locale].certificates.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.role,
        recognizedBy: { "@type": "Organization", name: c.place },
      })),
      sameAs: [profile.github, profile.linkedin],
    },
    { "@type": "WebSite", "@id": siteId, url: url(), name: profile.name, inLanguage: ["tr", "en"], publisher: { "@id": personId } },
  );
}

function breadcrumbs(locale: Locale, items: [name: string, path: string][]) {
  const all: [string, string][] = [[ui[locale].breadcrumbHome, paths[locale].home], ...items];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(path) })),
  };
}

export const aboutGraph = (locale: Locale) =>
  graph(
    { "@type": "ProfilePage", url: url(paths[locale].about), inLanguage: locale, mainEntity: { "@id": personId }, isPartOf: { "@id": siteId } },
    breadcrumbs(locale, [[ui[locale].about.title, paths[locale].about]]),
  );

export const projectListGraph = (locale: Locale, projects: Project[]) =>
  graph(
    {
      "@type": "CollectionPage",
      url: url(paths[locale].projects),
      inLanguage: locale,
      isPartOf: { "@id": siteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: url(paths[locale].project(p.slug)),
        })),
      },
    },
    breadcrumbs(locale, [[ui[locale].projects.pageTitle, paths[locale].projects]]),
  );

export const projectGraph = (locale: Locale, project: Project, services: Service[] = []) =>
  graph(
    {
      "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
      name: project.title,
      description: project.summary,
      url: url(paths[locale].project(project.slug)),
      inLanguage: locale,
      keywords: [...project.tags, ...project.stack].join(", "),
      author: { "@id": personId },
      ...(project.repoUrl && { codeRepository: project.repoUrl }),
      ...(project.start && { dateCreated: project.start }),
      ...(project.updated && { dateModified: project.updated }),
      ...(services.length > 0 && {
        about: services.map((s) => ({ "@type": "Service", name: s.title, url: url(paths[locale].service(s.slug)) })),
      }),
    },
    breadcrumbs(locale, [
      [ui[locale].projects.pageTitle, paths[locale].projects],
      [project.title, paths[locale].project(project.slug)],
    ]),
  );

export const postListGraph = (locale: Locale) =>
  graph(
    { "@type": "Blog", url: url(paths[locale].blog), inLanguage: locale, isPartOf: { "@id": siteId }, author: { "@id": personId } },
    breadcrumbs(locale, [[ui[locale].blog.title, paths[locale].blog]]),
  );

export const postGraph = (locale: Locale, post: Post) =>
  graph(
    {
      "@type": "BlogPosting",
      headline: post.title,
      description: post.summary,
      url: url(paths[locale].post(post.slug)),
      mainEntityOfPage: url(paths[locale].post(post.slug)),
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      ...(post.project && { about: { "@type": "CreativeWork", url: url(paths[locale].project(post.project)) } }),
      inLanguage: locale,
      author: { "@id": personId },
      isPartOf: { "@id": siteId },
    },
    breadcrumbs(locale, [
      [ui[locale].blog.title, paths[locale].blog],
      [post.title, paths[locale].post(post.slug)],
    ]),
  );

export const faqGraph = (items: { question: string; answer: string }[]) =>
  graph({
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  });

export const serviceGraph = (locale: Locale, service: Service) =>
  graph(
    {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: url(paths[locale].service(service.slug)),
      provider: { "@id": personId },
      areaServed: { "@type": "Country", name: "Türkiye" },
    },
    breadcrumbs(locale, [
      [ui[locale].servicesPage.title, paths[locale].services],
      [service.title, paths[locale].service(service.slug)],
    ]),
  );

export const servicesPageGraph = (locale: Locale) =>
  graph(
    {
      "@type": "CollectionPage",
      name: ui[locale].servicesPage.title,
      url: url(paths[locale].services),
      hasPart: servicesByLocale[locale].map((s) => ({ "@type": "Service", name: s.title, url: url(paths[locale].service(s.slug)) })),
    },
    breadcrumbs(locale, [[ui[locale].servicesPage.title, paths[locale].services]]),
  );

export const toolsGraph = (locale: Locale) =>
  graph(
    { "@type": "WebPage", name: ui[locale].tools.title, url: url(paths[locale].tools), inLanguage: locale, isPartOf: { "@id": siteId } },
    breadcrumbs(locale, [[ui[locale].tools.title, paths[locale].tools]]),
  );
