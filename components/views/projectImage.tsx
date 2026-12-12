import { ImageResponse } from "next/og";
import { postDate } from "@/components/views/postDate";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

export const size = { width: 1200, height: 630 };

/** Bağlantı paylaşılınca görünen görselin ortak düzeni */
function shareImage({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(180deg, #030812 55%, #1d6aa8 100%)",
          color: "#f2f7fc",
        }}
      >
        <div style={{ fontSize: 28, color: "#a8ccf0" }}>{eyebrow}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 40 ? 62 : 76, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#9db0c7" }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 28 }}>{profile.name}</div>
      </div>
    ),
    size,
  );
}

export function projectImage(locale: Locale, slug: string) {
  const project = getProjects(locale).find((p) => p.slug === slug);
  return shareImage({
    eyebrow: project?.tags.map((t) => label(locale, t)).join(" · ") ?? "",
    title: project?.title ?? profile.name,
    subtitle: project?.summary ?? "",
  });
}

export function postImage(locale: Locale, slug: string) {
  const post = getPosts(locale).find((p) => p.slug === slug);
  return shareImage({
    eyebrow: post ? `${ui[locale].blog.title} · ${postDate(locale, post.date)}` : ui[locale].blog.title,
    title: post?.title ?? profile.name,
    subtitle: post?.summary ?? "",
  });
}
