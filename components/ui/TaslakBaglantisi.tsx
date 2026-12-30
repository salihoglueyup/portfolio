"use client";

import Link from "next/link";
import { sendDraft, type BriefDraft } from "@/lib/briefDraft";
import { GERI, ILERI } from "@/lib/gecis";

/** Forma götürür; konu ve ilk cümle hazır gelir. */
export function TaslakBaglantisi({ draft, ...link }: { href: string; draft: BriefDraft; className?: string; "aria-label"?: string; children: React.ReactNode }) {
  return <Link {...link} transitionTypes={/^\/(en)?#/.test(link.href) ? GERI : ILERI} onNavigate={() => sendDraft(draft)} />;
}
