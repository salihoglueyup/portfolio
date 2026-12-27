import { ChevronDown } from "lucide-react";
import { Toc } from "@/components/ui/Toc";
import type { Heading } from "@/lib/headings";

/** Proje ve yazı metninin satırı. İçindekiler, yanda yer varsa sütunun dışında; yoksa uzun metinlerde yazının başında, kapalı durur. */
export function Metin({ tocTitle, contentsTitle, toc, before, after, children }: { tocTitle: string; contentsTitle: string; toc: Heading[]; before?: React.ReactNode; after?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="bant" />
      <div className="satir relative">
        <aside className="absolute inset-y-0 left-[calc(50%+25.25rem)] hidden w-52 xl:block">
          <Toc title={tocTitle} items={toc} />
        </aside>
        <div className="ic py-7">
          {toc.length >= 4 && (
            <details className="acilir no-print group/toc mb-7 border border-line xl:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-3.5 font-[550] hover:bg-surface [&::-webkit-details-marker]:hidden">
                {contentsTitle}
                <ChevronDown aria-hidden="true" className="size-4 text-muted transition-transform group-open/toc:rotate-180" />
              </summary>
              <nav aria-label={contentsTitle}>
                <ol>
                  {toc.map((item) => (
                    <li key={item.id} className="border-t border-line">
                      <a href={`#${item.id}`} className="flex min-h-10 items-center px-3.5 py-1.5 text-[0.9375rem] hover:bg-surface">
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          )}
          {before}
          <article className="yazi">{children}</article>
          {after}
        </div>
      </div>
    </>
  );
}
