import { createHash } from "node:crypto";
import { profiles } from "./data/profile";
import { RESUME_UPDATED, resume } from "./data/resume";
import type { Locale } from "./i18n";
import { resumeProjects } from "./resumeProjects";
import { ui } from "./ui";

/**
 * Özgeçmişte basılan bilgilerin kısa özeti. Sayfa bunu `data-ozet` olarak taşır, scripts/ozgecmis-pdf.mjs bastığı sayfanınkini
 * kaydeder; böylece eski bir derlemeden basılan PDF taze sayılmaz (lib/ozgecmisPdf.test.ts).
 */
export function resumeHash(locale: Locale) {
  const { name, title, resumeAvailability, workMode, resumeSummary, skillGroups, languages, location, email, github, linkedin, siteUrl } = profiles[locale];
  const projects = resumeProjects(locale).map((p) => [p.title, p.text, p.stack.slice(0, 4), p.liveUrl, p.repoUrl]);
  const t = ui[locale];
  const printed = [name, title, resumeAvailability, workMode, resumeSummary, skillGroups, languages, location, email, github, linkedin, siteUrl, resume[locale], projects, t.resume, t.about, RESUME_UPDATED];
  return createHash("sha256").update(JSON.stringify(printed)).digest("hex").slice(0, 16);
}
