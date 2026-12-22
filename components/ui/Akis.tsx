import type { CSSProperties } from "react";
import { getFlow } from "@/lib/data/flows";
import type { Locale } from "@/lib/i18n";

const arrow = "M1 8H23M17 2l6 6-6 6";

/** İki adım arasındaki ok: silik zemin, üstünde kaydırdıkça dolan kopyası (globals.css: .akis-ok) */
function Connector({ className }: { className: string }) {
  const svg = { viewBox: "0 0 24 16", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <span aria-hidden="true" className={`absolute h-4 w-6 ${className}`}>
      <svg {...svg} className="absolute inset-0 text-field/60">
        <path d={arrow} />
      </svg>
      <svg {...svg} className="akis-ok absolute inset-0 text-accent">
        <path d={arrow} />
      </svg>
    </span>
  );
}

/**
 * Proje akışı. Gerçek yazıdır: büyütülebilir, seçilebilir, ekran okuyucu sırayla okur.
 * Oklar kaydırdıkça sırayla dolar; hareket yalnızca sırayı gösterir, bilgi yazıdadır.
 * Geniş alanda adımlar soldan sağa, dar alanda yukarıdan aşağı dizilir.
 */
export function Akis({ proje, locale }: { proje: string; locale: Locale }) {
  const { label, lanes, continues } = getFlow(proje, locale);
  return (
    <figure aria-label={label} className="@container mb-8 mt-6">
      {/* akis-serit: okların dolma sırasını belirleyen alan. Devam eden şeritler tek sıradır, bağımsız şeritler ayrı ayrı dolar. */}
      <div className={`space-y-7 rounded-2xl border border-line bg-surface/50 p-5 sm:p-6 ${continues ? "akis-serit" : ""}`}>
        {lanes.map((lane, laneIndex) => {
          const before = continues ? lanes.slice(0, laneIndex).flatMap((l) => l.steps).length : 0;
          const List = lane.unordered ? "ul" : "ol";
          return (
            <div key={lane.title ?? laneIndex}>
              {lane.title && <p className="mb-3 text-sm text-accent">{lane.title}</p>}
              {/* Madde işareti kapalı olduğu için liste rolü ve numaralar açıkça yazılır */}
              <List
                role="list"
                {...(before > 0 && { start: before + 1 })}
                className={`flex flex-col @2xl:flex-row ${lane.unordered ? "gap-3" : "gap-8"} ${continues ? "" : "akis-serit"}`}
              >
                {lane.steps.map((step, i) => (
                  <li
                    key={step.name}
                    style={{ "--i": before + i } as CSSProperties}
                    className={`relative flex flex-1 gap-3 @2xl:flex-col @2xl:gap-1 rounded-xl border px-4 py-3 ${step.key ? "border-accent/60 bg-accent/10" : "border-line bg-bg"}`}
                  >
                    {!lane.unordered && (i > 0 || (before > 0 && !lane.title)) && (
                      <Connector
                        className={`-top-6 left-3 rotate-90 @2xl:-left-7 @2xl:top-1/2 @2xl:-translate-y-1/2 @2xl:rotate-0 ${i === 0 ? "@2xl:hidden" : ""}`}
                      />
                    )}
                    {!lane.unordered && (
                      <span className="font-mono text-xs leading-6 text-accent">
                        {before + i + 1}
                      </span>
                    )}
                    <span className="min-w-0">
                      <span className="block font-medium leading-6">{step.name}</span>
                      <span className="block text-sm text-muted">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </List>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
