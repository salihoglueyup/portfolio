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
    <section id="sorular" className="sayfa py-14 md:py-16">
      <JsonLd data={faqGraph(faq)} />
      <SectionHeading title={ui[locale].faq.title} />
      <div className="max-w-4xl divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.question} className="acilir group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold hover:text-accent [&::-webkit-details-marker]:hidden">
              <h3>{item.question}</h3>
              <Plus className="size-4 shrink-0 text-accent transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-[44em] pb-5 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
