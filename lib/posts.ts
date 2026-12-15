import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { headings, updatedField, type Heading } from "./headings";
import type { Locale } from "./i18n";
import { PROJECT_TAGS, type ProjectTag } from "./types";

export interface Post {
  slug: string;
  title: string;
  summary: string;
  /** YYYY-AA-GG */
  date: string;
  /** Yazının ilgili olduğu proje sayfası */
  project?: string;
  minutes: number;
  /** "##" başlıkları; kimlikler rehype-slug ile aynı üretilir. */
  /** Konu etiketleri; projelerle aynı küme (AI, Otomasyon, Web, Güvenlik) */
  tags: ProjectTag[];
  toc: Heading[];
  updated?: string;
  draft: boolean;
}

/** Ana sayfada sabit duran yazı. Dosyada değil burada durur: Notion aktarımı yazı dosyasını baştan yazar. Sıralamayı ve RSS akışını etkilemez. */
export const PINNED_POST = "cyberguard-olcum-hatasi";

export const POSTS_DIR: Record<Locale, string> = { tr: "yazilar", en: "blog" };

/** `root` yalnızca testlerde değişir. En yeni yazı başta döner. */
export function getPosts(locale: Locale = "tr", root = process.cwd()): Post[] {
  const dir = path.join(root, "content", POSTS_DIR[locale]);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .flatMap((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      // Taslaklar yalnızca SHOW_DRAFTS=1 ile (yerel önizleme) görünür, canlı sitede yoktur.
      if (data.draft === true && process.env.SHOW_DRAFTS !== "1") return [];

      const fail = (message: string): never => {
        throw new Error(`content/${POSTS_DIR[locale]}/${file}: ${message}`);
      };
      if (!data.title || !data.summary) fail("title ve summary zorunlu");
      if (data.summary.length > 160) fail(`summary 160 karakteri geçiyor (${data.summary.length})`);
      if (!Array.isArray(data.tags) || !data.tags.length) fail(`en az bir etiket gerekli: ${PROJECT_TAGS.join(" | ")}`);
      for (const tag of data.tags) if (!PROJECT_TAGS.includes(tag)) fail(`etiket şunlardan biri olmalı: ${PROJECT_TAGS.join(" | ")}`);
      // YAML tırnaksız tarihi Date'e çevirir; metin olarak yazılması istenir.
      if (typeof data.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) fail('date "YYYY-AA-GG" biçiminde olmalı');

      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        summary: data.summary,
        date: data.date,
        project: data.project || undefined,
        tags: data.tags,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
        toc: headings(content),
        updated: updatedField(data.updated, fail),
        draft: data.draft === true,
      };
    })
    // Yeniden eskiye; aynı gün yazılanlar adına göre (iki dilde aynı sıra)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
