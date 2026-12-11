import { ClipboardList, Code2, MessagesSquare, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const icons = [MessagesSquare, ClipboardList, Code2, Rocket];

export function Process({ locale }: { locale: Locale }) {
  const t = ui[locale].process;
  return (
    <section id="surec" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.label} title={t.title} />
      <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {processByLocale[locale].map((step, i) => {
          const Icon = icons[i];
          return (
            <li key={step.title} className="reveal flex flex-col">
              <div className="flex items-center gap-3">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent shadow-[0_0_30px_-6px_rgb(90_169_230/0.7)]">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-accent/50 to-transparent" />
              </div>
              <h3 className="mt-5 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              <div className="mt-auto pt-5">
                <p className="rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm">
                  <span className="block font-mono text-[11px] text-muted">{t.output}</span>
                  {step.output}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
