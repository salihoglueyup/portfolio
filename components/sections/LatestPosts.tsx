import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bolum, satirBaglantisi } from "@/components/ui/Bolum";
import { TasinanBaslik } from "@/components/ui/TasinanBaslik";
import { postDate } from "@/components/views/postDate";
import { FEATURED_POST } from "@/lib/data/oneCikan";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

/** Öne çıkan yazı özetiyle, ardından en yeni iki yazı ve bütün yazıların bağlantısı */
export function LatestPosts({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;
  const posts = getPosts(locale);
  if (!posts.length) return null;

  const featured = posts.find((post) => post.slug === FEATURED_POST);
  const shown = [...(featured ? [featured] : []), ...posts.filter((post) => post !== featured)].slice(0, 3);

  return (
    <Bolum id="yazilar" title={t.title} count={posts.length}>
      <ul>
        {shown.map((post) => (
          <li key={post.slug} className="satir">
            <Link href={paths[locale].post(post.slug)} transitionTypes={ILERI} className={satirBaglantisi}>
              <span>
                <TasinanBaslik slug={post.slug}>{post.title}</TasinanBaslik>
                {post === featured && <span className="mt-1 block text-[0.9375rem] font-normal text-muted">{post.summary}</span>}
              </span>
              <time dateTime={post.date} className="bilgi shrink-0 font-normal">
                {postDate(locale, post.date)}
              </time>
            </Link>
          </li>
        ))}
        <li className="satir">
          <Link href={paths[locale].blog} transitionTypes={ILERI} className="ic flex items-center gap-1.5 py-3.5 font-[550] text-accent hover:bg-surface">
            {t.all} <ArrowRight className="size-4" />
          </Link>
        </li>
      </ul>
    </Bolum>
  );
}
