import { Bolum } from "@/components/ui/Bolum";
import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** İşin dört adımı, tek çizgide sırayla. Geniş ekranda iki sütun, ikisi de yukarıdan aşağı okunur. */
export function Process({ locale, title }: { locale: Locale; title?: string }) {
  const t = ui[locale].process;
  return (
    <Bolum id="surec" title={title ?? t.label}>
      <div className="satir">
        <ol className="adimlar grid md:grid-flow-col md:grid-cols-2 md:grid-rows-2">
          {processByLocale[locale].map((step, i) => (
            <li key={step.title} className="ic relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 py-4">
              <span aria-hidden="true" className="relative grid size-7 place-items-center border border-field bg-bg font-mono text-[0.8125rem] text-accent">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[1.0625rem] font-semibold">{step.title}</h3>
                <p className="mt-1">{step.description}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">
                  {t.output}: {step.output}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Bolum>
  );
}
