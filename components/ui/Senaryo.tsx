import { ArrowRight } from "lucide-react";
import { TaslakBaglantisi } from "@/components/ui/TaslakBaglantisi";
import type { Locale } from "@/lib/i18n";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

/**
 * Örnek senaryo: bugünkü durum ve kurulunca değişen yan yana, aralarında ok. Bağlantı `formHref`teki formu konusu ve ilk cümlesiyle açar.
 * `cizilir`: ok ekrana gelince bir kez çizilir (components/ui/Sayfa.tsx). Hizmetin kendi sayfasında durağandır, hemen altındaki akış zaten çizilir.
 */
export function Senaryo({ locale, service, formHref, cizilir }: { locale: Locale; service: Service; formHref: string; cizilir?: boolean }) {
  const t = ui[locale].scenario;
  const { title, today, after, note } = service.scenario;
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-[1.0625rem] font-semibold leading-snug">{title}</h3>
        <TaslakBaglantisi
          href={formHref}
          draft={{ source: "senaryo", target: formHref.split("#")[1], service: service.title, note, prompt: t.prompt }}
          aria-label={`${t.write}: ${title}`}
          className="group inline-flex items-center gap-1.5 py-1 text-[0.9375rem] font-[550] text-accent hover:text-fg max-md:order-last"
        >
          {t.write} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </TaslakBaglantisi>
        <dl className="mt-1 grid w-full gap-x-8 gap-y-3 md:grid-cols-2">
          {[
            [t.today, today],
            [t.after, after],
          ].map(([name, text], i) => (
            <div key={name}>
              <dt className="bilgi flex items-center gap-x-3">
                {name}
                {i === 0 && <span aria-hidden="true" className={`senaryo-hat hidden md:block ${cizilir ? "cizilir" : ""}`} />}
              </dt>
              <dd className="mt-0.5">{text}</dd>
            </div>
          ))}
        </dl>
    </div>
  );
}
