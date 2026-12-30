import type { Brief } from "../brief";
import type { Locale } from "../i18n";

// İletişim formundaki talebi Notion'daki "Talepler" tablosuna yazar (scripts/notion/kur.mjs kurar).
const text = (content: string) => ({ rich_text: content ? [{ text: { content: content.slice(0, 2000) } }] : [] });

export async function saveBrief(locale: Locale, brief: Brief) {
  const res = await fetch("https://api.notion.com/v1/pages", {
    signal: AbortSignal.timeout(10_000),
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
      "Notion-Version": "2026-03-11",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      parent: { data_source_id: process.env.NOTION_TALEPLER_ID },
      properties: {
        Başlık: { title: [{ text: { content: [brief.service, brief.company || brief.name || brief.email].filter(Boolean).join(" · ").slice(0, 200) } }] },
        Durum: { select: { name: "Yeni" } },
        Konu: text(brief.service),
        "E-posta": { email: brief.email },
        Ad: text(brief.name),
        Kurum: text(brief.company),
        Zaman: text(brief.timeline),
        Bütçe: text(brief.budget),
        Dil: { select: { name: locale } },
        Tarih: { date: { start: new Date().toISOString() } },
      },
      markdown: brief.message,
    }),
  });
  if (!res.ok) throw new Error(`Notion ${res.status}`);
}
