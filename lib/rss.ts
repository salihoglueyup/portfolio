import { profiles } from "./data/profile";
import { paths, type Locale } from "./i18n";
import { getPosts } from "./posts";
import { ui } from "./ui";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function rssResponse(locale: Locale) {
  const profile = profiles[locale];
  const items = getPosts(locale).map((post) => {
    const link = `${profile.siteUrl}${paths[locale].post(post.slug)}`;
    // Kimlik adresle değişmesin: İngilizce yazıların adresi sonradan İngilizceye çevrildi (lib/data/adresler.ts).
    const guid = locale === "en" ? `<guid isPermaLink="false">${profile.siteUrl}/en/blog/${post.slug}</guid>` : `<guid>${link}</guid>`;
    return `<item><title>${escape(post.title)}</title><link>${link}</link>${guid}<description>${escape(post.summary)}</description><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate></item>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0"><channel><title>${escape(`${profile.name} | ${ui[locale].blog.title}`)}</title><link>${profile.siteUrl}${paths[locale].blog}</link><description>${escape(ui[locale].blog.lead)}</description><language>${locale}</language>${items.join("")}</channel></rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
