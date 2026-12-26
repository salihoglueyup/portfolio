import { ArrowUpRight } from "lucide-react";
import { Bilgi } from "@/components/ui/Bilgi";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { postDate } from "@/components/views/postDate";
import { extraRepos } from "@/lib/data/opensource";
import { getRepos, repoNameFromUrl } from "@/lib/github";
import { getProjects } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** GitHub'daki izinli depolar (lib/github.ts). GitHub'a ulaşılamazsa dil ve tarih olmadan yedek liste görünür. */
export async function OpenSource({ locale }: { locale: Locale }) {
  const t = ui[locale].openSource;
  const repos = await getRepos();
  if (!repos.length) return null;
  // Depo bir projeye bağlıysa açıklama olarak projenin kendi özeti (sayfanın dilinde) kullanılır.
  const summaries = new Map(getProjects(locale).map((p) => [repoNameFromUrl(p.repoUrl), p.summary]));

  return (
    <Bolum id="acik-kaynak" title={t.title}>
      <Satir>
        <p>{t.lead}</p>
      </Satir>
      <ul>
        {repos.map((repo) => {
          const key = repo.name.toLowerCase();
          const summary = summaries.get(key) ?? extraRepos[key]?.[locale] ?? repo.description;
          return (
            <li key={repo.name} className="satir">
              <a href={repo.url} target="_blank" rel="noopener noreferrer" className="ic group block py-3.5 hover:bg-surface">
                <span className="flex items-center gap-1.5 font-semibold group-hover:text-accent">
                  <span className="min-w-0 wrap-anywhere">{repo.name}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted" />
                </span>
                <span className="mt-0.5 block text-[0.9375rem] text-muted">{summary}</span>
                {(repo.language || repo.pushedAt) && (
                  <span className="bilgi mt-1 block">
                    {[repo.language, repo.pushedAt && `${t.updated} ${postDate(locale, repo.pushedAt)}`].filter(Boolean).join(" · ")}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </Bolum>
  );
}

/** Proje sayfasındaki "Kısaca" satırları için son kod gönderimi tarihi */
export async function RepoUpdated({ locale, repoUrl }: { locale: Locale; repoUrl?: string }) {
  const name = repoNameFromUrl(repoUrl);
  if (!name) return null;
  const repo = (await getRepos()).find((r) => r.name.toLowerCase() === name);
  if (!repo?.pushedAt) return null;
  return <Bilgi name={ui[locale].openSource.lastCode}>{postDate(locale, repo.pushedAt)}</Bilgi>;
}
