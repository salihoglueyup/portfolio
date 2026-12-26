"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 5000);
  return () => clearInterval(timer);
};

/** İstanbul'da şu an saat kaç. Sayfa önceden üretildiği için sunucudan yalnızca saat dilimi gelir. */
export function Saat({ locale }: { locale: Locale }) {
  return useSyncExternalStore(
    subscribe,
    () => new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(new Date()),
    () => "UTC+3",
  );
}
