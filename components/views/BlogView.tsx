import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { PostList } from "@/components/ui/PostList";
import { paths, type Locale } from "@/lib/i18n";
import { postListGraph } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

export function BlogView({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;

  return (
    <main className="sayfa pb-24 pt-12">
      <JsonLd data={postListGraph(locale)} />
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].blog]]} title={t.title} lead={t.lead} />
      <div className="mt-10">
        <PostList locale={locale} posts={getPosts(locale)} />
      </div>
      <a href={paths[locale].rss} className="mt-8 inline-block py-1 text-muted underline underline-offset-4 hover:text-accent">
        RSS
      </a>
    </main>
  );
}
