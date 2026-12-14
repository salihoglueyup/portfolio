import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

/** Ana sayfada en yeni üç yazı. */
export function LatestPosts({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;
  const posts = getPosts(locale);
  if (!posts.length) return null;

  return (
    <section id="yazilar" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.title} title={t.homeTitle} lead={t.lead} />
      <ul className="grid gap-4 md:grid-cols-3">
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug} className="reveal">
            <Link
              href={paths[locale].post(post.slug)}
              className="glow-card group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-6"
            >
              <p className="font-mono text-xs text-muted">
                <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
              </p>
              <h3 className="mt-3 text-lg font-medium leading-snug tracking-tight group-hover:text-accent">{post.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{post.summary}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-accent">
                {t.read} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <Link
          href={paths[locale].blog}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent"
        >
          {t.all} ({posts.length}) <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
