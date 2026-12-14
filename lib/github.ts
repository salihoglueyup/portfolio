import { cacheLife } from "next/cache";
import { extraRepos } from "./data/opensource";
import { getProjects } from "./projects";

export interface Repo {
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  /** Son kod gönderimi, YYYY-AA-GG */
  pushedAt: string;
}

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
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
  return new Set([...fromProjects, ...extraRepos].map((n) => n.toLowerCase()));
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
      stars: r.stargazers_count ?? 0,
      pushedAt: String(r.pushed_at).slice(0, 10),
    }))
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
}

/**
 * Herkese açık depolar, günde bir yenilenir. GitHub'a ulaşılamazsa boş liste döner;
 * build durmaz, bölüm görünmez. GITHUB_TOKEN tanımlıysa istek sınırı yükselir (isteğe bağlı).
 */
export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolyo-sitesi",
        ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
      },
    });
    if (!res.ok) return [];
    return parseRepos(await res.json(), allowedNames());
  } catch {
    return [];
  }
}

export const repoNameFromUrl = (url?: string) => url?.match(/github\.com\/[^/]+\/([^/?#]+)/i)?.[1]?.toLowerCase();
