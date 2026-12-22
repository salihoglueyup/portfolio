import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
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
    <section aria-labelledby="acik-kaynak" className="mt-20">
      <h2 id="acik-kaynak" className="flex items-center gap-3 text-2xl font-medium tracking-tight">
        <GithubIcon className="size-5" /> {t.title}
      </h2>
      <p className="mt-2 max-w-xl text-muted">{t.lead}</p>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {repos.map((repo) => {
          const key = repo.name.toLowerCase();
          const summary = summaries.get(key) ?? extraRepos[key]?.[locale] ?? repo.description;
          return (
            <li key={repo.name}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1 py-4 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-baseline"
              >
                <span className="flex min-w-0 items-center gap-2 font-mono text-sm group-hover:text-accent">
                  <span className="min-w-0 truncate">{repo.name}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent" />
                </span>
                <span className="text-sm leading-relaxed text-muted">{summary}</span>
                <span className="text-xs text-muted md:text-right">
                  {repo.language && <span className="text-accent">{repo.language}</span>}
                  {repo.language && repo.pushedAt && " · "}
                  {repo.pushedAt && `${t.updated} ${postDate(locale, repo.pushedAt)}`}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Proje sayfasındaki "Kısaca" kutusu için son kod gönderimi tarihi */
export async function RepoUpdated({ locale, repoUrl }: { locale: Locale; repoUrl?: string }) {
  const name = repoNameFromUrl(repoUrl);
  if (!name) return null;
  const repo = (await getRepos()).find((r) => r.name.toLowerCase() === name);
  if (!repo?.pushedAt) return null;
  return (
    <div>
      <dt className="text-xs text-muted">{ui[locale].openSource.lastCode}</dt>
      <dd className="mt-1 text-sm">{postDate(locale, repo.pushedAt)}</dd>
    </div>
  );
}
