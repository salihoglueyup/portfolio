import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bolum, satirBaglantisi } from "@/components/ui/Bolum";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

/** En yeni üç yazı ve bütün yazıların bağlantısı */
export function LatestPosts({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;
  const posts = getPosts(locale);
  if (!posts.length) return null;

  return (
    <Bolum id="yazilar" title={t.title} count={posts.length}>
      <ul>
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug} className="satir">
            <Link href={paths[locale].post(post.slug)} className={satirBaglantisi}>
              {post.title}
              <time dateTime={post.date} className="bilgi shrink-0 font-normal">
                {postDate(locale, post.date)}
              </time>
            </Link>
          </li>
        ))}
        <li className="satir">
          <Link href={paths[locale].blog} className="ic flex items-center gap-1.5 py-3.5 font-[550] text-accent hover:bg-surface">
            {t.all} <ArrowRight className="size-4" />
          </Link>
        </li>
      </ul>
    </Bolum>
  );
}
