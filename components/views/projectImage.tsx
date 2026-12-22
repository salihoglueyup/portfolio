import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { shareSvg } from "@/components/ui/drawings/shareSvg";
import { postDate } from "@/components/views/postDate";
import { profile, profiles } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

export const size = { width: 1200, height: 630 };

/** Paylaşım görsellerindeki EZS imzası (components/ui/Monogram ile aynı çizim, sabit renkler) */
function Monogram({ size }: { size: number }) {
  // Görsel üretici SVG içinde yazıyı desteklemiyor: harfler metin, kavis SVG çizgi.
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: size * 0.22,
        backgroundColor: "#f2f7fc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size} height={size} viewBox="0 0 64 64" style={{ position: "absolute", top: 0, left: 0 }}>
        <path d="M4 50 Q32 34 60 50" fill="none" stroke="#1d6aa8" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div style={{ fontSize: size * 0.34, fontWeight: 700, color: "#030812", marginTop: -size * 0.12 }}>EZS</div>
    </div>
  );
}

/** Bağlantı paylaşılınca görünen görselin ortak düzeni: imza, üst bilgi, başlık, alt metin, adres. */
export function shareImage({ eyebrow, title, subtitle, drawing }: { eyebrow: string; title: string; subtitle: string; drawing?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          color: "#f2f7fc",
          backgroundColor: "#030812",
          // İnce ızgara ve alttan yükselen ışık (sitedeki giriş bölümünün izi)
          backgroundImage:
            "radial-gradient(ellipse 70% 55% at 50% 115%, rgba(29,106,168,0.85), transparent), linear-gradient(rgba(168,204,240,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(168,204,240,0.07) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 56px 56px, 56px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Monogram size={64} />
            <div style={{ fontSize: 28 }}>{profile.name}</div>
          </div>
          <div style={{ fontSize: 24, color: "#a8ccf0" }}>{eyebrow}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ fontSize: drawing ? 64 : title.length > 40 ? 60 : 74, lineHeight: 1.1, letterSpacing: -1 }}>{title}</div>
            <div style={{ fontSize: drawing ? 26 : 28, marginTop: 24, color: "#9db0c7", lineHeight: 1.4 }}>{subtitle}</div>
          </div>
          {drawing && (
            <div style={{ display: "flex", borderRadius: 18, border: "1px solid #2b4163", backgroundColor: "#030812" }}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- paylaşım görselinin içi */}
              <img src={drawing} width={528} height={297} />
            </div>
          )}
        </div>
        <div style={{ fontSize: 22, color: "#a8ccf0" }}>{profile.siteUrl.replace("https://", "")}</div>
      </div>
    ),
    size,
  );
}

export async function projectImage(locale: Locale, slug: string) {
  const svg = await shareSvg(locale, slug);
  const project = getProjects(locale).find((p) => p.slug === slug);
  return shareImage({
    eyebrow: project?.tags.map((t) => label(locale, t)).join(" · ") ?? "",
    title: project?.title ?? profile.name,
    subtitle: project?.summary ?? "",
    drawing: svg && `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`,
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

const capital = (text: string) => text.charAt(0).toLocaleUpperCase() + text.slice(1);
const sentencesOf = (text: string) => text.match(/[^.!?]+[.!?]/g)?.map((s) => s.trim()) ?? [text];

/** Sabit sayfaların paylaşım görselleri: sayfanın kendi başlığı ve tek cümlesi (hepsi sayfada yazanlardan) */
export type SharedPage = "home" | "services" | "about" | "resume" | "tools" | "projects" | "blog";

export function pageImage(locale: Locale, page: SharedPage) {
  const t = ui[locale];
  const person = profiles[locale];
  const texts: Record<SharedPage, { eyebrow: string; title: string; subtitle: string }> = {
    home: { eyebrow: person.title, title: person.headline, subtitle: person.tagline },
    services: { eyebrow: t.servicesPage.title, title: t.servicesPage.heading, subtitle: t.servicesPage.lead },
    about: { eyebrow: t.about.title, title: `${t.about.hello} ${person.name}`, subtitle: `${person.title} · ${person.location}` },
    resume: { eyebrow: person.title, title: t.resume.title, subtitle: capital(t.resume.description) },
    tools: { eyebrow: t.tools.title, title: sentencesOf(t.tools.lead)[0], subtitle: sentencesOf(t.tools.lead).slice(1).join(" ") },
    projects: { eyebrow: t.projects.pageTitle, title: t.projects.title, subtitle: t.projects.pageDescription },
    blog: { eyebrow: t.blog.title, title: t.blog.lead, subtitle: "" },
  };
  return shareImage(texts[page]);
}

export function serviceImage(locale: Locale, slug: string) {
  const service = servicesByLocale[locale].find((s) => s.slug === slug);
  if (!service) notFound();
  return shareImage({
    eyebrow: `${ui[locale].servicesPage.title} · ${service?.title ?? ""}`,
    title: service?.question ?? profiles[locale].name,
    subtitle: service?.description ?? "",
  });
}
