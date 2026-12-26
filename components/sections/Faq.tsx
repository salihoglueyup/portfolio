import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Bolum } from "@/components/ui/Bolum";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqByLocale } from "@/lib/data/faq";
import type { Locale } from "@/lib/i18n";
import { faqGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

export function Faq({ locale }: { locale: Locale }) {
  const faq = faqByLocale[locale];
  return (
    <Bolum id="sorular" title={ui[locale].faq.title}>
      <JsonLd data={faqGraph(faq)} />
      {faq.map((item) => (
        <AcilirSatir key={item.question} title={item.question}>
          <p>{item.answer}</p>
        </AcilirSatir>
      ))}
    </Bolum>
  );
}
