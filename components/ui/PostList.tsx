"use client";

import Link from "next/link";
import { useState } from "react";
import { TagFilter } from "@/components/ui/TagFilter";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import type { Post } from "@/lib/posts";
import type { ProjectTag } from "@/lib/types";
import { label, ui } from "@/lib/ui";

/** Yazı listesi: en yeni başta, konuya göre süzülebilir */
export function PostList({ locale, posts }: { locale: Locale; posts: Post[] }) {
  const t = ui[locale].blog;
  const [active, setActive] = useState<ProjectTag | "">("");
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts;

  return (
    <>
      <div className="satir">
        <div className="ic py-3">
          <TagFilter locale={locale} title={t.filter} items={posts} active={active} onChange={setActive} />
          <p className="sr-only" aria-live="polite">
            {shown.length} {t.shown}
          </p>
        </div>
      </div>
      <ul>
        {shown.map((post) => (
          <li key={post.slug} className="satir">
            <Link href={paths[locale].post(post.slug)} className="ic group block py-4 hover:bg-surface">
              <h2 className="text-lg font-semibold leading-snug group-hover:text-accent">{post.title}</h2>
              <p className="mt-1.5 text-[0.9375rem] text-muted">{post.summary}</p>
              <p className="bilgi mt-2">
                <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes} · {post.tags.map((tag) => label(locale, tag)).join(", ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
