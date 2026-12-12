import GithubSlugger from "github-slugger";

export interface Heading {
  id: string;
  title: string;
}

/** "##" başlıkları; kimlikler sayfadaki rehype-slug çıktısıyla aynı üretilir. */
export function headings(markdown: string): Heading[] {
  const slugger = new GithubSlugger();
  return [...markdown.replace(/```[\s\S]*?```/g, "").matchAll(/^## (.+)$/gm)].map(([, title]) => ({
    id: slugger.slug(title.trim()),
    title: title.trim(),
  }));
}

/** İsteğe bağlı "updated" alanı: tırnak içinde YYYY-AA-GG */
export function updatedField(value: unknown, fail: (m: string) => never) {
  if (value === undefined || value === "") return undefined;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail('updated "YYYY-AA-GG" biçiminde olmalı');
  return value as string;
}
