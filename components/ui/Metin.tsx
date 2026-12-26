import { Toc } from "@/components/ui/Toc";
import type { Heading } from "@/lib/headings";

/** Proje ve yazı metninin satırı. İçindekiler, yanda yer varsa sütunun dışında durur. */
export function Metin({ tocTitle, toc, before, after, children }: { tocTitle: string; toc: Heading[]; before?: React.ReactNode; after?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <div aria-hidden="true" className="bant" />
      <div className="satir relative">
        <aside className="absolute inset-y-0 left-[calc(50%+25.25rem)] hidden w-52 xl:block">
          <Toc title={tocTitle} items={toc} />
        </aside>
        <div className="ic py-7">
          {before}
          <article className="yazi">{children}</article>
          {after}
        </div>
      </div>
    </>
  );
}
