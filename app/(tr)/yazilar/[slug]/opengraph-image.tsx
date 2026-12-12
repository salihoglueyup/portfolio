import { postImage, size } from "@/components/views/projectImage";
import { getPosts } from "@/lib/posts";

export { size };
export const alt = "Yazı tanıtım görseli";
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts("tr").map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return postImage("tr", (await params).slug);
}
