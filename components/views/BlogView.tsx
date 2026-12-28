import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { OrtakKayitlar } from "@/components/ui/OrtakKayitlar";
import { PostList } from "@/components/ui/PostList";
import { Sayfa } from "@/components/ui/Sayfa";
import { FEATURED_POST } from "@/lib/data/oneCikan";
import { paths, type Locale } from "@/lib/i18n";
import { postListGraph } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

export function BlogView({ locale }: { locale: Locale }) {
  const t = ui[locale].blog;

  return (
    <Sayfa>
      <JsonLd data={postListGraph(locale)} />
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].blog]]} title={t.title} lead={t.lead} />
      <PostList locale={locale} posts={getPosts(locale)} featured={FEATURED_POST} figure={<OrtakKayitlar names={t.leak} />} />
    </Sayfa>
  );
}
