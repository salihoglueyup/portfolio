import { features } from "./env";

// Upstash Redis REST arayüzü; ek paket gerekmez.
type Command = (string | number)[];

export async function redis<T = unknown>(...commands: Command[]): Promise<T[]> {
  const res = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis isteği başarısız: ${res.status}`);
  const data = (await res.json()) as { result?: T; error?: string }[];
  return data.map((item) => {
    if (item.error) throw new Error(`Redis: ${item.error}`);
    return item.result as T;
  });
}

const memory = new Map<string, { count: number; reset: number }>();

/**
 * Sabit pencereli istek sınırı. Redis varsa tüm sunucular arasında, yoksa bu sunucu
 * örneğinin belleğinde sayar. `true` = izin var.
 */
export async function allow(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  if (features.redis()) {
    try {
      const [count] = await redis<number>(["INCR", `sinir:${key}`], ["EXPIRE", `sinir:${key}`, windowSeconds, "NX"]);
      return count <= limit;
    } catch {
      // Redis'e ulaşılamazsa sınır bu sunucunun belleğinde tutulur.
      console.error("İstek sınırı: Redis'e ulaşılamadı, bellek kullanılıyor");
    }
  }
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.reset < now) {
    memory.set(key, { count: 1, reset: now + windowSeconds * 1000 });
    return true;
  }
  entry.count++;
  return entry.count <= limit;
}

/** İstek sahibini kişisel veri saklamadan ayırt eden kısa özet (IP günlük tuzla karıştırılır). */
export async function visitorId(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "yerel";
  const day = new Date().toISOString().slice(0, 10);
  const data = new TextEncoder().encode(`${process.env.HASH_SALT ?? ""}|${day}|${ip}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash).slice(0, 12), (b) => b.toString(16).padStart(2, "0")).join("");
}

export const json = (body: unknown, status = 200) => Response.json(body, { status });
