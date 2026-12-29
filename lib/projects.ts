import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { headings, updatedField } from "./headings";
import type { Locale } from "./i18n";
import { terimler } from "./terimler";
import { PROJECT_STATUSES, PROJECT_TAGS, PROJECT_TYPES, type Project } from "./types";
import { label, ui } from "./ui";

function oneOf<T extends string>(list: readonly T[], value: unknown, fail: (m: string) => never, field: string) {
  if (value === undefined || value === "") return undefined;
  if (!list.includes(value as T)) fail(`${field} şunlardan biri olmalı: ${list.join(" | ")}`);
  return value as T;
}

// Her dilin kendi klasörü vardır.
export const CONTENT = { tr: { dir: "projeler" }, en: { dir: "projects" } };

/** "Benim rolüm" bölümünün maddeleri, düz yazı olarak */
const roleItems = (content: string) =>
  content.match(/^## (?:Benim rolüm|My role)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/m)?.[1].match(/^- .+$/gm)?.map((line) => line.slice(2).replaceAll("**", "").trim()) ?? [];

function read(root: string, locale: Locale, file: string): Project | null {
  const dir = path.join(root, "content", CONTENT[locale].dir);
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
  if (data.draft === true) return null;

  // Hatalı dosya sessizce yayınlanmasın: build burada durur.
  const fail = (message: string): never => {
    throw new Error(`content/${CONTENT[locale].dir}/${file}: ${message}`);
  };
  if (!data.title || !data.summary) fail("title ve summary zorunlu");
  if (data.summary.length > 160) fail(`summary 160 karakteri geçiyor (${data.summary.length})`);
  if (!data.tags?.length) fail("en az bir etiket gerekli");
  for (const tag of data.tags) oneOf(PROJECT_TAGS, tag, fail, "tags");
  if (data.cover) {
    if (!data.coverAlt) fail("cover varsa coverAlt zorunlu");
    if (!fs.existsSync(path.join(root, "public", data.cover))) fail(`kapak görseli bulunamadı: ${data.cover}`);
  }

  const type = oneOf(PROJECT_TYPES, data.type, fail, "type");

  return {
    slug: file.replace(/\.mdx$/, ""),
    title: data.title,
    summary: data.summary,
    tags: data.tags,
    stack: data.stack ?? [],
    order: data.order ?? 100,
    start: data.start || undefined,
    end: data.end || undefined,
    role: data.role || undefined,
    type,
    status: oneOf(PROJECT_STATUSES, data.status, fail, "status"),
    liveUrl: data.liveUrl || undefined,
    // Şirket projesinde depo linki hiçbir zaman gösterilmez.
    repoUrl: type === "şirket" ? undefined : data.repoUrl || undefined,
    cover: data.cover ? { src: data.cover, alt: data.coverAlt } : undefined,
    note: data.note || undefined,
    highlights: roleItems(content),
    toc: headings(content),
    terms: terimler(`${data.summary}\n${content}`),
    updated: updatedField(data.updated, fail),
  };
}

/** `root` yalnızca testlerde değişir. */
export function getProjects(locale: Locale = "tr", root = process.cwd()): Project[] {
  const dir = path.join(root, "content", CONTENT[locale].dir);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => read(root, locale, file))
    .filter((project) => project !== null)
    .sort((a, b) => a.order - b.order);
}

/** Projenin alanı ve varsa eğitim çalışması olduğu, tek satırda: "Yapay zekâ, eğitim projesi" */
export const projectKind = (locale: Locale, { tags, type }: Pick<Project, "tags" | "type">) =>
  [...tags.map((tag) => label(locale, tag)), ...(type === "eğitim" ? [ui[locale].projects.educational] : [])].join(", ");

/** Projede açılıp bakılabilecek ne olduğu: "canlı · kodu açık" */
export const projectLinksNote = (locale: Locale, { liveUrl, repoUrl }: Pick<Project, "liveUrl" | "repoUrl">) =>
  [liveUrl && ui[locale].projects.isLive, repoUrl && ui[locale].projects.isOpen].filter(Boolean).join(" · ");

/** Listelerdeki bilgi satırı: alanı, sonra açılıp bakılabilecekler */
export const projectNote = (locale: Locale, project: Pick<Project, "tags" | "type" | "liveUrl" | "repoUrl">) =>
  [projectKind(locale, project), projectLinksNote(locale, project)].filter(Boolean).join(" · ");

/** Listelerde gösterilen kısım (components/ui/ProjeSatirlari.tsx) */
export const projectLine = (locale: Locale, project: Project) => ({
  slug: project.slug,
  title: project.title,
  summary: project.summary,
  tags: project.tags,
  stack: project.stack,
  note: projectNote(locale, project),
});
