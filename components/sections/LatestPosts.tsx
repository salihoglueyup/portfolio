import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts, PINNED_POST, type Post } from "@/lib/posts";
import { ui } from "@/lib/ui";

function Meta({ locale, post }: { locale: Locale; post: Post }) {
  return (
    <span className="block font-mono text-xs text-muted">
      <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {ui[locale].blog.minutes}
    </span>
  );
}

/** Ana sayfada sabit yazı büyük, en yeni üç yazı yanında liste hâlinde. */
export function LatestPosts({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;
  const posts = getPosts(locale);
  if (!posts.length) return null;
  const pinned = posts.find((post) => post.slug === PINNED_POST) ?? posts[0];
  const latest = posts.filter((post) => post !== pinned).slice(0, 3);

  return (
    <section id="yazilar" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.title} title={t.startTitle} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Link
          href={paths[locale].post(pinned.slug)}
          className="glow-card group flex flex-col self-start rounded-3xl border border-accent/30 bg-surface/60 p-7 sm:p-9"
        >
          <Meta locale={locale} post={pinned} />
          <h3 className="mt-4 text-balance text-2xl font-medium leading-tight tracking-tight group-hover:text-accent sm:text-3xl">{pinned.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{pinned.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm text-accent">
            {t.read} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
        <div>
          <h3 className="text-sm text-accent">{t.homeTitle.replace(".", "")}</h3>
          <ul className="mt-2 divide-y divide-line">
            {latest.map((post) => (
              <li key={post.slug}>
                <Link href={paths[locale].post(post.slug)} className="group block py-4">
                  <span className="block font-medium leading-snug group-hover:text-accent">{post.title}</span>
                  <span className="mt-1.5 block">
                    <Meta locale={locale} post={post} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={paths[locale].blog}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
          >
            {t.all} ({posts.length}) <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
