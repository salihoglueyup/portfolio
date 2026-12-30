import { ClosingContact } from "@/components/sections/ClosingContact";
import { BackToTop } from "@/components/ui/BackToTop";
import { Bolum } from "@/components/ui/Bolum";
import { Comments } from "@/components/ui/Comments";
import { Sayfa } from "@/components/ui/Sayfa";
import { ShareBar } from "@/components/ui/ShareBar";
import { profiles } from "@/lib/data/profile";
import { postNeighbours, serviceForTags } from "@/lib/related";
import { JsonLd } from "@/components/ui/JsonLd";
import { Metin } from "@/components/ui/Metin";
import { PageHead } from "@/components/ui/PageHead";
import { PrevNext } from "@/components/ui/PrevNext";
import { ProjeSatirlari } from "@/components/ui/ProjeSatirlari";
import { TasinanBaslik } from "@/components/ui/TasinanBaslik";
import { ViewCount } from "@/components/ui/ViewCount";
import { SayfaIzi } from "@/components/ui/SayfaIzi";
import { features } from "@/lib/server/env";
import { postDate } from "@/components/views/postDate";
import { paths, type Locale } from "@/lib/i18n";
import { postGraph } from "@/lib/jsonld";
import type { Post } from "@/lib/posts";
import { getProjects, projectLine } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

export function PostView({ locale, post, children }: { locale: Locale; post: Post; children: React.ReactNode }) {
  const t = ui[locale].blog;
  const project = getProjects(locale).find((p) => p.slug === post.project);
  const { older, newer } = postNeighbours(locale, post.slug);
  const url = `${profiles[locale].siteUrl}${paths[locale].post(post.slug)}`;

  return (
    <Sayfa>
      <SayfaIzi />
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
            {post.draft && <p>TASLAK · canlı sitede görünmez</p>}
            <p>
              <time dateTime={post.date}>{postDate(locale, post.date)}</time> · {post.minutes} {t.minutes}
              {features.redis() && <ViewCount slug={post.slug} label={t.views} />} · {post.tags.map((tag) => label(locale, tag)).join(", ")}
            </p>
          </>
        }
        title={<TasinanBaslik slug={post.slug}>{post.title}</TasinanBaslik>}
        lead={post.summary}
      />

      <Metin
        tocTitle={t.toc}
        contentsTitle={ui[locale].blog.contents}
        toc={post.toc}
        after={
          <>
            {post.updated && (
              <p className="bilgi mt-8">
                {ui[locale].projects.updated}: <time dateTime={post.updated}>{postDate(locale, post.updated)}</time>
              </p>
            )}
            <div className="mt-10">
              <ShareBar locale={locale} url={url} />
            </div>
          </>
        }
      >
        {children}
      </Metin>

      {project && (
        <Bolum id="ilgili-proje" title={t.related} kucuk>
          <ProjeSatirlari locale={locale} projects={[projectLine(locale, project)]} />
        </Bolum>
      )}
      <PrevNext
        label={t.all}
        bant={!project}
        prev={older && { href: paths[locale].post(older.slug), title: older.title, label: t.older }}
        next={newer && { href: paths[locale].post(newer.slug), title: newer.title, label: t.newer }}
      />
      <Comments locale={locale} title={t.comments} />
      <ClosingContact locale={locale} text={t.cta} service={serviceForTags(locale, post.tags)} />
      <BackToTop label={t.top} />
    </Sayfa>
  );
}
