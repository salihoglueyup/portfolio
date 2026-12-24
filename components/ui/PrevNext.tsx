import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Target = { href: string; title: string; label: string };

/** Önceki ve sonraki sayfa; biri yoksa öbürü kendi tarafında kalır. */
export function PrevNext({ label, prev, next }: { label: string; prev?: Target; next?: Target }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label={label} className="mt-14 grid gap-x-16 border-t border-line sm:grid-cols-2">
      {prev && (
        <Link href={prev.href} rel="prev" className="group py-6">
          <span className="flex items-center gap-2 text-sm text-muted">
            <ArrowLeft className="size-4" /> {prev.label}
          </span>
          <span className="mt-2 block font-baslik text-xl leading-snug group-hover:text-accent sm:text-2xl">{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link href={next.href} rel="next" className={`group py-6 sm:col-start-2 sm:border-t-0 sm:text-right ${prev ? "border-t border-line" : ""}`}>
          <span className="flex items-center gap-2 text-sm text-muted sm:justify-end">
            {next.label} <ArrowRight className="size-4" />
          </span>
          <span className="mt-2 block font-baslik text-xl leading-snug group-hover:text-accent sm:text-2xl">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
