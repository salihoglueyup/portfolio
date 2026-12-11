import { ImageResponse } from "next/og";
import { profile } from "@/lib/data/profile";
import type { Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { label } from "@/lib/ui";

export const size = { width: 1200, height: 630 };

/** Proje bağlantısı paylaşılınca görünen görsel */
export function projectImage(locale: Locale, slug: string) {
  const project = getProjects(locale).find((p) => p.slug === slug);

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
        <div style={{ fontSize: 28, color: "#a8ccf0" }}>{project?.tags.map((t) => label(locale, t)).join(" · ") ?? ""}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76 }}>{project?.title ?? profile.name}</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#9db0c7" }}>{project?.summary ?? ""}</div>
        </div>
        <div style={{ fontSize: 28 }}>{profile.name}</div>
      </div>
    ),
    size,
  );
}
