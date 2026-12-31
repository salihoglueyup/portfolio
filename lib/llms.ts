import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { flowText, getHub } from "./data/flows";
import { allFaq } from "./data/faq";
import { profiles } from "./data/profile";
import { resume, type Entry } from "./data/resume";
import { servicesByLocale } from "./data/services";
import { metin, type Donem } from "./donem";
import { paths, type Locale } from "./i18n";
import { POSTS_DIR, getPosts } from "./posts";
import { TOOL_LINES } from "./tools/metin";
import { markdownPath } from "./pages";
import { CONTENT, getProjects } from "./projects";
import { ui } from "./ui";

/** MDX metnini düz Markdown'a indirir: yorumlar ve görseller atılır, akış ve şemalar yazıya çevrilir, gömülü demoların yerine sayfada oldukları yazılır, bağlantılar tam adres olur. `demote` başlıkları iki düzey indirir. */
export function body(dir: string, slug: string, demote = true) {
  const file = path.join(process.cwd(), "content", dir, `${slug}.mdx`);
  return matter(fs.readFileSync(file, "utf8"))
    .content.replace(/\r/g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<Akis proje="([^"]+)" locale="(tr|en)" \/>/g, (_, slug: string, locale: Locale) => flowText(slug, locale))
    .replace(/<Merkez proje="([^"]+)" locale="(tr|en)" \/>/g, (_, slug: string, locale: Locale) => getHub(slug, locale).label)
    .replace(/\]\(\//g, `](${profiles.tr.siteUrl}/`)
    // Çizimin akışı hemen altında yazıyla duruyor
    .replace(/^<Pafta [^>]*\/>\s*$/gm, "")
    // Gömülü demo (ör. <LeakDemo />) düz metinde çalışmaz; "aşağıda deneyebilirsin" diyen cümle boşa düşmesin.
    .replace(/^<[A-Z][^>]*locale="(tr|en)"[^>]*\/>\s*$/gm, (_, locale: Locale) => (locale === "tr" ? "(Etkileşimli araç, sayfada deneyebilirsin.)\n" : "(Interactive tool, try it on the page.)\n"))
    .replace(/^<[A-Z][^>]*\/>\s*$/gm, "")
    .replace(/^## /gm, demote ? "#### " : "## ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export const entries = (list: Entry[]) =>
  list.map((e) => `- ${e.role}, ${e.place}${e.mode ? `, ${e.mode}` : ""} (${e.period})${e.summary ? `: ${e.summary}` : ""}`);

/**
 * Yapay zekâ araçları için düz metin. `full` proje metinlerini ve özgeçmişi de ekler.
 * İçerik dosyalarından üretilir; ayrıca elle güncellenmez.
 */
export function llmsText(locale: Locale, full: boolean, donem: Donem) {
  const profile = profiles[locale];
  const t = ui[locale];
  const base = profile.siteUrl;
  const prefix = locale === "en" ? "/en" : "";
  const history = resume[locale];

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.title}, ${profile.location}. ${profile.intro}`,
    "",
    ...profile.about,
    metin(profile.availability, donem),
    "",
    `## ${t.hiring.title}`,
    ...profile.hiring.map(([name, value]) => `- ${name}: ${metin(value, donem)}`),
    "",
    `## ${t.nav.services}`,
    ...servicesByLocale[locale].map((s) => `- [${s.title}](${base}${markdownPath(paths[locale].service(s.slug))}): ${s.description}`),
    "",
    `## ${t.command.pages}`,
    `- [${t.servicesPage.title}](${base}${markdownPath(paths[locale].services)}): ${t.servicesPage.description}`,
    `- [${t.about.title}](${base}${markdownPath(paths[locale].about)}): ${t.about.description}`,
    `- [${t.resume.title}](${base}${markdownPath(paths[locale].resume)}): ${t.resume.description}`,
    `- [${t.tools.title}](${base}${markdownPath(paths[locale].tools)}): ${t.tools.description}`,
    ...TOOL_LINES[locale].map((line) => `  ${line}`),
    "",
    `## ${t.nav.projects}`,
    ...getProjects(locale).flatMap((p) => {
      const link = `${base}${markdownPath(paths[locale].project(p.slug))}`;
      return full
        ? [`### ${p.title}`, `${p.summary} (${link})`, `${t.projects.technologies}: ${p.stack.join(", ")}`, "", body(CONTENT[locale].dir, p.slug), ""]
        : [`- [${p.title}](${link}): ${p.summary}`];
    }),
    "",
    `## ${t.blog.title}`,
    ...getPosts(locale).flatMap((post) => {
      const link = `${base}${markdownPath(paths[locale].post(post.slug))}`;
      return full
        ? [`### ${post.title}`, `${post.summary} (${link})`, "", body(POSTS_DIR[locale], post.slug), ""]
        : [`- [${post.title}](${link}): ${post.summary}`];
    }),
    "",
    ...(full
      ? [
          `## ${t.about.experience}`,
          ...entries(history.experience),
          "",
          `## ${t.about.education}`,
          ...entries(history.education),
          "",
          `## ${t.about.certificates}`,
          ...entries(history.certificates),
          "",
          `## ${t.about.volunteering}`,
          ...entries(history.volunteering),
          "",
        ]
      : []),
    `## ${t.faq.title}`,
    ...allFaq(locale, donem).flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    `## ${t.nav.contact}`,
    `- ${t.footer.email}: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "",
    ...(full ? [] : [`- [llms-full.txt](${base}${prefix}/llms-full.txt)`]),
    `- [${locale === "tr" ? "English" : "Türkçe"}](${base}${locale === "tr" ? "/en" : ""}/llms.txt)`,
    "",
  ].join("\n");
}

export const plainText = (text: string) =>
  new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
