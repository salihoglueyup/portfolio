import { cacheLife } from "next/cache";
import { extraRepos } from "./data/opensource";
import { getProjects } from "./projects";
import { sureli } from "./sureli";

const SURE = 8000;

export interface Repo {
  name: string;
  url: string;
  description: string;
  language: string;
  /** Son kod gönderimi, YYYY-AA-GG; yedek listede boş */
  pushedAt: string;
}

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  archived: boolean;
}

const USER = "salihoglueyup";

/** İzin verilen depo adları (küçük harf): proje sayfalarındaki depo bağlantıları + ek liste */
export function allowedNames() {
  const fromProjects = getProjects("tr")
    .map((p) => p.repoUrl?.match(/github\.com\/[^/]+\/([^/?#]+)/i)?.[1])
    .filter((name): name is string => Boolean(name));
  return new Set([...fromProjects, ...Object.keys(extraRepos)].map((n) => n.toLowerCase()));
}

/** API yanıtını süzer: yalnızca izinli, herkese açık, çatal olmayan depolar; en son güncellenen başta. */
export function parseRepos(data: unknown, allowed: Set<string>): Repo[] {
  if (!Array.isArray(data)) return [];
  return (data as ApiRepo[])
    .filter((r) => r && !r.private && !r.fork && allowed.has(String(r.name).toLowerCase()))
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description ?? "",
      language: r.language ?? "",
      pushedAt: String(r.pushed_at).slice(0, 10),
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

/**
 * GitHub'a ulaşılamazsa (istek sınırı, kesinti) gösterilen liste: içerikteki depo bağlantıları ve ek liste.
 * Dil ve tarih bilinmediği için boş kalır; bölüm bunları göstermez.
 */
export function fallbackRepos(): Repo[] {
  const fromProjects = getProjects("tr")
    .map((p) => ({ url: p.repoUrl, name: p.repoUrl?.match(/github\.com\/[^/]+\/([^/?#]+)/i)?.[1] }))
    .filter((r): r is { url: string; name: string } => Boolean(r.url && r.name));
  const extra = Object.keys(extraRepos).map((name) => ({ name, url: `https://github.com/${USER}/${name}` }));
  const seen = new Set<string>();
  return [...extra, ...fromProjects]
    .filter((r) => !seen.has(r.name.toLowerCase()) && seen.add(r.name.toLowerCase()))
    .map((r) => ({ ...r, description: "", language: "", pushedAt: "" }));
}

/** GitHub'dan izinli depoları ister; yanıt gelmez ya da boş gelirse null döner. `request` yalnızca testte değişir. */
export const fetchRepos = (request: typeof fetch = fetch): Promise<Repo[] | null> => sureli(readRepos(request), SURE);

async function readRepos(request: typeof fetch): Promise<Repo[] | null> {
  try {
    const res = await request(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
      signal: AbortSignal.timeout(SURE),
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolyo-sitesi",
        ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
      },
    });
    if (!res.ok) return null;
    const repos = parseRepos(await res.json(), allowedNames());
    return repos.length ? repos : null;
  } catch {
    return null;
  }
}

/**
 * Herkese açık depolar, günde bir yenilenir. GitHub'a ulaşılamazsa yedek liste gösterilir ve birkaç
 * dakika sonra yeniden denenir; boş sonuç bir gün önbellekte kalmaz. GITHUB_TOKEN istek sınırını yükseltir.
 */
export async function getRepos(): Promise<Repo[]> {
  "use cache";
  const live = await fetchRepos();
  if (live) {
    cacheLife("days");
    return live;
  }
  cacheLife("minutes");
  return fallbackRepos();
}

export const repoNameFromUrl = (url?: string) => url?.match(/github\.com\/[^/]+\/([^/?#]+)/i)?.[1]?.toLowerCase();
