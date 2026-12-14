import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
import { ui } from "@/lib/ui";

export function PostView({ locale, post, children }: { locale: Locale; post: Post; children: React.ReactNode }) {
  const t = ui[locale].blog;
  const project = getProjects(locale).find((p) => p.slug === post.project);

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
      <p className="mt-10 font-mono text-xs text-accent">
        <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
        {features.redis() && <ViewCount slug={post.slug} label={t.views} />}
      </p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{post.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{post.summary}</p>

      <article className="mt-8 border-t border-line pt-2">{children}</article>

      {project && (
        <Link
          href={paths[locale].project(project.slug)}
          className="mt-12 inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
        >
          {t.related}: {project.title} <ArrowUpRight className="size-4" />
        </Link>
      )}
      </div>
      <aside className="pt-[10.5rem]">
        <Toc title={t.toc} items={post.toc} />
      </aside>
    </main>
  );
}
