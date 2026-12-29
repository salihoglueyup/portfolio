import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CanliCizim } from "@/components/ui/CanliCizim";
import { Etiketler } from "@/components/ui/Etiketler";
import { PaftaCercevesi } from "@/components/ui/Pafta";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { projectKind, projectLinksNote } from "@/lib/projects";
import type { Project } from "@/lib/types";

/**
 * Ana sayfadaki çizimli proje. Bağlantı başlıktadır ama kartın tamamına yayılır; çizim karta gelince oynar, tıklanınca projenin
 * sayfasındaki çizime büyür.
 * `genis` iki sütunu da kaplar, çizimin bölüm adlarını, araçları ve geniş ekranda projedeki rolümü de yazar.
 */
export function ProjeKarti({ locale, project, genis }: { locale: Locale; project: Project; genis?: boolean }) {
  return (
    <li className={`ic group relative bg-bg py-5 hover:bg-surface ${genis ? "md:col-span-2" : ""}`}>
      <CanliCizim>
        <PaftaCercevesi proje={project.slug} locale={locale} adsiz={!genis} className="transition-colors group-hover:border-accent" />
      </CanliCizim>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4">
        <h3 className={`font-semibold leading-snug ${genis ? "text-xl tracking-tight" : "text-[1.0625rem]"}`}>
          <Link href={paths[locale].project(project.slug)} transitionTypes={ILERI} className="yayilan group-hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <span className="mt-0.5 flex items-center gap-3">
          <span className="bilgi">{projectLinksNote(locale, project)}</span>
          <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
        </span>
      </div>
      <p className="bilgi mt-0.5">{projectKind(locale, project)}</p>
      <p className={genis ? "mt-2" : "mt-1.5 text-[0.9375rem] text-muted"}>{project.summary}</p>
      {project.note && <p className="mt-2 border-l-2 border-edge pl-3 text-sm text-muted">{project.note}</p>}
      {genis && (
        <>
          {project.highlights.length > 0 && (
            <ul className="mt-3 hidden list-[square] space-y-1 pl-5 text-[0.9375rem] text-muted marker:text-field md:block">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <Etiketler items={project.stack} className="mt-4" />
        </>
      )}
    </li>
  );
}
