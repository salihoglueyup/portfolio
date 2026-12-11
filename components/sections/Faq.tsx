import { Plus } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faq } from "@/lib/data/faq";
import { faqGraph } from "@/lib/jsonld";

export function Faq() {
  return (
    <section id="sorular" className="section-glow mx-auto max-w-3xl px-5 py-24">
      <JsonLd data={faqGraph(faq)} />
      <SectionHeading label="Sorular" title="Sık sorulanlar." />
      <div className="divide-y divide-line border-y border-line">
        {faq.map((item) => (
          <details key={item.question} className="group">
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
