import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { headings, updatedField } from "./headings";
import type { Locale } from "./i18n";
import { PROJECT_STATUSES, PROJECT_TAGS, PROJECT_TYPES, PROJECT_VISUALS, type Project } from "./types";

function oneOf<T extends string>(list: readonly T[], value: unknown, fail: (m: string) => never, field: string) {
  if (value === undefined || value === "") return undefined;
  if (!list.includes(value as T)) fail(`${field} şunlardan biri olmalı: ${list.join(" | ")}`);
  return value as T;
}

/** Gövdeden bir "## Başlık" bölümünü yorumlar ve markdown işaretleri olmadan döndürür. */
function section(body: string, heading: string) {
  const clean = body.replace(/\r/g, "").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const part = clean.split(/^## /m).find((chunk) => chunk.split("\n")[0].trim() === heading);
  return (part?.split("\n").slice(1).join("\n").trim() ?? "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\[(.+?)\]\(.+?\)/g, "$1");
}

// Her dilin kendi klasörü ve rol başlığı vardır.
export const CONTENT = { tr: { dir: "projeler", role: "Benim rolüm" }, en: { dir: "projects", role: "My role" } };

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
    featured: data.featured === true,
    visual: oneOf(PROJECT_VISUALS, data.visual, fail, "visual") ?? "dashboard",
    start: data.start || undefined,
    end: data.end || undefined,
    role: data.role || undefined,
    type,
    status: oneOf(PROJECT_STATUSES, data.status, fail, "status"),
    liveUrl: data.liveUrl || undefined,
    // Şirket projesinde depo linki hiçbir zaman gösterilmez.
    repoUrl: type === "şirket" ? undefined : data.repoUrl || undefined,
    cover: data.cover ? { src: data.cover, alt: data.coverAlt } : undefined,
    problem: section(content, "Problem").split("\n\n")[0] || undefined,
    highlights: section(content, CONTENT[locale].role)
      .split("\n")
      .filter((line) => line.startsWith("- "))
      .map((line) => line.slice(2)),
    toc: headings(content),
    updated: updatedField(data.updated, fail),
  };
}

/** `root` yalnızca testlerde değişir. */
export function getProjects(locale: Locale = "tr", root = process.cwd()): Project[] {
  const dir = path.join(root, "content", CONTENT[locale].dir);
  const projects = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .map((file) => read(root, locale, file))
    .filter((project) => project !== null)
    .sort((a, b) => a.order - b.order);

  if (projects.filter((p) => p.featured).length > 3) {
    throw new Error("content/projeler: en fazla 3 proje featured: true olabilir");
  }
  return projects;
}
