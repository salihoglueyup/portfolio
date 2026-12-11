import { profile } from "./data/profile";
import { certificates, education } from "./data/resume";
import { services } from "./data/services";
import type { Project, Service } from "./types";

// Schema.org verileri. Yalnızca sitede de görünen, doğru bilgiler yazılır.

const url = (path = "") => `${profile.siteUrl}${path}`;
const personId = url("/#kisi");
const siteId = url("/#site");

const person = {
  "@type": "Person",
  "@id": personId,
  name: profile.name,
  url: url(),
  jobTitle: profile.title,
  description: profile.intro,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "İstanbul", addressCountry: "TR" },
  alumniOf: education.map((entry) => ({ "@type": "CollegeOrUniversity", name: entry.place })),
  knowsAbout: [...services.map((s) => s.title), ...profile.featuredSkills],
  knowsLanguage: "tr",
  hasCredential: certificates.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.role,
    recognizedBy: { "@type": "Organization", name: c.place },
  })),
  sameAs: [profile.github, profile.linkedin],
};

/** Her sayfada: kişi ve site */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": siteId, url: url(), name: profile.name, inLanguage: "tr", publisher: { "@id": personId } },
  ],
};

function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Ana sayfa", ""] as [string, string], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: url(path),
    })),
  };
}

const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });

export const aboutGraph = graph(
  { "@type": "ProfilePage", url: url("/hakkimda"), mainEntity: { "@id": personId }, isPartOf: { "@id": siteId } },
  breadcrumbs([["Hakkımda", "/hakkimda"]]),
);

export const projectListGraph = (projects: Project[]) =>
  graph(
    {
      "@type": "CollectionPage",
      url: url("/projeler"),
      isPartOf: { "@id": siteId },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: url(`/projeler/${p.slug}`),
        })),
      },
    },
    breadcrumbs([["Projeler", "/projeler"]]),
  );

export const projectGraph = (project: Project) =>
  graph(
    {
      "@type": project.repoUrl ? "SoftwareSourceCode" : "CreativeWork",
      name: project.title,
      description: project.summary,
      url: url(`/projeler/${project.slug}`),
      inLanguage: "tr",
      keywords: [...project.tags, ...project.stack].join(", "),
      author: { "@id": personId },
      ...(project.repoUrl && { codeRepository: project.repoUrl }),
      ...(project.start && { dateCreated: project.start }),
    },
    breadcrumbs([
      ["Projeler", "/projeler"],
      [project.title, `/projeler/${project.slug}`],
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

export const serviceGraph = (service: Service) =>
  graph(
    {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: url(`/hizmetler/${service.slug}`),
      provider: { "@id": personId },
      areaServed: { "@type": "Country", name: "Türkiye" },
    },
    breadcrumbs([[service.title, `/hizmetler/${service.slug}`]]),
  );
