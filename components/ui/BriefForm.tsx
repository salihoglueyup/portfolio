"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Send } from "lucide-react";
import { BRIEF_LIMITS, briefMailto, validateBrief, type Brief } from "@/lib/brief";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, options: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

type Status = "idle" | "sending" | "sent";

/**
 * Teklif formu. `siteKey` varsa (Turnstile ve Resend anahtarları tanımlıysa) sunucudan e-posta
 * gönderir; yoksa bilgileri hazır bir e-postaya dönüştürür (mailto) ve hiçbir yere veri göndermez.
 */
export function BriefForm({ locale, email, services, siteKey }: { locale: Locale; email: string; services: string[]; siteKey?: string }) {
  const t = ui[locale].brief;
  const server = Boolean(siteKey);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");
  const [token, setToken] = useState("");
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);

  function renderWidget() {
    if (!siteKey || !widget.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: siteKey,
      language: locale,
      callback: setToken,
      "expired-callback": () => setToken(""),
    });
  }
  useEffect(renderWidget);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as unknown as Brief & { website?: string };
    const { errors } = validateBrief(data, server);
    if (errors.length) {
      setError(errors.includes("message") ? t.tooShort : errors.includes("email") ? t.badEmail : t.tooLong);
      (errors.includes("email") ? form.email : form.message).focus();
      return;
    }
    setError("");

    if (!server) {
      setStatus("sent");
      window.location.href = briefMailto(locale, email, data);
      return;
    }

    setStatus("sending");
    setMailto(briefMailto(locale, email, data));
    try {
      const res = await fetch("/api/iletisim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, token }),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      const { error: code } = (await res.json().catch(() => ({}))) as { error?: string };
      setError(code === "sinir" ? t.limit : code === "dogrulanamadi" ? t.robot : code === "dogrulama" ? t.tooLong : t.failed);
    } catch {
      setError(t.failed);
    }
    setStatus("idle");
    setToken("");
    window.turnstile?.reset(widgetId.current);
  }

  const optional = <span className="text-muted"> ({t.optional})</span>;

  return (
    <form onSubmit={submit} noValidate className="mx-auto mt-14 max-w-2xl border-t border-line pt-10 text-left lg:mt-0 lg:max-w-none lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
      {server && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderWidget} />
      )}
      <h3 className="text-lg font-medium">{t.title}</h3>
      <p className="mt-1 text-sm text-muted">{server ? t.leadServer : t.lead}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm sm:col-span-2">
          {t.service}
          <select name="service" className={field} defaultValue={services[0]}>
            {[...services, t.other].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          {t.name}
          {optional}
          <input name="name" autoComplete="name" maxLength={BRIEF_LIMITS.field} className={field} />
        </label>
        <label className="text-sm">
          {t.email}
          {!server && optional}
          <input
            name="email"
            type="email"
            autoComplete="email"
            required={server}
            maxLength={BRIEF_LIMITS.email}
            aria-invalid={error === t.badEmail ? true : undefined}
            aria-describedby={error === t.badEmail ? "brief-error" : undefined}
            className={field}
          />
        </label>
        <label className="text-sm sm:col-span-2">
          {t.company}
          {optional}
          <input name="company" autoComplete="organization" maxLength={BRIEF_LIMITS.field} className={field} />
        </label>
        <label className="text-sm sm:col-span-2">
          {t.message}
          <textarea
            name="message"
            required
            rows={5}
            maxLength={BRIEF_LIMITS.max}
            placeholder={t.messageHint}
            aria-invalid={error === t.tooShort ? true : undefined}
            aria-describedby={error === t.tooShort ? "brief-error" : undefined}
            className={field}
          />
        </label>
        <label className="text-sm">
          {t.timeline}
          {optional}
          <input name="timeline" maxLength={BRIEF_LIMITS.field} className={field} />
        </label>
        <label className="text-sm">
          {t.budget}
          {optional}
          <input name="budget" maxLength={BRIEF_LIMITS.field} className={field} />
        </label>
        {/* Bot tuzağı: insanlar görmez, doldurulursa mesaj gönderilmez. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      {server && <div ref={widget} className="mt-5 min-h-[65px]" />}

      {error && (
        <p id="brief-error" role="alert" className="mt-3 text-sm text-red-300 light:text-red-700">
          {error}
          {error === t.failed && mailto && (
            <a href={mailto} className="ml-2 underline">
              {t.fallback}
            </a>
          )}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending" || (server && !token)}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="size-4" /> {server ? (status === "sending" ? t.sending : t.send) : t.submit}
      </button>
      {status === "sent" && (
        <p role="status" className="mt-3 text-sm text-muted">
          {server ? t.sent : t.opened}
        </p>
      )}
    </form>
  );
}
