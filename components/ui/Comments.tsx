"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";

// giscus (GitHub Discussions) yorumları. Kurulum: docs/yorumlar.md.
const REPO = process.env.NEXT_PUBLIC_GISCUS_REPO ?? "salihoglueyup/portfolio";
const REPO_ID = process.env.NEXT_PUBLIC_GISCUS_REPO_ID;
const CATEGORY = process.env.NEXT_PUBLIC_GISCUS_CATEGORY ?? "Yorumlar";
const CATEGORY_ID = process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID;

export const commentsEnabled = Boolean(REPO_ID && CATEGORY_ID);

const themeName = () => (document.documentElement.dataset.theme === "light" ? "noborder_light" : "noborder_dark");

/** Yorum alanı ekrana yaklaşınca yüklenir; sitenin teması değişince yorumların teması da değişir. */
export function Comments({ locale, title }: { locale: Locale; title: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || !commentsEnabled) return;

    const load = () => {
      if (el.querySelector("script, iframe")) return;
      const script = document.createElement("script");
      script.src = "https://giscus.app/client.js";
      script.async = true;
      script.crossOrigin = "anonymous";
      Object.entries({
        repo: REPO,
        repoId: REPO_ID!,
        category: CATEGORY,
        categoryId: CATEGORY_ID!,
        mapping: "pathname",
        strict: "1",
        reactionsEnabled: "1",
        emitMetadata: "0",
        inputPosition: "top",
        theme: themeName(),
        lang: locale,
        loading: "lazy",
      }).forEach(([key, value]) => (script.dataset[key] = value));
      el.appendChild(script);
    };

    const seen = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
          seen.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    seen.observe(el);

    // Tema düğmesi <html data-theme> değiştirir; yorum penceresine bildir.
    const themes = new MutationObserver(() => {
      el.querySelector<HTMLIFrameElement>("iframe.giscus-frame")?.contentWindow?.postMessage(
        { giscus: { setConfig: { theme: themeName() } } },
        "https://giscus.app",
      );
    });
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      seen.disconnect();
      themes.disconnect();
    };
  }, [locale]);

  if (!commentsEnabled) return null;
  return (
    <section aria-label={title} className="mt-14 border-t border-line pt-8">
      <h2 className="text-lg font-medium">{title}</h2>
      <div ref={box} className="mt-6 min-h-24" />
    </section>
  );
}
