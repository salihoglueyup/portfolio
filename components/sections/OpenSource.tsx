import { ArrowUpRight } from "lucide-react";
import { Bilgi } from "@/components/ui/Bilgi";
import { Bolum, Satir, satirBaglantisi } from "@/components/ui/Bolum";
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
  // Özeti hemen yukarıdaki listede duran projenin deposu tek satırdır; açıklama yalnızca projesi olmayan depoda yazar.
  const titles = new Map(getProjects(locale).map((p) => [repoNameFromUrl(p.repoUrl), p.title]));

  return (
    <Bolum id="acik-kaynak" title={t.title}>
      <Satir>
        <p>{t.lead}</p>
      </Satir>
      <ul>
        {repos.map((repo) => {
          const key = repo.name.toLowerCase();
          const title = titles.get(key);
          // Projenin araçları yukarıdaki listede yazıyor; dil yalnızca projesi olmayan depoda gerekir
          const info = [title ?? repo.language, repo.pushedAt && `${t.updated} ${postDate(locale, repo.pushedAt)}`].filter(Boolean).join(" · ");
          return (
            <li key={repo.name} className="satir">
              <a href={repo.url} target="_blank" rel="noopener noreferrer" className={`${satirBaglantisi} group`}>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 group-hover:text-accent">
                    <span className="min-w-0">{repo.name}</span>
                    <ArrowUpRight className="size-4 shrink-0 text-muted" />
                  </span>
                  {!title && <span className="mt-0.5 block text-[0.9375rem] font-normal text-muted">{extraRepos[key]?.[locale] ?? repo.description}</span>}
                </span>
                {info && <span className="bilgi font-normal md:text-right">{info}</span>}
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
