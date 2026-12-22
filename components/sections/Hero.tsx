import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { getProjects } from "@/lib/projects";

// Ortadaki kart öne, yandakiler eğik. Telefonda yalnızca ortadaki görünür.
const slots = [
  "order-2 z-10 w-full max-w-xl sm:w-[46%]",
  "order-1 hidden sm:block sm:w-[34%] sm:translate-y-8 sm:-rotate-6 sm:-mr-10",
  "order-3 hidden sm:block sm:w-[34%] sm:translate-y-8 sm:rotate-6 sm:-ml-10",
];

// Açılış sırası (globals.css, ".enter")
const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Giriş: ışıktan yükselen, öne çıkan üç proje */
export function Hero({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];
  const featured = getProjects(locale).filter((project) => project.featured);

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-12 text-center sm:pt-16">
      <div className="grid-bg grid-hero" aria-hidden="true" />
      <div className="light-arc" aria-hidden="true">
        <span />
      </div>
      <div className="relative">
        <p style={order(0)} className="enter inline-block rounded-full border border-accent/30 bg-surface px-4 py-1.5 text-xs text-fg/90">
          {profile.title}
        </p>
        <h1 style={order(1)} className="enter mx-auto mt-6 max-w-4xl text-balance text-4xl font-medium tracking-tight sm:text-6xl">
          {profile.headline}
        </h1>
        <p style={order(2)} className="enter mx-auto mt-4 max-w-3xl text-balance text-muted sm:text-lg">
          {profile.tagline}
        </p>
        <div style={order(3)} className="enter mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href={paths[locale].section("projeler")}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
          >
            {t.hero.projects} <ArrowDown className="size-4" />
          </Link>
          <Link href={paths[locale].section("iletisim")} className="rounded-full border border-line bg-bg/60 px-6 py-3 text-sm hover:border-accent">
            {t.hero.contact}
          </Link>
        </div>
        {/* İşe alımcıya kısa yol: özgeçmiş ve kod */}
        <p style={order(3)} className="enter mt-4 text-sm text-muted">
          {t.hero.hiring}{" "}
          <Link href={paths[locale].resume} className="text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
            {t.resume.title}
          </Link>
          {" · "}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
            GitHub
          </a>
        </p>

        <ul className="mx-auto mt-10 flex max-w-5xl items-start justify-center">
          {featured.map((project, i) => (
            <li key={project.slug} style={order(4 + i)} className={`enter ${slots[i]}`}>
              <Link
                href={paths[locale].project(project.slug)}
                className="block rounded-2xl border border-accent/25 bg-bg p-2 text-left shadow-[0_30px_70px_-20px_rgb(90_169_230/0.6)] light:border-line light:bg-surface light:shadow-[0_18px_36px_-20px_rgb(11_18_32/0.4),0_1px_2px_rgb(11_18_32/0.06)] transition-[translate] duration-(--sure-orta) hover:-translate-y-3"
              >
                <ProjectVisual locale={locale} project={project} priority />
                <span className={`block px-2 py-2 text-sm font-medium text-fg ${i === 2 ? "sm:text-right" : ""}`}>{project.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
