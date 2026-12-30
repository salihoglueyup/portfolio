import { getFlow } from "@/lib/data/flows";
import { SekilAlti } from "@/components/ui/SekilAlti";
import type { Locale } from "@/lib/i18n";

/**
 * Proje akışı. Gerçek yazıdır: büyütülebilir, seçilebilir, ekran okuyucu sırayla okur.
 * Şeritler yan yana durur; tek şerit geniş alanda soldan sağa akar (globals.css: .akis). Çizgisi ekrana gelince durak durak ilerler.
 */
export function Akis({ proje, locale }: { proje: string; locale: Locale }) {
  const { label, lanes, continues } = getFlow(proje, locale);
  return (
    <figure className="@container my-7 first:mt-0 last:mb-0">
      <div className={`grid gap-x-8 gap-y-7 ${lanes.length > 1 ? "@min-[28rem]:grid-cols-2" : ""}`}>
        {lanes.map((lane, i) => {
          const List = lane.unordered ? "ul" : "ol";
          const before = continues ? lanes.slice(0, i).flatMap((l) => l.steps).length : 0;
          return (
            <div key={lane.title ?? i}>
              {lane.title && <p className="mb-3 text-[0.9375rem] font-semibold">{lane.title}</p>}
              {/* Madde işareti kapalı olduğu için liste rolü açıkça yazılır */}
              <List role="list" {...(before > 0 && { start: before + 1 })} className={`akis ${lanes.length === 1 ? "akis-yatay" : ""}`} style={{ "--adet": lane.steps.length } as React.CSSProperties}>
                {lane.steps.map((step, sira) => (
                  <li key={step.name} className={step.key ? "ana" : undefined} style={{ "--sira": sira } as React.CSSProperties}>
                    <span className="block">{step.name}</span>
                    <span className="block text-sm font-normal text-muted">{step.detail}</span>
                  </li>
                ))}
              </List>
            </div>
          );
        })}
      </div>
      <SekilAlti>{label}</SekilAlti>
    </figure>
  );
}
