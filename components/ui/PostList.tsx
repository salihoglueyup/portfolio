"use client";

import Link from "next/link";
import { useState } from "react";
import { TagFilter } from "@/components/ui/TagFilter";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import type { Post } from "@/lib/posts";
import type { ProjectTag } from "@/lib/types";
import { label, ui } from "@/lib/ui";

/** Yazı listesi: solda tarih ve konu, sağda başlık ve özet. Süzgeç yokken en yeni yazının başlığı büyüktür. */
export function PostList({ locale, posts }: { locale: Locale; posts: Post[] }) {
  const t = ui[locale].blog;
  const [active, setActive] = useState<ProjectTag | "">("");
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts;

  return (
    <>
      <TagFilter locale={locale} title={t.filter} items={posts} active={active} onChange={setActive} />
      <p className="sr-only" aria-live="polite">
        {shown.length} {t.shown}
      </p>
      <ul className="mt-10 border-b border-line">
        {shown.map((post, i) => {
          const newest = i === 0 && !active;
          return (
            <li key={post.slug} className="border-t border-line">
              <Link
                href={paths[locale].post(post.slug)}
                className={`group grid grid-cols-1 gap-x-16 gap-y-3 lg:grid-cols-[15rem_minmax(0,1fr)] ${newest ? "py-10" : "py-7"}`}
              >
                <div className="flex flex-wrap gap-x-3 text-sm text-muted lg:block lg:space-y-1 lg:pt-1.5">
                  {newest && <span className="block text-fg">{t.latest}</span>}
                  <span className="block">
                    <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
                  </span>
                  <span className="block text-accent">{post.tags.map((tag) => label(locale, tag)).join(" · ")}</span>
                </div>
                <div className="min-w-0">
                  <h2 className={`max-w-[26em] leading-tight group-hover:text-accent ${newest ? "text-[min(1.875rem,7.5vw)] sm:text-4xl" : "text-xl sm:text-2xl"}`}>{post.title}</h2>
                  <p className={`mt-3 max-w-[44em] text-muted ${newest ? "text-lg" : ""}`}>{post.summary}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
