import { ClipboardList, Code2, MessagesSquare, Rocket } from "lucide-react";
import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const icons = [MessagesSquare, ClipboardList, Code2, Rocket];

/** Dört adım dikey bir çizgi üzerinde; çizgi kaydırdıkça dolar (globals.css: .segment-fill). "Hakkımda" bölümünün içinde durur. */
export function Process({ locale }: { locale: Locale }) {
  const t = ui[locale].process;
  const steps = processByLocale[locale];
  return (
    <section id="surec">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{t.label}</p>
      <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">{t.title}</h2>
      <ol className="mt-8">
        {steps.map((step, i) => {
          const Icon = icons[i];
          return (
            <li key={step.title} className="relative pb-9 pl-16 last:pb-0">
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-0 left-[22px] top-11 w-px bg-line">
                  <span className="segment-fill absolute inset-0 bg-accent" />
                </span>
              )}
              <span className="absolute left-0 top-0 flex size-11 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="pt-2 text-lg font-medium">{step.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{step.description}</p>
              <p className="mt-2 text-sm">
                <span className="text-muted">{t.output}:</span> {step.output}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
