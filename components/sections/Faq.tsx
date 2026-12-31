import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Bolum } from "@/components/ui/Bolum";
import { JsonLd } from "@/components/ui/JsonLd";
import { getDonem } from "@/lib/bugun";
import { homeFaq, servicesFaq } from "@/lib/data/faq";
import { ILERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { faqGraph } from "@/lib/jsonld";
import { ui } from "@/lib/ui";

/** Sorular iki sayfaya bölünür, hiçbiri iki yerde durmaz: `kisa` (ana sayfa) faq.ts'teki HOME listesi ve kalanların bağlantısı, yoksa (Hizmetler) kalanlar. */
export async function Faq({ locale, kisa }: { locale: Locale; kisa?: boolean }) {
  const t = ui[locale].faq;
  const faq = (kisa ? homeFaq : servicesFaq)(locale, await getDonem());
  return (
    <Bolum id="sorular" title={t.title}>
      <JsonLd data={faqGraph(faq)} />
      {faq.map((item) => (
        <AcilirSatir key={item.question} title={item.question}>
          <p>{item.answer}</p>
        </AcilirSatir>
      ))}
      {kisa && (
        <div className="satir">
          <Link href={`${paths[locale].services}#sorular`} transitionTypes={ILERI} className="ic flex items-center gap-1.5 py-3.5 font-[550] text-accent hover:bg-surface">
            {t.more} <ArrowRight className="size-4 shrink-0" />
          </Link>
        </div>
      )}
    </Bolum>
  );
}
