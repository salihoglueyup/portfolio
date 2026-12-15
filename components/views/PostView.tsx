import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ClosingContact } from "@/components/sections/ClosingContact";
import { BackToTop } from "@/components/ui/BackToTop";
import { Comments } from "@/components/ui/Comments";
import { ShareBar } from "@/components/ui/ShareBar";
import { profiles } from "@/lib/data/profile";
import { postNeighbours, serviceForTags } from "@/lib/related";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { Toc } from "@/components/ui/Toc";
import { ViewCount } from "@/components/ui/ViewCount";
import { features } from "@/lib/server/env";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { postGraph } from "@/lib/jsonld";
import type { Post } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

export function PostView({ locale, post, children }: { locale: Locale; post: Post; children: React.ReactNode }) {
  const t = ui[locale].blog;
  const project = getProjects(locale).find((p) => p.slug === post.project);
  const { older, newer } = postNeighbours(locale, post.slug);
  const url = `${profiles[locale].siteUrl}${paths[locale].post(post.slug)}`;

  return (
    <main className="mx-auto max-w-6xl px-5 py-16 lg:grid lg:grid-cols-[minmax(0,48rem)_14rem] lg:justify-between lg:gap-12">
      <div className="min-w-0">
      <JsonLd data={postGraph(locale, post)} />
      <Breadcrumbs
        locale={locale}
        items={[
          [t.title, paths[locale].blog],
          [post.title, paths[locale].post(post.slug)],
        ]}
      />
      {post.draft && (
        <p className="mt-6 inline-block rounded-full border border-accent/50 px-3 py-1 font-mono text-xs text-accent">TASLAK · canlı sitede görünmez</p>
      )}
      <p className="mt-10 flex flex-wrap gap-x-3 font-mono text-xs">
        <span className="text-accent">{post.tags.map((tag) => label(locale, tag)).join(" · ")}</span>
        <span className="text-muted">
        <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
        {features.redis() && <ViewCount slug={post.slug} label={t.views} />}
        </span>
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{post.summary}</p>

      <article className="mt-8 border-t border-line pt-2">{children}</article>

      <div className="mt-12 border-t border-line pt-8">
        <ShareBar locale={locale} url={url} />
      </div>

      {project && (
        <Link
          href={paths[locale].project(project.slug)}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
        >
          {t.related}: {project.title} <ArrowUpRight className="size-4" />
        </Link>
      )}

      {(older || newer) && (
        <nav aria-label={t.all} className="mt-12 grid gap-3 sm:grid-cols-2">
          {older ? (
            <Link href={paths[locale].post(older.slug)} rel="prev" className="glow-card rounded-2xl border border-line p-5">
              <span className="flex items-center gap-2 font-mono text-xs text-muted">
                <ArrowLeft className="size-4" /> {t.older}
              </span>
              <span className="mt-2 block font-medium leading-snug">{older.title}</span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {newer && (
            <Link href={paths[locale].post(newer.slug)} rel="next" className="glow-card rounded-2xl border border-line p-5 sm:text-right">
              <span className="flex items-center gap-2 font-mono text-xs text-muted sm:justify-end">
                {t.newer} <ArrowRight className="size-4" />
              </span>
              <span className="mt-2 block font-medium leading-snug">{newer.title}</span>
            </Link>
          )}
        </nav>
      )}
      <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, post.tags)} />
      <Comments locale={locale} title={t.comments} />
      <BackToTop label={t.top} />
      </div>
      <aside className="pt-[10.5rem]">
        <Toc title={t.toc} items={post.toc} />
      </aside>
    </main>
  );
}
