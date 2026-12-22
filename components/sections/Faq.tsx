import { Plus } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqByLocale } from "@/lib/data/faq";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { faqGraph } from "@/lib/jsonld";

export function Faq({ locale }: { locale: Locale }) {
  const faq = faqByLocale[locale];
  return (
    <section id="sorular" className="section-glow mx-auto max-w-3xl px-5 py-24">
      <JsonLd data={faqGraph(faq)} />
      <SectionHeading label={ui[locale].faq.label} title={ui[locale].faq.title} />
      <div className="divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.question} className="acilir group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium hover:text-accent [&::-webkit-details-marker]:hidden">
              <h3>{item.question}</h3>
              <Plus className="size-4 shrink-0 text-accent transition-transform group-open:rotate-45" />
            </summary>
            <p className="pb-5 leading-relaxed text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
