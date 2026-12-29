"use client";

import Link from "next/link";
import { Mail } from "lucide-react";
import { HIRING } from "@/lib/brief";
import { sendDraft } from "@/lib/briefDraft";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Ana sayfadaki forma götürür; konu ve ilk cümle hazır gelir. */
export function IsTeklifiBaglantisi({ locale }: { locale: Locale }) {
  const t = ui[locale].hiring;
  return (
    <Link
      href={paths[locale].section("iletisim")}
      onNavigate={() => sendDraft({ source: "is", service: HIRING[locale], note: t.example, prompt: t.prompt })}
      className="dugme dugme-dolu"
    >
      <Mail className="size-4" /> {t.write}
    </Link>
  );
}
