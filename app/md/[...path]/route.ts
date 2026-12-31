import { getDonem } from "@/lib/bugun";
import { markdownFor } from "@/lib/markdown";
import { allPages } from "@/lib/pages";

// /<adres>.md istekleri next.config.ts içindeki yönlendirmeyle buraya gelir.
// Tüm sürümler build sırasında üretilir, müsaitlik cümlesi için günde bir yenilenir.

type Context = { params: Promise<{ path: string[] }> };

const toPath = (segments: string[]) => (segments.join("/") === "index" ? "/" : `/${segments.join("/")}`);

export function generateStaticParams() {
  return allPages()
    .flatMap((page) => [page.tr, page.en])
    .map((path) => ({ path: path === "/" ? ["index"] : path.slice(1).split("/") }));
}

export async function GET(_request: Request, { params }: Context) {
  const text = markdownFor(toPath((await params).path), await getDonem());
  if (!text) return new Response("Bulunamadı / Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  return new Response(text, {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
