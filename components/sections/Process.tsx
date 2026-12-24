import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** İşin dört adımı, sırayla. "Hakkımda" bölümünün içinde durur. */
export function Process({ locale }: { locale: Locale }) {
  const t = ui[locale].process;
  return (
    <section id="surec">
      <h2 className="text-2xl sm:text-3xl">{t.title}</h2>
      <ol className="mt-6">
        {processByLocale[locale].map((step, i) => (
          <li key={step.title} className="flex gap-5 border-t border-line py-5">
            <span aria-hidden="true" className="w-6 shrink-0 font-baslik text-2xl leading-7 text-accent">
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="font-semibold">{step.title}</h3>
              <p className="mt-1 text-muted">{step.description}</p>
              <p className="mt-1 text-sm text-muted">
                {t.output}: <span className="text-fg">{step.output}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
