import type { MDXComponents } from "mdx/types";
import { BellekHesap } from "@/components/lab/BellekHesap";
import { LeakDemo } from "@/components/lab/LeakDemo";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";

const components: MDXComponents = {
  // Yazılara gömülebilen etkileşimli demolar
  LeakDemo,
  BellekHesap,
  OtomasyonHesap,
  h2: (props) => <h2 className="mt-12 text-xl font-medium tracking-tight" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-muted" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted" {...props} />,
  // Kod blokları kendi içinde yana kayar; sayfayı genişletmez.
  pre: (props) => (
    <pre
      tabIndex={0}
      className="mt-4 overflow-x-auto rounded-xl border border-line bg-surface p-4 font-mono text-[13px] leading-relaxed text-fg [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-fg" {...props} />,
  // Tablolar dar ekranda kendi içinde kayar.
  table: (props) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line" tabIndex={0}>
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-line bg-surface px-3 py-2 font-medium text-fg" {...props} />,
  td: (props) => <td className="border-b border-line/60 px-3 py-2 text-muted" {...props} />,
  blockquote: (props) => <blockquote className="mt-4 border-l-2 border-accent pl-4 text-fg" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted" {...props} />,
  strong: (props) => <strong className="font-medium text-fg" {...props} />,
  a: (props) => <a className="text-accent underline underline-offset-4" {...props} />,
  // <p> içinde kalabildiği için çerçeve span ile kuruluyor.
  // <p> içinde kalabildiği için çerçeve span ile kuruluyor.
  // Proje şemalarının açık tema sürümü varsa (akis.acik.svg) temaya göre o gösterilir.
  img: ({ alt, src, ...props }) => {
    const sema = typeof src === "string" && /^\/projeler\/[^/]+\/akis(\.en)?\.svg$/.test(src);
    return (
      <span className="block overflow-hidden rounded-xl border border-line">
        <span aria-hidden="true" className="flex gap-1.5 border-b border-line bg-surface px-3 py-2">
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
          <span className="size-2 rounded-full bg-line" />
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element -- MDX görsellerinin boyutu önceden bilinmiyor */}
        <img alt={alt ?? ""} src={src} loading="lazy" className={sema ? "w-full light:hidden" : "w-full"} {...props} />
        {sema && (
          // eslint-disable-next-line @next/next/no-img-element -- aynı şemanın açık sürümü
          <img alt={alt ?? ""} src={(src as string).replace(/\.svg$/, ".acik.svg")} loading="lazy" className="hidden w-full light:block" {...props} />
        )}
      </span>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
