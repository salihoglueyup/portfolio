import Image from "next/image";
import { drawings } from "@/components/ui/drawings";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ui } from "@/lib/ui";

/** Akışı bilinmeyen projeler için temsili çizim: gerçek ekran ya da veri göstermez, etiketi de bunu söyler. */
const sketch = (
  <div className="grid h-full grid-cols-[22%_1fr] gap-3">
    <div className="space-y-2 rounded-lg border border-field/60 p-2">
      {[80, 60, 70, 50, 65].map((w) => (
        <div key={w} className="h-2 rounded-full bg-field/50" style={{ width: `${w}%` }} />
      ))}
    </div>
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-10 rounded-lg border border-field/60" />
        ))}
      </div>
      <div className="flex flex-1 items-end gap-2 rounded-lg border border-field/60 p-3">
        {[35, 55, 45, 70, 60, 85, 75, 95].map((h) => (
          <div key={h} className="flex-1 rounded-sm border border-accent bg-accent/10 last:bg-accent/35" style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  </div>
);

/** `tell`: çizim açılışta parçalarını akıştaki sırayla bir kez kurar (yalnızca proje sayfasında). */
export function ProjectVisual({ locale, project, priority, tell }: { locale: Locale; project: Project; priority?: boolean; tell?: boolean }) {
  const t = ui[locale].projects;
  const Drawing = drawings[project.slug];
  return (
    <div className="@container overflow-hidden rounded-xl border border-line bg-bg">
      {/* Yelpazede kartın bir yanı örtülür; ad solda, etiket sağda olunca biri hep görünür. */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-3 py-2 text-[10px] leading-[15px] text-muted">
        <span aria-hidden="true" className="truncate font-mono">
          {project.slug}
        </span>
        {!project.cover && <span className="shrink-0">{Drawing ? t.drawing : t.sketch}</span>}
      </div>
      <div className="relative aspect-video">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            preload={priority}
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className={`paper absolute inset-0 overflow-hidden ${Drawing ? "" : "p-4"} ${tell ? "anlat" : ""}`} aria-hidden="true">
            {Drawing ? <Drawing locale={locale} /> : sketch}
          </div>
        )}
      </div>
    </div>
  );
}
