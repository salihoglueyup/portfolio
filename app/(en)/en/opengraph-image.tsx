import { pageImage, size } from "@/components/views/projectImage";

export { size };
export const alt = "AI Systems Analyst & Full-Stack Developer | Eyüp Zeki Salihoğlu";
export const contentType = "image/png";

export default function Image() {
  return pageImage("en", "home");
}
