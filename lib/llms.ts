import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { faq } from "./data/faq";
import { profile } from "./data/profile";
import { certificates, education, experience, volunteering, type Entry } from "./data/resume";
import { services } from "./data/services";
import { getProjects } from "./projects";

/** Proje metnini düz yazıya indirir: yorumlar ve görseller atılır, başlıklar bir düzey iner. */
function body(slug: string) {
  const file = path.join(process.cwd(), "content", "projeler", `${slug}.mdx`);
  return matter(fs.readFileSync(file, "utf8"))
    .content.replace(/\r/g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^## /gm, "#### ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const entries = (list: Entry[]) =>
  list.map((e) => `- ${e.role}, ${e.place} (${e.period})${e.summary ? `: ${e.summary}` : ""}`);

/**
 * Yapay zekâ araçları için düz metin. `full` proje metinlerini ve özgeçmişi de ekler.
 * İçerik dosyalarından üretilir; ayrıca elle güncellenmez.
 */
export function llmsText(full: boolean) {
  const projects = getProjects();
  return [
    `# ${profile.name}`,
    "",
    `> ${profile.title}, ${profile.location}. ${profile.intro}`,
    "",
    ...profile.about,
    "",
    "## Hizmetler",
    ...services.map((s) => `- [${s.title}](${profile.siteUrl}/hizmetler/${s.slug}): ${s.description}`),
    "",
    "## Projeler",
    ...projects.flatMap((p) =>
      full
        ? [`### ${p.title}`, `${p.summary} (${profile.siteUrl}/projeler/${p.slug})`, `Teknolojiler: ${p.stack.join(", ")}`, "", body(p.slug), ""]
        : [`- [${p.title}](${profile.siteUrl}/projeler/${p.slug}): ${p.summary}`],
    ),
    "",
    ...(full
      ? [
          "## Deneyim",
          ...entries(experience),
          "",
          "## Eğitim",
          ...entries(education),
          "",
          "## Sertifikalar",
          ...entries(certificates),
          "",
          "## Gönüllülük",
          ...entries(volunteering),
          "",
        ]
      : []),
    "## Sık sorulan sorular",
    ...faq.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
    "## İletişim",
    `- E-posta: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    ...(full ? [] : ["", "## Ayrıntılı sürüm", `- [llms-full.txt](${profile.siteUrl}/llms-full.txt)`]),
    "",
  ].join("\n");
}

export const plainText = (text: string) =>
  new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
