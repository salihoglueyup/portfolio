"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function CopyEmailButton({ locale, email }: { locale: Locale; email: string }) {
  const t = ui[locale].contact;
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
        {status === "copied" ? t.copied : status === "failed" ? t.failed : t.copy}
      </span>
    </button>
  );
}
