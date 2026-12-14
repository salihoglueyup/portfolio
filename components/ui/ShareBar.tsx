"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/Icons";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const pill = "inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent";

/** Yazı sonunda paylaşım: bağlantıyı kopyala ve LinkedIn. Yalnızca sayfa adresi gönderilir. */
export function ShareBar({ locale, url }: { locale: Locale; url: string }) {
  const t = ui[locale].blog;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-muted">{t.share}</span>
      <button type="button" onClick={copy} className={pill}>
        {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
        <span aria-live="polite">{copied ? t.copied : t.copyLink}</span>
      </button>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={pill}
      >
        <LinkedinIcon className="size-4" /> LinkedIn
      </a>
    </div>
  );
}
