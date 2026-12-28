import type { MDXComponents } from "mdx/types";
import { IlkIs } from "@/components/lab/IlkIs";
import { BellekHesap, KaynakDemo, LeakDemo } from "@/components/lab/gec";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { Akis } from "@/components/ui/Akis";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { Merkez } from "@/components/ui/Merkez";
import { Pafta } from "@/components/ui/Pafta";

const components: MDXComponents = {
  // Yazılara gömülebilen etkileşimli demolar
  LeakDemo,
  BellekHesap,
  OtomasyonHesap,
  IlkIs,
  KaynakDemo,
  // Proje akışı ve şeması (lib/data/flows.ts)
  Akis,
  Merkez,
  Pafta,
  h2: (props) => <h2 className="mt-10 text-[1.3125rem] font-semibold sm:text-2xl leading-tight tracking-tight" {...props} />,
  p: (props) => <p className="mt-4" {...props} />,
  ul: (props) => <ul className="mt-4 list-[square] space-y-2 pl-5 marker:text-field" {...props} />,
  // Kod blokları kendi içinde yana kayar, sayfayı genişletmez; kopyala düğmesi vardır.
  pre: (props) => <CodeBlock {...props} />,
  code: (props) => <code className="bg-surface px-1 py-0.5 font-mono text-[0.875em]" {...props} />,
  // Tablolar dar ekranda kendi içinde kayar.
  table: (props) => (
    <div className="mt-6 overflow-x-auto border border-line" tabIndex={0}>
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b border-line bg-surface px-2 py-2 font-medium text-fg sm:px-3" {...props} />,
  td: (props) => <td className="border-b border-line/60 px-2 py-2 text-muted sm:px-3 [&_code]:px-1" {...props} />,
  blockquote: (props) => <blockquote className="mt-4 border-l-2 border-accent pl-4 text-fg" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-5 marker:text-muted" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  a: (props) => <a className="text-accent underline underline-offset-4" {...props} />,
  // <p> içinde kalabildiği için çerçeve span ile kuruluyor.
  img: ({ alt, ...props }) => (
    <span className="block border border-line">
      {/* eslint-disable-next-line @next/next/no-img-element -- MDX görsellerinin boyutu önceden bilinmiyor */}
      <img alt={alt ?? ""} loading="lazy" className="w-full" {...props} />
    </span>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
