import { postImage, size } from "@/components/views/projectImage";
import { getPosts } from "@/lib/posts";

export { size };
export const alt = "Post preview image";
export const contentType = "image/png";

export function generateStaticParams() {
  return getPosts("en").map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return postImage("en", (await params).slug);
}
