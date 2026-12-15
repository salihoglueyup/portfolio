import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import { ui } from "@/lib/ui";

const bar = "rounded-full bg-line";

/** Ekran görüntüsü olmayan projeler için temsili çizimler. Gerçek veri içermez; renkler yalnızca temadan gelir. */
const sketches = (source: string): Record<Project["visual"], React.ReactNode> => ({
  dashboard: (
    <div className="grid h-full grid-cols-[22%_1fr] gap-3">
      <div className="space-y-2 rounded-lg bg-surface p-2">
        {[80, 60, 70, 50, 65].map((w) => (
          <div key={w} className={`h-2 ${bar}`} style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-10 rounded-lg border border-line bg-surface" />
          ))}
        </div>
        <div className="flex flex-1 items-end gap-2 rounded-lg border border-line bg-surface p-3">
          {[35, 55, 45, 70, 60, 85, 75, 95].map((h) => (
            <div key={h} className="flex-1 rounded-sm bg-accent/60" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  ),
  chat: (
    <div className="flex h-full flex-col justify-center gap-2 lg:gap-3">
      <div className="ml-auto w-3/5 space-y-1.5 rounded-2xl rounded-br-sm bg-accent/25 p-2 lg:space-y-2 lg:p-3">
        <div className="h-2 w-full rounded-full bg-accent/70" />
        <div className="h-2 w-2/3 rounded-full bg-accent/70" />
      </div>
      <div className="w-4/5 space-y-1.5 rounded-2xl rounded-bl-sm border border-line bg-surface p-2 lg:space-y-2 lg:p-3">
        <div className={`h-2 w-full ${bar}`} />
        <div className={`h-2 w-5/6 ${bar}`} />
        <div className={`h-2 w-3/5 ${bar}`} />
        <div className="flex gap-2 pt-1">
          <span className="whitespace-nowrap rounded border border-accent/40 px-2 py-0.5 font-mono text-[10px] text-accent">{source} 1</span>
          <span className="whitespace-nowrap rounded border border-accent/40 px-2 py-0.5 font-mono text-[10px] text-accent">{source} 2</span>
        </div>
      </div>
    </div>
  ),
  security: (
    <svg viewBox="0 0 320 160" className="h-full w-full text-accent" fill="none" stroke="currentColor">
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="0" x2="320" y1={25 + i * 36} y2={25 + i * 36} strokeOpacity="0.12" />
      ))}
      <path d="M0 110 L35 104 L60 114 L95 100 L120 108 L150 102" strokeOpacity="0.6" strokeWidth="2" />
      <path d="M150 102 L168 34 L186 128 L204 52 L222 100" strokeWidth="2.5" stroke="var(--color-fg)" />
      <path d="M222 100 L255 108 L285 98 L320 106" strokeOpacity="0.6" strokeWidth="2" />
      <rect x="146" y="20" width="80" height="120" rx="8" strokeDasharray="4 4" strokeOpacity="0.7" />
    </svg>
  ),
  report: (
    <div className="flex h-full items-center justify-center gap-5">
      <div
        className="aspect-square h-4/5 rounded-full"
        style={{
          background: "conic-gradient(var(--color-accent) 0 45%, color-mix(in srgb, var(--color-accent) 55%, var(--color-line)) 45% 72%, var(--color-line) 72%)",
          mask: "radial-gradient(closest-side, transparent 58%, #000 60%)",
        }}
      />
      <div className="h-4/5 w-2/5 space-y-2 rounded-lg border border-line bg-surface p-3">
        <div className="h-3 w-1/2 rounded-full bg-accent/70" />
        {[100, 90, 95, 70, 85].map((w) => (
          <div key={w} className={`h-2 ${bar}`} style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  ),
  campus: (
    <div className="grid h-full grid-cols-5 grid-rows-4 gap-2">
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={i}
          className={`rounded-md border ${[1, 7, 8, 13, 15].includes(i) ? "border-accent/50 bg-accent/25" : "border-line bg-surface"}`}
        />
      ))}
    </div>
  ),
});

export function ProjectVisual({ locale, project, priority }: { locale: Locale; project: Project; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-bg">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-line" />
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-line" />
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-line" />
        <span aria-hidden="true" className="ml-2 truncate font-mono text-[10px] text-muted">
          {project.slug}
        </span>
        {/* Girişteki yelpazede sol kartın sağı örtüldüğü için etiket addan hemen sonra durur. */}
        {!project.cover && (
          <span className="shrink-0 text-[10px] text-muted">· {ui[locale].projects.sketch}</span>
        )}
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
          <div className="absolute inset-0 overflow-hidden p-4" aria-hidden="true">
            {sketches(ui[locale].projects.source)[project.visual]}
          </div>
        )}
      </div>
    </div>
  );
}
