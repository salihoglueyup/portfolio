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
    <section aria-labelledby="acik-kaynak" className="mt-20 border-t border-line pt-12">
      <h2 id="acik-kaynak" className="flex items-center gap-3 text-3xl">
        <GithubIcon className="size-6" /> {t.title}
      </h2>
      <p className="mt-3 max-w-xl text-lg text-muted">{t.lead}</p>
      <ul className="mt-6 divide-y divide-line border-b border-line">
        {repos.map((repo) => {
          const key = repo.name.toLowerCase();
          const summary = summaries.get(key) ?? extraRepos[key]?.[locale] ?? repo.description;
          return (
            <li key={repo.name}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-8 gap-y-1 py-4 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)_auto] lg:items-baseline"
              >
                <span className="flex min-w-0 items-center gap-2 font-semibold group-hover:text-accent">
                  <span className="min-w-0 wrap-anywhere">{repo.name}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent" />
                </span>
                <span className="text-muted">{summary}</span>
                <span className="text-sm text-muted lg:text-right">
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

/** Proje sayfasındaki "Kısaca" satırı için son kod gönderimi tarihi */
export async function RepoUpdated({ locale, repoUrl }: { locale: Locale; repoUrl?: string }) {
  const name = repoNameFromUrl(repoUrl);
  if (!name) return null;
  const repo = (await getRepos()).find((r) => r.name.toLowerCase() === name);
  if (!repo?.pushedAt) return null;
  return (
    <div>
      <dt className="text-sm text-muted">{ui[locale].openSource.lastCode}</dt>
      <dd className="mt-1">{postDate(locale, repo.pushedAt)}</dd>
    </div>
  );
}
