"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import type { Post } from "@/lib/posts";
import { PROJECT_TAGS } from "@/lib/types";
import { label, ui } from "@/lib/ui";

function Meta({ locale, post }: { locale: Locale; post: Post }) {
  const t = ui[locale].blog;
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
      <span className="text-accent">{post.tags.map((tag) => label(locale, tag)).join(" · ")}</span>
      <span>
        <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
      </span>
    </p>
  );
}

/** Yazı listesi: en yeni yazı geniş kartta, diğerleri ızgarada; konu etiketine göre süzülür. */
export function PostList({ locale, posts }: { locale: Locale; posts: Post[] }) {
  const t = ui[locale].blog;
  const [active, setActive] = useState("");
  const filters = ["", ...PROJECT_TAGS.filter((tag) => posts.some((p) => p.tags.includes(tag)))];
  const shown = active ? posts.filter((p) => (p.tags as string[]).includes(active)) : posts;
  // Süzgeç yokken en yeni yazı öne çıkar.
  const [featured, rest] = active ? [undefined, shown] : [shown[0], shown.slice(1)];

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t.filter}>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className="rounded-full border border-line px-4 py-2 text-sm text-muted hover:border-accent aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg"
          >
            {filter ? label(locale, filter) : ui[locale].projects.everything}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {t.shown}
      </p>

      {featured && (
        <Link
          href={paths[locale].post(featured.slug)}
          className="glow-card group mt-8 block rounded-3xl border border-accent/30 bg-linear-to-br from-surface to-bg p-7 sm:p-10"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{t.latest}</p>
          <h2 className="mt-4 max-w-3xl text-2xl font-medium leading-tight tracking-tight group-hover:text-accent sm:text-3xl">
            {featured.title}
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">{featured.summary}</p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Meta locale={locale} post={featured} />
            <span className="inline-flex items-center gap-2 text-sm text-accent">
              {t.read} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      )}

      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {rest.map((post) => (
          <li key={post.slug}>
            <Link
              href={paths[locale].post(post.slug)}
              className="glow-card group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6"
            >
              <Meta locale={locale} post={post} />
              <h2 className="mt-3 text-lg font-medium leading-snug tracking-tight group-hover:text-accent">{post.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{post.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-accent">
                {t.read} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
