import { validateBrief, briefBody, briefSubject } from "@/lib/brief";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { features } from "@/lib/server/env";
import { saveBrief } from "@/lib/server/notion";
import { allow, json, visitorId } from "@/lib/server/redis";

/** Turnstile: isteğin bir insandan geldiğini Cloudflare'e sorar. */
async function human(token: string, ip: string | null) {
  const form = new FormData();
  form.append("secret", process.env.TURNSTILE_SECRET_KEY!);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
  return res.ok && ((await res.json()) as { success?: boolean }).success === true;
}

export async function POST(request: Request) {
  if (!features.contact()) return json({ error: "kapali" }, 503);

  let input: Record<string, unknown>;
  try {
    input = await request.json();
  } catch {
    return json({ error: "gecersiz" }, 400);
  }
  // Bot tuzağı: görünmeyen alan doluysa sessizce başarılı say.
  if (typeof input.website === "string" && input.website) return json({ ok: true });

  const locale: Locale = input.locale === "en" ? "en" : "tr";
  const { brief, errors } = validateBrief(input, true);
  if (errors.length) return json({ error: "dogrulama", fields: errors }, 400);

  if (!(await allow(`iletisim:${await visitorId(request)}`, 5, 3600))) return json({ error: "sinir" }, 429);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  if (typeof input.token !== "string" || !(await human(input.token, ip))) return json({ error: "dogrulanamadi" }, 400);

  // Hedefler bağımsız: biri başarılıysa talep kaybolmamıştır.
  const [email, notion] = await Promise.allSettled([
    process.env.RESEND_API_KEY ? sendEmail(locale, brief) : Promise.reject(new Error("yok")),
    features.notionBriefs() ? saveBrief(locale, brief) : Promise.reject(new Error("yok")),
  ]);
  if (email.status === "rejected" && notion.status === "rejected") {
    console.error("İletişim talebi hiçbir yere iletilemedi");
    return json({ error: "gonderilemedi" }, 502);
  }
  return json({ ok: true });
}

async function sendEmail(locale: Locale, brief: ReturnType<typeof validateBrief>["brief"]) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      // Kendi alan adı doğrulanana kadar Resend'in deneme adresi kullanılır.
      from: process.env.CONTACT_FROM ?? "Portfolyo <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? profile.email],
      reply_to: brief.email,
      subject: briefSubject(locale, brief),
      text: briefBody(locale, brief),
    }),
  });
  // Hata ayrıntısı loglanır ama formdaki kişisel bilgi loglanmaz.
  if (!res.ok) {
    console.error("İletişim e-postası gönderilemedi:", res.status);
    throw new Error("resend");
  }
}
