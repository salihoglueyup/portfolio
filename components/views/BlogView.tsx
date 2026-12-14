import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/ui/JsonLd";
import { PostList } from "@/components/ui/PostList";
import { paths, type Locale } from "@/lib/i18n";
import { postListGraph } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

export function BlogView({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;

  return (
    <main className="section-glow mx-auto max-w-5xl px-5 py-16">
      <JsonLd data={postListGraph(locale)} />
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].blog]]} />
      <h1 className="mt-8 text-4xl font-medium tracking-tight sm:text-5xl">{t.title}</h1>
      <p className="mb-8 mt-4 max-w-2xl text-lg text-muted">{t.lead}</p>
      <PostList locale={locale} posts={getPosts(locale)} />
      <a
        href={paths[locale].rss}
        className="mt-10 inline-block font-mono text-xs text-muted underline underline-offset-4 hover:text-fg"
      >
        RSS
      </a>
    </main>
  );
}
