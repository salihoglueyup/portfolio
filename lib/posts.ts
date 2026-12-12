import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import type { Locale } from "./i18n";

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
  toc: { id: string; title: string }[];
}

export function headings(markdown: string) {
  const slugger = new GithubSlugger();
  return [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/^## (.+)$/gm)].map(([, title]) => ({
    id: slugger.slug(title.trim()),
    title: title.trim(),
  }));
}

export const POSTS_DIR: Record<Locale, string> = { tr: "yazilar", en: "blog" };

/** `root` yalnızca testlerde değişir. En yeni yazı başta döner. */
export function getPosts(locale: Locale = "tr", root = process.cwd()): Post[] {
  const dir = path.join(root, "content", POSTS_DIR[locale]);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
    .flatMap((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      if (data.draft === true) return [];

      const fail = (message: string): never => {
        throw new Error(`content/${POSTS_DIR[locale]}/${file}: ${message}`);
      };
      if (!data.title || !data.summary) fail("title ve summary zorunlu");
      if (data.summary.length > 160) fail(`summary 160 karakteri geçiyor (${data.summary.length})`);
      // YAML tırnaksız tarihi Date'e çevirir; metin olarak yazılması istenir.
      if (typeof data.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) fail('date "YYYY-AA-GG" biçiminde olmalı');

      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title,
        summary: data.summary,
        date: data.date,
        project: data.project || undefined,
        minutes: Math.max(1, Math.round(content.split(/\s+/).length / 200)),
        toc: headings(content),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
