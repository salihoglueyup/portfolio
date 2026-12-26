import { Bolum } from "@/components/ui/Bolum";
import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** İşin dört adımı, sırayla */
export function Process({ locale, title }: { locale: Locale; title?: string }) {
  const t = ui[locale].process;
  return (
    <Bolum id="surec" title={title ?? t.label}>
      <div className="satir">
        <ol className="grid gap-px bg-line md:grid-cols-2">
          {processByLocale[locale].map((step, i) => (
            <li key={step.title} className="ic bg-bg py-4">
              <h3 className="text-[1.0625rem] font-semibold">
                <span aria-hidden="true" className="mr-2.5 font-mono text-[0.8125rem] font-normal text-accent">
                  {i + 1}
                </span>
                {step.title}
              </h3>
              <p className="mt-1">{step.description}</p>
              <p className="mt-1 text-[0.9375rem] text-muted">
                {t.output}: {step.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Bolum>
  );
}
