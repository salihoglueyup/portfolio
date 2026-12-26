import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Etiketler } from "@/components/ui/Etiketler";
import { projectIcon, Simge } from "@/components/ui/Simge";
import { paths, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";

/** Projenin satırda gösterilen kısmı; `kind` lib/projects.ts'teki projectKind'dan gelir (dosya okuyan kod tarayıcıya girmesin) */
export type ProjectLine = Pick<Project, "slug" | "title" | "summary" | "tags" | "stack"> & { kind: string };

/** Projeler, her satır kendi sayfasına götürür. `stack` kullanılan araçları ekler. */
export function ProjeSatirlari({ locale, projects, stack, heading: Heading = "h3" }: { locale: Locale; projects: ProjectLine[]; stack?: boolean; heading?: "h2" | "h3" }) {
  return (
    <ul>
      {projects.map((project) => (
        <li key={project.slug} className="satir">
          <Link href={paths[locale].project(project.slug)} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] hover:bg-surface">
            <Simge icon={projectIcon(project.slug)} className="mx-[min(1rem,4vw)] mt-4" />
            <span className="block border-l border-dashed border-line py-3.5 pl-[min(1rem,4vw)]">
              <Heading className="text-[1.0625rem] font-semibold leading-snug group-hover:text-accent">{project.title}</Heading>
              <span className="bilgi block">{project.kind}</span>
              <span className="mt-1 block text-[0.9375rem] text-muted">{project.summary}</span>
              {stack && <Etiketler items={project.stack} className="mt-3" />}
            </span>
            <ArrowRight className="mx-[min(1rem,4vw)] mt-5 size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
