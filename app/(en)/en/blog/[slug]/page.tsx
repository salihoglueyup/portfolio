import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostView } from "@/components/views/PostView";
import { enPostSlug, postIdFromEn } from "@/lib/data/adresler";
import { paths } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { POST_SEARCH } from "@/lib/data/seo";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

// Adres İngilizce addır; içerik dosyası ve kimlik Türkçe addır (lib/data/adresler.ts).
const findPost = (slug: string) => getPosts("en").find((post) => post.slug === postIdFromEn(slug));

export function generateStaticParams() {
  return getPosts("en").map(({ slug }) => ({ slug: enPostSlug(slug) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = findPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    locale: "en",
    title: post.title,
    description: post.summary,
    ...(POST_SEARCH[post.slug] && { search: { ...POST_SEARCH[post.slug].en, alone: true } }),
    urls: { tr: paths.tr.post(post.slug), en: paths.en.post(post.slug) },
    publishedTime: post.date,
    ownImage: true,
  });
}

export default async function Page({ params }: Props) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  const { default: Content } = await import(`@/content/blog/${post.slug}.mdx`);

  return (
    <PostView locale="en" post={post}>
      <Content />
    </PostView>
  );
}
