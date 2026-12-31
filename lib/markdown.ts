import { clientFaq, servicesFaq } from "./data/faq";
import { profiles } from "./data/profile";
import { flowText } from "./data/flows";
import { resume } from "./data/resume";
import { servicesByLocale } from "./data/services";
import { metin, type Donem } from "./donem";
import { paths, type Locale } from "./i18n";
import { body, entries, llmsText } from "./llms";
import { markdownPath } from "./pages";
import { POSTS_DIR, getPosts } from "./posts";
import { CONTENT, getProjects } from "./projects";
import { postsForService } from "./related";
import { resumeProjects } from "./resumeProjects";
import { serviceFaq } from "./serviceFaq";
import { TOOL_LINES } from "./tools/metin";
import type { Service } from "./types";
import { label, ui } from "./ui";

// Sayfaların yapay zekâ araçları için düz Markdown sürümü (/<adres>.md).
// İçerik sayfadakinin aynısıdır; menü, görsel ve süsleme yoktur.

const LABELS = {
  tr: { source: "Sayfa", author: "Yazar", date: "Tarih", stack: "Teknolojiler" },
  en: { source: "Page", author: "Author", date: "Date", stack: "Technologies" },
};

function page(locale: Locale, path: string, lines: (string | false | undefined)[]) {
  const url = `${profiles[locale].siteUrl}${path === "/" ? "" : path}`;
  return [...lines.filter((line) => line !== false && line !== undefined), "", `${LABELS[locale].source}: ${url}`, ""].join("\n");
}

const link = (locale: Locale, title: string, path: string, note?: string) =>
  `- [${title}](${profiles[locale].siteUrl}${markdownPath(path)})${note ? `: ${note}` : ""}`;

const scenarioLines = (locale: Locale, { scenario }: Service) => [`- ${ui[locale].scenario.today}: ${scenario.today}`, `- ${ui[locale].scenario.after}: ${scenario.after}`];

/** Adresin Markdown sürümü; sayfa yoksa null. */
export function markdownFor(path: string, donem: Donem): string | null {
  const locale: Locale = path === "/en" || path.startsWith("/en/") ? "en" : "tr";
  const p = paths[locale];
  const t = ui[locale];
  const L = LABELS[locale];
  const profile = profiles[locale];

  if (path === p.home) return llmsText(locale, false, donem);

  if (path === p.projects)
    return page(locale, path, [
      `# ${t.projects.pageTitle}`,
      "",
      t.projects.pageLead,
      "",
      ...getProjects(locale).map((pr) => link(locale, pr.title, p.project(pr.slug), pr.summary)),
    ]);

  if (path === p.blog)
    return page(locale, path, [
      `# ${t.blog.title}`,
      "",
      t.blog.lead,
      "",
      ...getPosts(locale).map((post) => link(locale, post.title, p.post(post.slug), `${post.date} · ${post.summary}`)),
    ]);

  if (path === p.services)
    return page(locale, path, [
      `# ${t.servicesPage.heading}`,
      "",
      t.servicesPage.lead,
      "",
      ...servicesByLocale[locale].map((s) => link(locale, s.title, p.service(s.slug), `${s.question} ${s.description}`)),
      "",
      `## ${t.scenario.title}`,
      t.scenario.lead,
      ...servicesByLocale[locale].flatMap((s) => ["", `### ${s.scenario.title}`, ...scenarioLines(locale, s)]),
      ...servicesFaq(locale, donem).flatMap(({ question, answer }) => ["", `## ${question}`, answer]),
    ]);

  if (path === p.tools)
    return page(locale, path, [
      `# ${t.tools.title}`,
      "",
      t.tools.lead,
      "",
      ...TOOL_LINES[locale],
    ]);

  if (path === p.about || path === p.resume) {
    const history = resume[locale];
    return page(locale, path, [
      `# ${profile.name}`,
      "",
      `> ${profile.title}, ${profile.location}`,
      "",
      ...(path === p.resume ? profile.resumeSummary : profile.about),
      path === p.resume ? profile.resumeAvailability : metin(profile.availability, donem),
      ...(path === p.resume ? [`${profile.workMode}.`] : []),
      "",
      ...(path === p.about ? [`## ${t.hiring.title}`, ...profile.hiring.map(([name, value]) => `- ${name}: ${metin(value, donem)}`), ""] : []),
      ...(path === p.resume ? [`## ${t.resume.skills}`, ...profile.skillGroups.map((g) => `- ${g.title}: ${g.items.join(", ")}`), `- ${t.resume.languages}: ${profile.languages}`, ""] : []),
      `## ${t.about.experience}`,
      ...entries(history.experience),
      "",
      ...(path === p.resume ? [`## ${t.resume.projects}`, ...resumeProjects(locale).map((pr) => link(locale, pr.title, p.project(pr.slug), pr.text)), ""] : []),
      `## ${t.about.education}`,
      ...entries(history.education),
      "",
      `## ${t.about.certificates}`,
      ...entries(history.certificates),
      "",
      `## ${t.about.volunteering}`,
      ...entries(history.volunteering),
    ]);
  }

  const project = getProjects(locale).find((pr) => path === p.project(pr.slug));
  if (project)
    return page(locale, path, [
      `# ${project.title}`,
      "",
      `> ${project.summary}`,
      "",
      `- ${t.projects.type}: ${project.type ? label(locale, project.type) : "-"}`,
      project.role && `- ${t.projects.role}: ${project.role}`,
      `- ${L.stack}: ${project.stack.join(", ")}`,
      project.repoUrl && `- ${t.projects.code}: ${project.repoUrl}`,
      "",
      body(CONTENT[locale].dir, project.slug, false),
    ]);

  const post = getPosts(locale).find((po) => path === p.post(po.slug));
  if (post)
    return page(locale, path, [
      `# ${post.title}`,
      "",
      `> ${post.summary}`,
      "",
      `${L.author}: ${profile.name} · ${L.date}: ${post.date}`,
      "",
      body(POSTS_DIR[locale], post.slug, false),
    ]);

  const service = servicesByLocale[locale].find((s) => path === p.service(s.slug));
  if (service) {
    const faq = serviceFaq(locale, service);
    const related = getProjects(locale).filter((pr) => pr.tags.includes(service.tag));
    const posts = postsForService(locale, service);
    return page(locale, path, [
      `# ${service.title}`,
      "",
      `> ${service.question} ${service.description}`,
      ...Object.values(faq).flatMap(({ question, items }) => ["", `## ${question}`, ...items.map((item) => `- ${item}`)]),
      "",
      `## ${t.service.flow}`,
      t.scenario.single,
      "",
      `### ${service.scenario.title}`,
      ...scenarioLines(locale, service),
      "",
      flowText(service.flow, locale),
      ...clientFaq(locale, donem).flatMap(({ question, answer }) => ["", `## ${question}`, answer]),
      ...(related.length ? ["", `## ${t.service.related}`, ...related.map((pr) => link(locale, pr.title, p.project(pr.slug), pr.summary))] : []),
      ...(posts.length ? ["", `## ${t.service.posts}`, ...posts.map((po) => link(locale, po.title, p.post(po.slug)))] : []),
      "",
      `${t.nav.contact}: ${profile.email}`,
    ]);
  }

  return null;
}
