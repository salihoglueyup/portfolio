import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { PALET, shareSvg } from "@/components/ui/drawings/shareSvg";
import { postDate } from "@/components/views/postDate";
import { profile, profiles } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

export const size = { width: 1200, height: 630 };

/** Bağlantı paylaşılınca görünen görselin ortak düzeni: sitedeki çerçeve; imza, üst bilgi, başlık, alt metin, adres. */
export function shareImage({ eyebrow, title, subtitle, drawing }: { eyebrow: string; title: string; subtitle: string; drawing?: string }) {
  const line = `1px solid ${PALET.edge}`;
  const row = { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px" } as const;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: "0 56px", color: PALET.fg, backgroundColor: PALET.bg }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, borderLeft: line, borderRight: line }}>
          <div style={{ ...row, height: 104, borderBottom: line }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>EZS</div>
              <div style={{ fontSize: 26, color: PALET.muted }}>{profile.name}</div>
            </div>
            <div style={{ fontSize: 24, color: PALET.accent }}>{eyebrow}</div>
          </div>
          <div style={{ ...row, flex: 1, gap: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <div style={{ fontSize: drawing ? 60 : title.length > 40 ? 58 : 72, lineHeight: 1.12, letterSpacing: -1.5 }}>{title}</div>
              <div style={{ fontSize: drawing ? 26 : 28, marginTop: 24, color: PALET.muted, lineHeight: 1.4 }}>{subtitle}</div>
            </div>
            {drawing && (
              <div style={{ display: "flex", border: line, backgroundColor: PALET.surface }}>
                {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- paylaşım görselinin içi */}
                <img src={drawing} width={480} height={270} />
              </div>
            )}
          </div>
          <div style={{ ...row, height: 84, borderTop: line, fontSize: 22, color: PALET.accent }}>{profile.siteUrl.replace("https://", "")}</div>
        </div>
      </div>
    ),
    size,
  );
}

export async function projectImage(locale: Locale, slug: string) {
  const svg = await shareSvg(slug);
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
