import { ClipboardList, Code2, MessagesSquare, Rocket } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processByLocale } from "@/lib/data/process";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const icons = [MessagesSquare, ClipboardList, Code2, Rocket];

/** Dört adım tek bir ray üzerinde; ray, bölüm ekrana girdikçe dolar (globals.css: .rail-fill). */
export function Process({ locale }: { locale: Locale }) {
  const t = ui[locale].process;
  const steps = processByLocale[locale];
  return (
    <section id="surec" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label={t.label} title={t.title} />
      <ol className="rail relative grid gap-10 lg:grid-cols-4 lg:gap-6">
        {/* Geniş ekranda simgelerin ortasından geçen yatay ray */}
        <span
          aria-hidden="true"
          className="absolute inset-x-[12.5%] top-6 hidden h-px bg-line lg:block"
        >
          <span className="rail-fill absolute inset-0 bg-accent" />
        </span>
        {steps.map((step, i) => {
          const Icon = icons[i];
          return (
            <li key={step.title} className="relative flex flex-col pl-20 lg:items-center lg:pl-0 lg:text-center">
              {/* Dar ekranda adımları birbirine bağlayan dikey parça */}
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute -bottom-10 left-6 top-12 w-px bg-line lg:hidden">
                  <span className="segment-fill absolute inset-0 bg-accent" />
                </span>
              )}
              <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent shadow-[0_0_30px_-6px_rgb(90_169_230/0.7)] lg:static">
                <Icon className="size-5" />
              </span>
              <span className="font-mono text-xs text-accent lg:mt-4">
                {i + 1}/{steps.length}
              </span>
              <h3 className="mt-1.5 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
              <div className="mt-auto w-full pt-5">
                <p className="rounded-xl border border-line bg-surface/60 px-4 py-3 text-left text-sm">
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
