"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { BRIEF_LIMITS, briefMailto, type Brief } from "@/lib/brief";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none";

/** Sunucusuz teklif formu: bilgileri hazır bir e-postaya dönüştürür. */
export function BriefForm({ locale, email, services }: { locale: Locale; email: string; services: string[] }) {
  const t = ui[locale].brief;
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as unknown as Brief;
    if (data.message.trim().length < BRIEF_LIMITS.min) {
      setError(t.tooShort);
      event.currentTarget.message.focus();
      return;
    }
    setError("");
    setSent(true);
    window.location.href = briefMailto(locale, email, data);
  }

  const optional = <span className="text-muted"> ({t.optional})</span>;

  return (
    <form onSubmit={submit} noValidate className="mx-auto mt-14 max-w-2xl border-t border-line pt-10 text-left">
      <h3 className="text-lg font-medium">{t.title}</h3>
      <p className="mt-1 text-sm text-muted">{t.lead}</p>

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
          <input name="name" autoComplete="name" maxLength={80} className={field} />
        </label>
        <label className="text-sm">
          {t.company}
          {optional}
          <input name="company" autoComplete="organization" maxLength={80} className={field} />
        </label>
        <label className="text-sm sm:col-span-2">
          {t.message}
          <textarea
            name="message"
            required
            rows={5}
            maxLength={BRIEF_LIMITS.max}
            placeholder={t.messageHint}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "brief-error" : undefined}
            className={field}
          />
        </label>
        <label className="text-sm">
          {t.timeline}
          {optional}
          <input name="timeline" maxLength={80} className={field} />
        </label>
        <label className="text-sm">
          {t.budget}
          {optional}
          <input name="budget" maxLength={80} className={field} />
        </label>
      </div>

      {error && (
        <p id="brief-error" role="alert" className="mt-3 text-sm text-red-300 light:text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
      >
        <Send className="size-4" /> {t.submit}
      </button>
      {sent && (
        <p role="status" className="mt-3 text-sm text-muted">
          {t.opened}
        </p>
      )}
    </form>
  );
}
