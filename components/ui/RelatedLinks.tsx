import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bolum } from "@/components/ui/Bolum";
import { ILERI } from "@/lib/gecis";

/** Başlıklı bağlantı satırları (ilgili yazılar, ilgili hizmetler). Liste boşsa hiç görünmez. */
export function RelatedLinks({ id, title, bant, links }: { id: string; title: string; bant?: boolean; links: { href: string; text: string }[] }) {
  if (!links.length) return null;
  return (
    <Bolum id={id} title={title} bant={bant} kucuk>
      <ul>
        {links.map((link) => (
          <li key={link.href} className="satir">
            <Link href={link.href} transitionTypes={ILERI} className="ic flex items-center justify-between gap-5 py-3 wrap-anywhere hover:bg-surface">
              {link.text} <ArrowRight className="size-4 shrink-0 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </Bolum>
  );
}
