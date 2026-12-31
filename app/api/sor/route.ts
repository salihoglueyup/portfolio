import { donemOf } from "@/lib/donem";
import type { Locale } from "@/lib/i18n";
import { assistantModel, assistantStream, costMicroUsd } from "@/lib/server/assistant";
import { features } from "@/lib/server/env";
import { allow, json, redis, visitorId } from "@/lib/server/redis";

const QUESTION = { min: 3, max: 500 };
const monthKey = () => `sor:harcama:${new Date().toISOString().slice(0, 7)}`;

export async function POST(request: Request) {
  if (!features.assistant()) return json({ error: "kapali" }, 503);

  const input = (await request.json().catch(() => ({}))) as { question?: unknown; locale?: unknown };
  const locale: Locale = input.locale === "en" ? "en" : "tr";
  const question = typeof input.question === "string" ? input.question.trim() : "";
  if (question.length < QUESTION.min || question.length > QUESTION.max) return json({ error: "uzunluk" }, 400);

  const id = await visitorId(request);
  if (!(await allow(`sor:${id}`, 10, 3600)) || !(await allow(`sor-gun:${id}`, 30, 86400))) return json({ error: "sinir" }, 429);

  // Aylık harcama tavanı (dolar). Aşılınca ay sonuna kadar kapalı.
  const cap = Number(process.env.ASSISTANT_MONTHLY_USD ?? 5) * 1_000_000;
  try {
    const [spent] = await redis<string | null>(["GET", monthKey()]);
    if (Number(spent ?? 0) >= cap) return json({ error: "tavan" }, 503);
  } catch {
    // Harcama doğrulanamıyorsa istek gönderilmez.
    return json({ error: "kapali" }, 503);
  }

  const stream = assistantStream(locale, question, donemOf(new Date()));
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") controller.enqueue(encoder.encode("\n\n[reddedildi]"));
        const count = `sor:sayi:${new Date().toISOString().slice(0, 7)}`;
        await redis(
          ["INCRBY", monthKey(), costMicroUsd(assistantModel(), final.usage)],
          ["EXPIRE", monthKey(), 40 * 86400],
          ["INCR", count],
          ["EXPIRE", count, 40 * 86400],
        ).catch(() =>
          console.error("Asistan: harcama kaydedilemedi"),
        );
      } catch (error) {
        console.error("Asistan yanıtı alınamadı:", error instanceof Error ? error.name : "bilinmeyen");
        controller.enqueue(encoder.encode("\n\n[hata]"));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
