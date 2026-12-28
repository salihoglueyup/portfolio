"use client";

import { useRef } from "react";
import { Copy } from "lucide-react";
import { KopyaDuyurusu, KopyaSimgesi, useKopyala } from "@/components/ui/Kopyala";

/** MDX'in pre öğesi dili bilmez: iki dil de yazılır, sayfanın dili CSS ile seçilir */
const IkiDil = ({ tr, en }: { tr: string; en: string }) => (
  <>
    <span className="[:root:lang(en)_&]:hidden">{tr}</span>
    <span className="hidden [:root:lang(en)_&]:inline">{en}</span>
  </>
);

/** Yazılardaki kod bloğu: kendi içinde yana kayar, sağ üstte kopyala düğmesi vardır. */
export function CodeBlock(props: React.ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const { status, tekrar, copy } = useKopyala();

  return (
    <div className="relative mt-4">
      <pre
        ref={pre}
        tabIndex={0}
        {...props}
        className="overflow-x-auto border border-line bg-bg p-4 pr-24 font-mono text-[13px] leading-relaxed text-fg [&_code]:bg-transparent [&_code]:p-0"
      />
      <button
        type="button"
        onClick={() => copy(pre.current?.innerText.trimEnd() ?? "")}
        className="absolute right-2 top-2 inline-flex items-center gap-1.5 border border-line bg-bg px-2.5 py-1.5 text-xs text-muted hover:border-accent hover:text-fg"
      >
        <KopyaSimgesi status={status} icon={<Copy className="size-3.5" aria-hidden="true" />} className="size-3.5" />
        {status === "failed" ? <IkiDil tr="Kopyalanamadı" en="Could not copy" /> : <IkiDil tr="Kopyala" en="Copy" />}
      </button>
      <KopyaDuyurusu tekrar={tekrar}>
        {status === "copied" && <IkiDil tr="Kod kopyalandı." en="Code copied." />}
        {status === "failed" && <IkiDil tr="Kopyalanamadı; kodu elle seçip kopyala." en="Could not copy; select the code and copy it by hand." />}
      </KopyaDuyurusu>
    </div>
  );
}
