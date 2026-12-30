"use client";

import Link from "next/link";
import { sendDraft, type BriefDraft } from "@/lib/briefDraft";

/** Forma götürür; konu ve ilk cümle hazır gelir. */
export function TaslakBaglantisi({ draft, ...link }: { href: string; draft: BriefDraft; className?: string; "aria-label"?: string; children: React.ReactNode }) {
  return <Link {...link} onNavigate={() => sendDraft(draft)} />;
}
