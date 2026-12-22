import type { MDXComponents } from "mdx/types";
import { BellekHesap } from "@/components/lab/BellekHesap";
import { LeakDemo } from "@/components/lab/LeakDemo";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { Akis } from "@/components/ui/Akis";
import { CodeBlock } from "@/components/ui/CodeBlock";

const components: MDXComponents = {
  // Yazılara gömülebilen etkileşimli demolar
  LeakDemo,
  BellekHesap,
  OtomasyonHesap,
  // Proje akışı (lib/data/flows.ts)
  Akis,
  h2: (props) => <h2 className="mt-12 text-xl font-medium tracking-tight" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-muted" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted" {...props} />,
  // Kod blokları kendi içinde yana kayar, sayfayı genişletmez; kopyala düğmesi vardır.
  pre: (props) => <CodeBlock {...props} />,
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-fg" {...props} />,
  // Tablolar dar ekranda kendi içinde kayar.
  table: (props) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line" tabIndex={0}>
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-line bg-surface px-2 py-2 font-medium text-fg sm:px-3" {...props} />,
  td: (props) => <td className="border-b border-line/60 px-2 py-2 text-muted sm:px-3 [&_code]:px-1" {...props} />,
  blockquote: (props) => <blockquote className="mt-4 border-l-2 border-accent pl-4 text-fg" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted" {...props} />,
  strong: (props) => <strong className="font-medium text-fg" {...props} />,
  a: (props) => <a className="text-accent underline underline-offset-4" {...props} />,
  // <p> içinde kalabildiği için çerçeve span ile kuruluyor.
  img: ({ alt, ...props }) => (
    <span className="block overflow-hidden rounded-xl border border-line">
      {/* eslint-disable-next-line @next/next/no-img-element -- MDX görsellerinin boyutu önceden bilinmiyor */}
      <img alt={alt ?? ""} loading="lazy" className="w-full" {...props} />
    </span>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
