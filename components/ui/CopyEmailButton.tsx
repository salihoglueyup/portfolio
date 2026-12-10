"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
    >
      {status === "copied" ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span aria-live="polite">
        {status === "copied" ? "Kopyalandı" : status === "failed" ? "Kopyalanamadı" : "Adresi kopyala"}
      </span>
    </button>
  );
}
