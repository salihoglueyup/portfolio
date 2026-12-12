"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Yanıttaki Markdown bağlantılarını yalnızca bu sitenin adreslerine izin vererek bağlantıya çevirir. */
function Linked({ text, site }: { text: string; site: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return parts.map((part, i) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!match) return <span key={i}>{part}</span>;
    const [, label, href] = match;
    const local = href.startsWith(site) ? href.slice(site.length) || "/" : href.startsWith("/") ? href : null;
    if (!local) return <span key={i}>{label}</span>;
    return (
      <a key={i} href={local} className="text-accent underline underline-offset-4">
        {label}
      </a>
    );
  });
}

/** "Bana sor" yanıtı: sunucudan akış hâlinde gelir. */
export function AskAnswer({ locale, question, site, email }: { locale: Locale; question: string; site: string; email: string }) {
  const t = ui[locale].command;
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState<"loading" | "done" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const res = await fetch("/api/sor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, locale }),
          signal: controller.signal,
        });
        if (!res.ok || !res.body) {
          const { error } = (await res.json().catch(() => ({}))) as { error?: string };
          setAnswer(error === "sinir" ? t.askLimit : error === "kapali" || error === "tavan" ? t.askClosed : t.askError);
          setState("error");
          return;
        }
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let text = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          text += value;
          setAnswer(text.replace("\n\n[reddedildi]", `\n\n${t.askRefused}`).replace("\n\n[hata]", `\n\n${t.askError}`));
        }
        setState("done");
      } catch {
        if (!controller.signal.aborted) {
          setAnswer(t.askError);
          setState("error");
        }
      }
    })();
    return () => controller.abort();
  }, [question, locale, t]);

  return (
    <div className="p-4 text-sm" aria-live="polite" aria-busy={state === "loading"}>
      <p className="font-medium">{question}</p>
      <div className="mt-3 whitespace-pre-wrap leading-relaxed text-muted">
        {answer ? <Linked text={answer} site={site} /> : t.asking}
      </div>
      {state === "error" && (
        <a href={`mailto:${email}`} className="mt-3 inline-block text-accent underline underline-offset-4">
          {email}
        </a>
      )}
      <p className="mt-4 font-mono text-[11px] text-muted">{t.askNote}</p>
    </div>
  );
}
