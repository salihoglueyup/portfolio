"use client";

import { useEffect } from "react";
import { REF_KEY, cleanRef } from "@/lib/brief";

/**
 * Siteye ?ref= ile gelinmişse (ör. LinkedIn profilindeki bağlantı) bu değeri oturum boyunca saklar;
 * iletişim mesajındaki "Geldiğim sayfa" satırına eklenir. Çerez yok, sunucuya gitmez.
 */
export function RefCapture() {
  useEffect(() => {
    const ref = cleanRef(new URLSearchParams(window.location.search).get("ref"));
    if (!ref) return;
    try {
      sessionStorage.setItem(REF_KEY, ref);
    } catch {}
  }, []);
  return null;
}
