import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { postListGraph } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

export function BlogView({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={postListGraph(locale)} />
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].blog]]} />
      <h1 className="mt-8 text-4xl font-medium tracking-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.lead}</p>
      <ul className="mt-10 divide-y divide-line border-y border-line">
        {getPosts(locale).map((post) => (
          <li key={post.slug}>
            <Link href={paths[locale].post(post.slug)} className="group block py-7">
              <p className="font-mono text-xs text-muted">
                <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
              </p>
              <h2 className="mt-2 text-xl font-medium tracking-tight group-hover:text-accent">{post.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{post.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      <a href={paths[locale].rss} className="mt-6 inline-block font-mono text-xs text-muted underline underline-offset-4 hover:text-fg">
        RSS
      </a>
    </main>
  );
}
