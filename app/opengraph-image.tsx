import { shareImage, size } from "@/components/views/projectImage";
import { profile } from "@/lib/data/profile";

export const alt = `${profile.name} | ${profile.title}`;
export { size };
export const contentType = "image/png";

export default function Image() {
  return shareImage({ eyebrow: profile.title, title: profile.headline, subtitle: profile.tagline });
}
