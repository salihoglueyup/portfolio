"use client";

import Link from "next/link";
import { useState } from "react";
import { TagFilter } from "@/components/ui/TagFilter";
import { TasinanBaslik } from "@/components/ui/TasinanBaslik";
import { useKayma } from "@/components/ui/useKayma";
import { postDate } from "@/components/views/postDate";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import type { Post } from "@/lib/posts";
import type { ProjectTag } from "@/lib/types";
import { label, ui } from "@/lib/ui";

type Props = { locale: Locale; posts: Post[]; featured?: string; figure?: React.ReactNode };

/** Yazı listesi: öne çıkan yazı şekliyle en üstte, ardından en yeniler; konuya göre süzülünce düz tarih sırası */
export function PostList({ locale, posts, featured, figure }: Props) {
  const t = ui[locale].blog;
  const [active, setActive] = useState<ProjectTag | "">("");
  const { liste, olc } = useKayma<HTMLUListElement>();
  const first = active ? undefined : posts.find((p) => p.slug === featured);
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : [...(first ? [first] : []), ...posts.filter((p) => p !== first)];

  function choose(tag: ProjectTag | "") {
    if (tag === active) return;
    olc();
    setActive(tag);
  }

  return (
    <>
      <div className="satir">
        <div className="ic py-3">
          <TagFilter locale={locale} title={t.filter} items={posts} active={active} onChange={choose} />
          <p className="sr-only" aria-live="polite">
            {shown.length} {t.shown}
          </p>
        </div>
      </div>
      <ul ref={liste}>
        {shown.map((post) => (
          <li key={post.slug} className="satir">
            <Link href={paths[locale].post(post.slug)} transitionTypes={ILERI} className={`ic group hover:bg-surface ${post === first ? "grid items-center gap-x-8 py-6 md:grid-cols-[minmax(0,1fr)_auto]" : "block py-4"}`}>
              <div>
                {post === first && <p className="bilgi mb-1.5 text-accent">{t.featured}</p>}
                <h2 className={`font-semibold leading-snug group-hover:text-accent ${post === first ? "text-[1.375rem]" : "text-lg"}`}>
                  <TasinanBaslik slug={post.slug}>{post.title}</TasinanBaslik>
                </h2>
                <p className={`mt-1.5 ${post === first ? "" : "text-[0.9375rem] text-muted"}`}>{post.summary}</p>
                <p className="bilgi mt-2">
                  <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes} · {post.tags.map((tag) => label(locale, tag)).join(", ")}
                </p>
              </div>
              {post === first && figure}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
