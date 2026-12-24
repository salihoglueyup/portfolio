import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts, PINNED_POST } from "@/lib/posts";
import { ui } from "@/lib/ui";

/** Ana sayfada önce sabit yazı, ardından en yeni üç yazı; hepsi tek liste. */
export function LatestPosts({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;
  const posts = getPosts(locale);
  if (!posts.length) return null;
  const pinned = posts.find((post) => post.slug === PINNED_POST) ?? posts[0];
  const shown = [pinned, ...posts.filter((post) => post !== pinned).slice(0, 3)];

  return (
    <section id="yazilar" className="sayfa py-14 md:py-16">
      <SectionHeading title={t.startTitle} />
      <ul className="border-b border-line">
        {shown.map((post) => (
          <li key={post.slug} className="border-t border-line">
            <Link href={paths[locale].post(post.slug)} className="group grid grid-cols-1 gap-x-10 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-baseline">
              <span className="text-lg font-semibold group-hover:text-accent">{post.title}</span>
              <span className="text-sm text-muted">
                <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
              </span>
              {post === pinned && <span className="mt-1 max-w-[44em] text-muted">{post.summary}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <Link href={paths[locale].blog} className="mt-6 inline-flex items-center gap-2 py-2 font-semibold text-accent hover:text-fg">
        {t.all} ({posts.length}) <ArrowRight className="size-4" />
      </Link>
    </section>
  );
}
