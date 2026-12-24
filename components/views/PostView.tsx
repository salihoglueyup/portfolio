import { ClosingContact } from "@/components/sections/ClosingContact";
import { BackToTop } from "@/components/ui/BackToTop";
import { Comments } from "@/components/ui/Comments";
import { ShareBar } from "@/components/ui/ShareBar";
import { profiles } from "@/lib/data/profile";
import { postNeighbours, serviceForTags } from "@/lib/related";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { PrevNext } from "@/components/ui/PrevNext";
import { ProjectCard } from "@/components/ui/ProjectCard";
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
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={postGraph(locale, post)} />
      <PageHead
        locale={locale}
        long
        crumbs={[
          [t.title, paths[locale].blog],
          [post.title, paths[locale].post(post.slug)],
        ]}
        kicker={
          <>
            {post.draft && <p className="mb-3">TASLAK · canlı sitede görünmez</p>}
            <p className="flex flex-wrap gap-x-3">
              {post.tags.map((tag) => label(locale, tag)).join(" · ")}
              <span className="text-muted">
                <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
                {features.redis() && <ViewCount slug={post.slug} label={t.views} />}
              </span>
            </p>
          </>
        }
        title={post.title}
        lead={post.summary}
      />

      <div className="mt-12 border-t border-line pt-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-16">
        <aside>
          <Toc title={t.toc} items={post.toc} />
        </aside>
        <div className="min-w-0">
          <article className="yazi">{children}</article>
          <div className="mt-14">
            <ShareBar locale={locale} url={url} />
          </div>
        </div>
      </div>

      {project && (
        <section className="mt-14 border-t border-line pt-10">
          <h2 className="text-2xl">{t.related}</h2>
          <div className="mt-6 max-w-2xl">
            <ProjectCard locale={locale} project={project} layout="row" />
          </div>
        </section>
      )}
      <PrevNext
        label={t.all}
        prev={older && { href: paths[locale].post(older.slug), title: older.title, label: t.older }}
        next={newer && { href: paths[locale].post(newer.slug), title: newer.title, label: t.newer }}
      />
      <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, post.tags)} />
      <Comments locale={locale} title={t.comments} />
      <BackToTop label={t.top} />
    </main>
  );
}
