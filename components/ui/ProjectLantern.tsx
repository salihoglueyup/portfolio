import Image from "next/image";
import Link from "next/link";
import { GithubIcon } from "@/components/ui/Icons";
import { fener } from "@/lib/data/fenerler";
import { paths, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Öne çıkan proje: projeyi anlatan kâğıt fener, adı ve özeti. Kartın tamamı projeye götürür. */
export function ProjectLantern({ locale, project }: { locale: Locale; project: Project }) {
  return (
    <article className="group relative">
      {/* Görsel süs: projenin adı ve özeti hemen altında */}
      <Image
        src={fener(project.slug)}
        alt=""
        width={900}
        height={1125}
        sizes="(min-width: 88rem) 400px, (min-width: 48rem) 30vw, 90vw"
        className="aspect-[4/3] w-full rounded-xl object-cover transition-[filter] duration-(--sure-orta) group-hover:brightness-115 md:aspect-[4/5]"
      />
      <h3 className="mt-5 font-baslik text-2xl leading-tight">
        <Link
          href={paths[locale].project(project.slug)}
          className="underline decoration-1 underline-offset-[0.2em] group-hover:text-accent after:absolute after:inset-0"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{project.summary}</p>
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-2 inline-flex items-center gap-2 py-1 text-sm text-muted hover:text-accent"
        >
          <GithubIcon className="size-4" /> {ui[locale].projects.code}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </article>
  );
}
