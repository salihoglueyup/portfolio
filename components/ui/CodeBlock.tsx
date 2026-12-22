"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

const words = {
  tr: { copy: "Kopyala", copied: "Kod kopyalandı.", failed: "Kopyalanamadı; kodu elle seçip kopyala." },
  en: { copy: "Copy", copied: "Code copied.", failed: "Could not copy; select the code and copy it by hand." },
};

/**
 * Yazılardaki kod bloğu: kendi içinde yana kayar, sağ üstte kopyala düğmesi vardır.
 * MDX'in pre öğesi dili bilmez; görünen yazı sayfanın diline göre CSS ile seçilir, duyuru tıklanınca.
 */
export function CodeBlock(props: React.ComponentProps<"pre">) {
  const pre = useRef<HTMLPreElement>(null);
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const [message, setMessage] = useState("");

  // Duyuru birkaç saniye sonra silinir; aynı metin ikinci kez yazılınca da yeniden okunsun diye önce boşaltılır.
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    setMessage("");
    await new Promise((resolve) => setTimeout(resolve, 50));
    const t = words[document.documentElement.lang === "en" ? "en" : "tr"];
    try {
      await navigator.clipboard.writeText(pre.current?.innerText.trimEnd() ?? "");
      setState("copied");
      setMessage(t.copied);
    } catch {
      setState("failed");
      setMessage(t.failed);
    }
  }

  return (
    <div className="relative mt-4">
      <pre
        ref={pre}
        tabIndex={0}
        {...props}
        className="overflow-x-auto rounded-xl border border-line bg-surface p-4 pr-24 font-mono text-[13px] leading-relaxed text-fg [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0"
      />
      <button
        type="button"
        onClick={copy}
        onBlur={() => setState("idle")}
        className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg/90 px-2.5 py-1.5 text-xs text-muted hover:border-accent hover:text-fg"
      >
        {state === "copied" ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
        <span className="[:root:lang(en)_&]:hidden">{words.tr.copy}</span>
        <span className="hidden [:root:lang(en)_&]:inline">{words.en.copy}</span>
      </button>
      <span role="status" className="sr-only">
        {message}
      </span>
    </div>
  );
}
