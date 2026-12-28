import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GERI, ILERI } from "@/lib/gecis";

type Target = { href: string; title: string; label: string };

/** Önceki ve sonraki sayfa; biri yoksa öbürü kendi tarafında kalır. */
export function PrevNext({ label, bant = true, prev, next }: { label: string; bant?: boolean; prev?: Target; next?: Target }) {
  if (!prev && !next) return null;
  return (
    <>
      {bant && <div aria-hidden="true" className="bant" />}
      <nav aria-label={label} className="satir no-print">
        <div className="izgara sm:grid-cols-2">
          <div className="grid bg-bg max-sm:empty:hidden">
            {prev && (
              <Link href={prev.href} rel="prev" transitionTypes={GERI} className="ic py-3.5 hover:bg-surface">
                <span className="bilgi flex items-center gap-2">
                  <ArrowLeft className="size-3.5" /> {prev.label}
                </span>
                <span className="mt-1 block font-semibold leading-snug">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="grid bg-bg max-sm:empty:hidden">
            {next && (
              <Link href={next.href} rel="next" transitionTypes={ILERI} className="ic py-3.5 hover:bg-surface sm:text-right">
                <span className="bilgi flex items-center gap-2 sm:justify-end">
                  {next.label} <ArrowRight className="size-3.5" />
                </span>
                <span className="mt-1 block font-semibold leading-snug">{next.title}</span>
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
