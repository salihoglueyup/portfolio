"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Script from "next/script";
import { Check, ChevronDown, Copy, Send } from "lucide-react";
import { BRIEF_LIMITS, briefBody, briefMailto, validateBrief, type Brief } from "@/lib/brief";
import { mergeDraft, onDraft, takeDraft } from "@/lib/briefDraft";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const field =
  "mt-1.5 w-full rounded-xl border border-field bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-muted focus:border-accent";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, options: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

type Status = "idle" | "sending" | "sent";

export interface BriefFormProps {
  locale: Locale;
  email: string;
  services: string[];
  siteKey?: string;
  /** Önceden seçili konu (hizmet adı); yoksa "emin değilim" seçilidir */
  defaultService?: string;
  title?: string;
  /** Sayfaya özgü kimlik. Next gizlenen sayfaları belgede tuttuğu için her sayfada farklı olmalı. */
  id?: string;
  className?: string;
}

/**
 * Teklif formu. `siteKey` varsa (Turnstile ve Resend anahtarları tanımlıysa) sunucudan e-posta
 * gönderir; yoksa bilgileri hazır bir e-postaya dönüştürür (mailto) ve hiçbir yere veri göndermez.
 */
export function BriefForm({ locale, email, services, siteKey, defaultService, title, id, className = "" }: BriefFormProps) {
  const t = ui[locale].brief;
  const server = Boolean(siteKey);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");
  const [token, setToken] = useState("");
  const [near, setNear] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const errorId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const lastNote = useRef<string>(undefined);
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

  // Doğrulama betiği yalnızca forma yaklaşan ziyaretçide yüklenir.
  useEffect(() => {
    if (!server || near || !formRef.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "600px" });
    observer.observe(formRef.current);
    return () => observer.disconnect();
  }, [server, near]);

  // Hesaplayıcıdan gelen not: aynı sayfadaysa hemen, başka sayfadan gelindiyse form görününce eklenir.
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const form = formRef.current;
        const draft = form && takeDraft(id);
        if (!draft) return;
        const message = form.elements.namedItem("message") as HTMLTextAreaElement;
        message.value = mergeDraft(message.value, draft, lastNote.current);
        lastNote.current = draft.note;
        (form.elements.namedItem("service") as HTMLSelectElement).value = draft.service;
        message.focus({ preventScroll: true });
        message.setSelectionRange(message.value.length, message.value.length);
        message.scrollTop = message.scrollHeight;
        setError("");
        setCopy("idle");
      });
    };
    schedule();
    const stop = onDraft(schedule);
    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [id]);

  // Sayfadan çıkılınca yazılanlar kalır, eski sonuç mesajları kalmaz.
  useLayoutEffect(
    () => () => {
      setError("");
      setCopy("idle");
      setStatus((current) => (current === "sending" ? current : "idle"));
    },
    [],
  );

  /** Alanları okur; eksik varsa hatayı gösterip ilgili alana götürür. */
  function read(form: HTMLFormElement, requireEmail: boolean) {
    const data = Object.fromEntries(new FormData(form)) as unknown as Brief & { website?: string };
    const { brief, errors } = validateBrief(data, requireEmail);
    if (errors.length) {
      setError(errors.includes("message") ? t.tooShort : errors.includes("email") ? t.badEmail : t.tooLong);
      (form.elements.namedItem(errors.includes("message") || !errors.includes("email") ? "message" : "email") as HTMLElement).focus();
      return;
    }
    setError("");
    return { data, brief };
  }

  async function copyMessage() {
    setStatus("idle");
    setCopy("idle");
    const input = formRef.current && read(formRef.current, false);
    if (!input) return;
    try {
      await navigator.clipboard.writeText(briefBody(locale, input.brief));
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setCopy("idle");
    const input = read(form, server);
    if (!input) return;
    const { data } = input;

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
        lastNote.current = undefined;
        setToken("");
        window.turnstile?.reset(widgetId.current);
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

  // Diğer alanları tarayıcı sınırlar; "çok uzun" hatası hep mesajdandır (hesap notu eklenince aşılabilir).
  const messageError = error === t.tooShort || error === t.tooLong;
  const optional = <span className="text-muted"> ({t.optional})</span>;

  return (
    <form ref={formRef} id={id} onSubmit={submit} onInput={() => setCopy("idle")} noValidate className={`@container scroll-mt-24 text-left ${className}`}>
      {server && near && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onLoad={renderWidget} onReady={renderWidget} />
      )}
      <h3 className="text-lg font-medium">{title ?? t.title}</h3>
      <p className="mt-1 text-sm text-muted">{server ? t.leadServer : t.lead}</p>

      <div className="mt-6 grid gap-4 @md:grid-cols-2">
        <label className="text-sm @md:col-span-2">
          {t.service}
          <select name="service" className={field} defaultValue={defaultService ?? t.other}>
            {[...services, t.other].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label className="text-sm @md:col-span-2">
          {t.message}
          <textarea
            name="message"
            required
            rows={5}
            maxLength={BRIEF_LIMITS.max}
            placeholder={t.messageHint}
            aria-invalid={messageError || undefined}
            aria-describedby={messageError ? errorId : undefined}
            className={`${field} field-sizing-content min-h-32`}
          />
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
            aria-describedby={error === t.badEmail ? errorId : undefined}
            className={field}
          />
        </label>
        <details className="group @md:col-span-2">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-1 text-sm text-accent hover:text-fg [&::-webkit-details-marker]:hidden">
            <ChevronDown className="size-4 group-open:rotate-180" /> {t.details}
          </summary>
          <div className="mt-3 grid gap-4 @md:grid-cols-2">
            <label className="text-sm @md:col-span-2">
              {t.company}
              {optional}
              <input name="company" autoComplete="organization" maxLength={BRIEF_LIMITS.field} className={field} />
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
          </div>
        </details>
        {/* Bot tuzağı: insanlar görmez, doldurulursa mesaj gönderilmez. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      {server && <div ref={widget} className="mt-5 min-h-[65px]" />}

      {error && (
        <p id={errorId} role="alert" className="mt-3 text-sm text-red-300 light:text-red-700">
          {error}
          {error === t.failed && mailto && (
            <a href={mailto} className="ml-2 underline">
              {t.fallback}
            </a>
          )}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "sending" || (server && !token)}
          className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="size-4" /> {server ? (status === "sending" ? t.sending : t.send) : t.submit}
        </button>
        {/* E-posta uygulaması olmayanlar için; sunucudan gönderimde gerek kalmaz. */}
        {!server && (
          <button
            type="button"
            onClick={copyMessage}
            className="inline-flex items-center gap-2 rounded-full border border-field px-5 py-3 text-sm hover:border-accent"
          >
            {copy === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />} {t.copy}
          </button>
        )}
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-muted">
        {(copy === "copied" ? t.copied : copy === "failed" ? t.copyFailed : status === "sent" ? (server ? t.sent : t.opened) : "").replace("{email}", email)}
      </p>
    </form>
  );
}
