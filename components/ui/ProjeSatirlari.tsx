import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CanliCizim } from "@/components/ui/CanliCizim";
import { Etiketler } from "@/components/ui/Etiketler";
import { projectIcon, Simge } from "@/components/ui/Simge";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";

/** Projenin satırda gösterilen kısmı; `note` lib/projects.ts'teki projectNote'tan gelir (dosya okuyan kod tarayıcıya girmesin) */
export type ProjectLine = Pick<Project, "slug" | "title" | "summary" | "tags" | "stack"> & { note: string };

/** Proje adı → hazır çizim (sunucuda üretilir) */
export type Figures = Record<string, React.ReactNode>;

type Props = { locale: Locale; projects: ProjectLine[]; stack?: boolean; figures?: Figures; heading?: "h2" | "h3"; liste?: React.Ref<HTMLUListElement> };

/** Projeler, her satır kendi sayfasına götürür. `stack` kullanılan araçları ekler; `figures` geniş ekranda okun yerine projenin çizimini koyar. */
export function ProjeSatirlari({ locale, projects, stack, figures, heading: Heading = "h3", liste }: Props) {
  return (
    <ul ref={liste}>
      {projects.map((project) => {
        const figure = figures?.[project.slug];
        return (
          <li key={project.slug} className="satir">
            <Link href={paths[locale].project(project.slug)} transitionTypes={ILERI} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] hover:bg-surface">
              <Simge icon={projectIcon(project.slug)} className="mx-[min(1rem,4vw)] mt-4" gecis={`proje-${project.slug}`} />
              <span className="block border-l border-dashed border-line py-3.5 pl-[min(1rem,4vw)]">
                <Heading className="text-[1.0625rem] font-semibold leading-snug group-hover:text-accent">{project.title}</Heading>
                <span className="bilgi block">{project.note}</span>
                <span className="mt-1 block text-[0.9375rem] text-muted">{project.summary}</span>
                {stack && <Etiketler items={project.stack} className="mt-3" />}
              </span>
              {figure && (
                <CanliCizim className="m-4 hidden w-48 self-center md:block">
                  <ViewTransition name={`cizim-${project.slug}`} share="cizim" default="none">
                    <span aria-hidden="true" className="pafta grafik block transition-colors group-hover:border-accent">
                      {figure}
                    </span>
                  </ViewTransition>
                </CanliCizim>
              )}
              <ArrowRight
                className={`mx-[min(1rem,4vw)] mt-5 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent ${figure ? "md:hidden" : ""}`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
