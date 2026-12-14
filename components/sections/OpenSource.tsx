import { ArrowUpRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { postDate } from "@/components/views/postDate";
import { getRepos, repoNameFromUrl } from "@/lib/github";
import { getProjects } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** GitHub'daki izinli depolar (lib/github.ts). Veri gelmezse bölüm hiç görünmez. */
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
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo) => (
          <li key={repo.name} className="min-w-0">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-card group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-5"
            >
              <span className="flex min-w-0 items-center justify-between gap-3 font-mono text-sm">
                <span className="min-w-0 truncate">{repo.name}</span>
                <ArrowUpRight className="size-4 shrink-0 text-muted group-hover:text-accent" />
              </span>
              {(summaries.get(repo.name.toLowerCase()) ?? repo.description) && (
                <span className="mt-2 text-sm leading-relaxed text-muted">{summaries.get(repo.name.toLowerCase()) ?? repo.description}</span>
              )}
              <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 font-mono text-xs text-muted">
                {repo.language && <span className="text-accent">{repo.language}</span>}
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3.5" aria-hidden="true" /> {repo.stars}
                </span>
                <span>
                  {t.updated} {postDate(locale, repo.pushedAt)}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Proje sayfasındaki "Kısaca" kutusu için son kod gönderimi tarihi */
export async function RepoUpdated({ locale, repoUrl }: { locale: Locale; repoUrl?: string }) {
  const name = repoNameFromUrl(repoUrl);
  if (!name) return null;
  const repo = (await getRepos()).find((r) => r.name.toLowerCase() === name);
  if (!repo) return null;
  return (
    <div>
      <dt className="font-mono text-[11px] text-muted">{ui[locale].openSource.lastCode}</dt>
      <dd className="mt-1 text-sm">{postDate(locale, repo.pushedAt)}</dd>
    </div>
  );
}
