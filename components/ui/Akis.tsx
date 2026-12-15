import { ArrowDown } from "lucide-react";
import { getFlow } from "@/lib/data/flows";
import type { Locale } from "@/lib/i18n";

/**
 * Proje akışı. Gerçek yazıdır: büyütülebilir, seçilebilir, ekran okuyucu sırayla okur.
 * Geniş alanda adımlar soldan sağa, dar alanda yukarıdan aşağı dizilir.
 */
export function Akis({ proje, locale }: { proje: string; locale: Locale }) {
  const { label, lanes, continues } = getFlow(proje, locale);
  return (
    <figure aria-label={label} className="@container mb-8 mt-6">
      <div className="space-y-7 rounded-2xl border border-line bg-surface/50 p-5 sm:p-6">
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
                className={`flex flex-col @2xl:flex-row ${lane.unordered ? "gap-3" : "gap-7"}`}
              >
                {lane.steps.map((step, i) => (
                  <li
                    key={step.name}
                    className={`relative flex flex-1 gap-3 @2xl:flex-col @2xl:gap-1 rounded-xl border px-4 py-3 ${step.key ? "border-accent/60 bg-accent/10" : "border-line bg-bg"}`}
                  >
                    {!lane.unordered && (i > 0 || (before > 0 && !lane.title)) && (
                      <ArrowDown
                        aria-hidden="true"
                        className={`absolute -top-[22px] left-4 size-4 text-accent @2xl:-left-[22px] @2xl:top-1/2 @2xl:-translate-y-1/2 @2xl:-rotate-90 ${i === 0 ? "@2xl:hidden" : ""}`}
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
