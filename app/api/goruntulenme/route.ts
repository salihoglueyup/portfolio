import { features } from "@/lib/server/env";
import { getPosts } from "@/lib/posts";
import { json, redis, visitorId } from "@/lib/server/redis";

// Yazı okunma sayısı. Aynı kişi aynı gün bir kez sayılır; IP saklanmaz.
const known = (slug: unknown): slug is string => typeof slug === "string" && getPosts("tr").some((p) => p.slug === slug);

export async function POST(request: Request) {
  if (!features.redis()) return json({ error: "kapali" }, 503);
  const { slug } = (await request.json().catch(() => ({}))) as { slug?: unknown };
  if (!known(slug)) return json({ error: "gecersiz" }, 400);

  try {
    const seen = `okuma:${slug}:${await visitorId(request)}`;
    const [isNew] = await redis<string | null>(["SET", seen, "1", "EX", 86400, "NX"]);
    const [count] = isNew ? await redis<number>(["INCR", `okuma:${slug}`]) : await redis<string | null>(["GET", `okuma:${slug}`]);
    return json({ count: Number(count ?? 0) });
  } catch {
    return json({ error: "kapali" }, 503);
  }
}
