"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import Script from "next/script";
import { Check, ChevronDown, Copy, ExternalLink, Mail, Send } from "lucide-react";
import { BRIEF_LIMITS, HIRING, MAILTO_LIMIT, PAGE_KEY, REF_KEY, briefBody, briefGmail, briefMailto, sourceLine, validateBrief, type Brief } from "@/lib/brief";
import { mergeDraft, onDraft, takeDraft, type BriefDraft } from "@/lib/briefDraft";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const field =
  "mt-1.5 w-full border border-field bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted focus:border-accent aria-invalid:border-red-700 dark:aria-invalid:border-red-400";

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, options: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void };
  }
}

/** Kendiliğinden doldurulan alanlar görünür olunca kısa süre renklenir (`[data-doldu]`, app/globals.css). Dönen işlev izi siler. */
function isaretle(fields: HTMLElement[]) {
  const clear = (field: EventTarget | null) => (field as HTMLElement).removeAttribute("data-doldu");
  const ended = (event: Event) => clear(event.currentTarget);
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) target.setAttribute("data-doldu", "");
      }
    },
    { threshold: 0.3 },
  );
  for (const field of fields) {
    clear(field);
    field.addEventListener("animationend", ended);
    observer.observe(field);
  }
  return () => {
    observer.disconnect();
    for (const field of fields) {
      clear(field);
      field.removeEventListener("animationend", ended);
    }
  };
}

/** "sent": sunucudan gitti; "opened": e-posta uygulamasına bırakıldı */
type Status = "idle" | "sending" | "sent" | "opened";
type FormInput = Brief & { website?: string };

/** "Gönder"den sonra bot kontrolü bu kadar sürede yanıt vermezse e-posta uygulamasına dönülür. */
const CHECK_TIMEOUT = 15_000;
/** Sunucu, Cloudflare ve Resend'i en çok 18 sn bekler; bundan uzun sürerse gönderilemedi sayılır. */
const SEND_TIMEOUT = 25_000;

export interface BriefFormProps {
  locale: Locale;
  email: string;
  services: string[];
  siteKey?: string;
  /** Önceden seçili konu (hizmet adı); yoksa "emin değilim" seçilidir */
  defaultService?: string;
  title?: string;
  /** Müsaitlik satırı (lib/data/profile.ts, `formNote`) */
  note?: string;
  /** Mesaj kutusunun üstündeki hazır cümleler: konu seçiliyse onunkiler, değilse her konudan ilki. Basınca konu seçilir, cümle kutuya eklenir. */
  examples?: { service: string; text: string }[];
  /** Sayfaya özgü kimlik. Next gizlenen sayfaları belgede tuttuğu için her sayfada farklı olmalı. */
  id?: string;
}

/**
 * Teklif formu. `siteKey` varsa (Turnstile ve Resend anahtarları tanımlıysa) sunucudan e-posta
 * gönderir; yoksa bilgileri hazır bir e-postaya dönüştürür (mailto) ve hiçbir yere veri göndermez.
 * Bot kontrolü yüklenemezse (reklam engelleyici, yanlış ayar) form kendiliğinden ikinci yola geçer.
 */
export function BriefForm({ locale, email, services, siteKey, defaultService, title, note, examples = [], id }: BriefFormProps) {
  const t = ui[locale].brief;
  const [blocked, setBlocked] = useState(false);
  /** Son gönderim başarısız: Gmail ve kopyala düğmeleri de çıkar */
  const [failed, setFailed] = useState(false);
  const server = Boolean(siteKey) && !blocked;
  const [error, setError] = useState("");
  const [topic, setTopic] = useState(defaultService ?? t.other);
  const [status, setStatus] = useState<Status>("idle");
  const [mailto, setMailto] = useState("");
  const [token, setToken] = useState("");
  const [near, setNear] = useState(false);
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  const errorId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const lastNotes = useRef<Partial<Record<BriefDraft["source"], string>>>({});
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  /** "Gönder"e basıldı, bot kontrolü bekleniyor. Onay gelince o anki bilgiler gider, ziyaretçi başka sayfaya geçse bile. */
  const waiting = useRef<{ form: HTMLFormElement; data: FormInput }>(undefined);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Kutucuk ziyaretçiden bir şey istiyor: bu sırada süre tutulmaz */
  const interactive = useRef(false);
  const errors = useRef(0);
  const izler = useRef<() => void>(undefined);

  /** Konuyu ve mesajı doldurur, değişen alanı gösterir. */
  function fill(form: HTMLFormElement, service: string, text: string) {
    const message = form.elements.namedItem("message") as HTMLTextAreaElement;
    const select = form.elements.namedItem("service") as HTMLSelectElement;
    const changed = [...(select.value === service ? [] : [select]), ...(message.value === text ? [] : [message])];
    setTopic(service);
    message.value = text;
    izler.current?.();
    izler.current = isaretle(changed);
    return message;
  }

  /** Bot kontrolü çalışmıyor: yazılanlar kalır, e-posta uygulaması, Gmail ve kopyala düğmeleri çıkar. */
  function block() {
    clearTimeout(timer.current);
    waiting.current = undefined;
    if (widgetId.current) window.turnstile?.remove(widgetId.current);
    widgetId.current = undefined;
    setBlocked(true);
    setStatus((current) => (current === "sending" ? "idle" : current));
  }

  function startTimer() {
    clearTimeout(timer.current);
    if (waiting.current && !interactive.current) timer.current = setTimeout(block, CHECK_TIMEOUT);
  }

  async function post(form: HTMLFormElement, data: FormInput, approval: string) {
    setMailto(briefMailto(locale, email, data));
    let problem = t.failed;
    try {
      const res = await fetch("/api/iletisim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, token: approval }),
        signal: AbortSignal.timeout(SEND_TIMEOUT),
      });
      if (res.ok) {
        problem = "";
        form.reset();
        setTopic(defaultService ?? t.other);
        lastNotes.current = {};
      } else {
        const { error: code } = (await res.json().catch(() => ({}))) as { error?: string };
        if (code === "sinir") problem = t.limit;
        else if (code === "dogrulanamadi") problem = t.robot;
        else if (code === "dogrulama") problem = t.tooLong;
      }
    } catch {}
    setError(problem);
    setFailed(Boolean(problem));
    setStatus(problem ? "idle" : "sent");
    // Onay tek kullanımlıktır, sıradaki mesaj için yenisi istenir.
    setToken("");
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }

  function renderWidget() {
    if (!siteKey || !widget.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: siteKey,
      language: locale,
      theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light",
      size: widget.current.clientWidth < 300 ? "compact" : "flexible",
      callback: (approval: string) => {
        errors.current = 0;
        interactive.current = false;
        clearTimeout(timer.current);
        setToken(approval);
        const ready = waiting.current;
        waiting.current = undefined;
        if (ready) void post(ready.form, ready.data, approval);
      },
      "expired-callback": () => setToken(""),
      "before-interactive-callback": () => {
        interactive.current = true;
        clearTimeout(timer.current);
      },
      "after-interactive-callback": () => {
        interactive.current = false;
        startTimer();
      },
      "error-callback": (code: string) => {
        // 110: anahtar ya da alan adı yanlış, tekrar denemek düzeltmez. Öbürlerini Turnstile bir kez daha dener.
        errors.current++;
        if (String(code).startsWith("110") || errors.current > 1) block();
        return true;
      },
    });
  }
  useEffect(renderWidget);

  /** Betik önceki sayfada yüklenemediyse Next burada da "yüklendi" der; ortada Turnstile yoksa ikinci yola geçilir. */
  function scriptReady() {
    if (window.turnstile) renderWidget();
    else block();
  }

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
        fill(form, draft.service, mergeDraft(message.value, draft, lastNotes.current[draft.source]));
        lastNotes.current[draft.source] = draft.note;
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
      izler.current?.();
      setError("");
      setCopy("idle");
      setStatus((current) => (current === "sending" ? current : "idle"));
    },
    [],
  );

  /** Alanları okur; eksik varsa hatayı gösterip ilgili alana götürür. */
  function read(form: HTMLFormElement, requireEmail: boolean) {
    const data = Object.fromEntries(new FormData(form)) as unknown as FormInput;
    // Mesaja formun bulunduğu sayfa, öncesinde okunan yazı ya da proje ve siteye gelinen kaynak eklenir (formun altındaki not bunu söyler).
    let from = "";
    let ref = "";
    try {
      from = sessionStorage.getItem(PAGE_KEY) ?? "";
      ref = sessionStorage.getItem(REF_KEY) ?? "";
    } catch {}
    // Yalnızca gönderenin metni gördüğü yollarda (e-posta uygulaması, kopyala); sunucudan gönderimde eklenmez.
    if (!server) data.source = sourceLine(window.location.pathname, from, ref);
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

  /** E-posta uygulaması olmayanlar için: metni Gmail'in yeni ileti penceresinde açar, göndermeyi ziyaretçi yapar. */
  function openGmail() {
    setStatus("idle");
    setCopy("idle");
    const input = formRef.current && read(formRef.current, false);
    if (input) window.open(briefGmail(locale, email, input.data), "_blank", "noopener,noreferrer");
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setCopy("idle");
    const input = read(form, server);
    if (!input) return;
    const { data } = input;

    if (!server) {
      const href = briefMailto(locale, email, data);
      if (href.length > MAILTO_LIMIT && navigator.userAgent.includes("Windows")) {
        setStatus("idle");
        setError(t.mailTooLong);
        return;
      }
      setStatus("opened");
      window.location.href = href;
      return;
    }

    setStatus("sending");
    if (token) return post(form, data, token);
    waiting.current = { form, data };
    startTimer();
  }

  /** Hazır cümle: konu seçilir, cümle mesajın sonuna eklenir, yazmaya kalınan yerden devam edilir. */
  function applyExample(example: { service: string; text: string }) {
    const form = formRef.current;
    if (!form) return;
    const { value } = form.elements.namedItem("message") as HTMLTextAreaElement;
    const text = value.includes(example.text) ? value : value.trim() ? `${value.trimEnd()}\n${example.text} ` : `${example.text} `;
    const message = fill(form, example.service, text);
    message.focus();
    message.setSelectionRange(message.value.length, message.value.length);
    setError("");
    setCopy("idle");
    if (status === "sent" || status === "opened") setStatus("idle");
  }

  // Diğer alanları tarayıcı sınırlar; "çok uzun" hatası hep mesajdandır (hesap notu eklenince aşılabilir).
  const messageError = error === t.tooShort || error === t.tooLong;
  const emailError = error === t.badEmail;
  // Alana ait hata alanın hemen altında, gönderimle ilgili olan düğmelerin üstünde çıkar.
  const fieldError = (show: boolean) =>
    show && (
      <span id={errorId} role="alert" className="belir mt-1.5 block text-sm text-red-700 dark:text-red-300">
        {error}
      </span>
    );
  const own = examples.filter((example) => example.service === topic);
  const shown = own.length ? own : examples.filter((example, i) => examples.findIndex((e) => e.service === example.service) === i);
  const optional = <span className="text-muted"> ({t.optional})</span>;

  return (
    <form ref={formRef} id={id} onSubmit={submit} onInput={() => {
        setCopy("idle");
        if (status === "sent" || status === "opened") setStatus("idle");
        if (error === t.mailTooLong) setError("");
      }} noValidate className="@container scroll-mt-4 text-left">
      {server && near && (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onLoad={scriptReady} onReady={scriptReady} onError={block} />
      )}
      <h3 className="font-semibold">{title ?? t.title}</h3>
      {note && <p className="mt-1 text-sm">{note}</p>}
      <p className="mt-1 text-sm text-muted">{server ? t.leadServer : t.lead}</p>

      {/* Gönderilirken alanlar kilitli: giden metinle ekrandaki aynı kalsın */}
      <div inert={status === "sending"} className="mt-6 grid gap-4 @md:grid-cols-2">
        <label className="text-sm @md:col-span-2">
          {t.service}
          <select name="service" className={field} value={topic} onChange={(event) => setTopic(event.target.value)}>
            {[...services, t.other].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        {shown.length > 0 && (
          <div role="group" aria-labelledby={`${errorId}-ornek`} className="@md:col-span-2">
            <p id={`${errorId}-ornek`} className="text-sm text-muted">
              {t.examples}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {shown.map((example) => (
                <button
                  key={example.text}
                  type="button"
                  onClick={() => applyExample(example)}
                  className="border border-line px-2.5 py-1.5 text-left text-[0.8125rem] leading-snug text-muted hover:border-field hover:text-fg"
                >
                  {example.text}
                </button>
              ))}
            </div>
          </div>
        )}
        <label className="text-sm @md:col-span-2">
          {topic === HIRING[locale] ? t.titleHere : t.message}
          <textarea
            name="message"
            required
            rows={5}
            maxLength={BRIEF_LIMITS.max}
            placeholder={topic === HIRING[locale] ? ui[locale].hiring.hint : t.messageHint}
            aria-invalid={messageError || undefined}
            aria-describedby={messageError ? errorId : undefined}
            className={`${field} field-sizing-content min-h-32`}
          />
          {fieldError(messageError)}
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
            aria-invalid={emailError || undefined}
            aria-describedby={emailError ? errorId : undefined}
            className={field}
          />
          {fieldError(emailError)}
        </label>
        <details className="acilir group/ek @md:col-span-2">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 py-1 text-sm text-accent hover:text-fg [&::-webkit-details-marker]:hidden">
            <ChevronDown className="size-4 transition-transform group-open/ek:rotate-180" /> {t.details}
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

      {error && !messageError && !emailError && (
        <p id={errorId} role="alert" className="belir mt-3 text-sm text-red-700 dark:text-red-300">
          {error}
          {(error === t.failed || error === t.robot || error === t.limit) && mailto && (
            <a href={mailto} className="ml-2 underline">
              {t.fallback}
            </a>
          )}
        </p>
      )}
      {blocked && status !== "sent" && (
        <p role="status" className="belir mt-5 text-sm">
          {t.blocked}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="dugme dugme-dolu disabled:cursor-not-allowed disabled:opacity-60"
        >
          {server && status === "sent" ? (
            <>
              <Check className="belir size-4" /> {t.sentShort}
            </>
          ) : (
            <>
              {server ? <Send className="size-4" /> : <Mail className="size-4" />} {server ? (status === "sending" ? t.sending : t.send) : t.submit}
            </>
          )}
        </button>
        {/* E-posta uygulaması olmayanlar için; sunucudan gönderim çalışıyorsa gerek kalmaz. */}
        {(!server || failed) && (
          <>
            <button type="button" onClick={openGmail} className="dugme">
              <ExternalLink className="size-4" /> {t.gmail}
            </button>
            <button type="button" onClick={copyMessage} className="dugme">
              {copy === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />} {t.copy}
            </button>
          </>
        )}
      </div>
      {!server && <p className="mt-3 text-xs text-muted">{t.sourceNote}</p>}
      <p role="status" className="mt-3 min-h-5 text-sm text-muted">
        {/* Mesaj gidince onay, e-posta uygulamasına bırakılınca açılan zarf çizilir */}
        {copy === "idle" && (status === "sent" || status === "opened") && (
          <svg aria-hidden="true" viewBox="0 0 16 16" className="sonuc-isareti mr-1.5 inline size-4 -translate-y-px fill-none stroke-accent stroke-[1.5]">
            {status === "sent" ? <path pathLength={1} d="M2.5 8.5 6.5 12.5 13.5 4" /> : <path pathLength={1} d="M2 6.5V14H14V6.5L8 2 2 6.5 8 10.5 14 6.5" />}
          </svg>
        )}
        {(copy === "copied" ? t.copied : copy === "failed" ? t.copyFailed : status === "sent" ? t.sent : status === "opened" ? t.opened : server && status === "sending" && !token ? t.checking : "").replace("{email}", email)}
      </p>
    </form>
  );
}
