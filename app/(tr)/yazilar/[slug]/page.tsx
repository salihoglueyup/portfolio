import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostView } from "@/components/views/PostView";
import { paths } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { POST_SEARCH } from "@/lib/data/seo";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findPost = (slug: string) => getPosts("tr").find((post) => post.slug === slug);

export function generateStaticParams() {
  return getPosts("tr").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    locale: "tr",
    title: post.title,
    description: post.summary,
    ...(POST_SEARCH[post.slug] && { search: { ...POST_SEARCH[post.slug].tr, alone: true } }),
    urls: { tr: paths.tr.post(post.slug), en: paths.en.post(post.slug) },
    publishedTime: post.date,
    ownImage: true,
  });
}

export default async function Page({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/yazilar/${post.slug}.mdx`);

  return (
    <PostView locale="tr" post={post}>
      <Content />
    </PostView>
  );
}
