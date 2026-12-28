"use client";

import { useEffect } from "react";
import { PAGE_KEY } from "@/lib/brief";

/**
 * Okunan yazı, proje ya da araç sayfasını oturum boyunca saklar; iletişim mesajındaki "Yazdığım sayfa"
 * satırına eklenir. Çerez yok, sunucuya gitmez.
 */
export function SayfaIzi() {
  useEffect(() => {
    try {
      sessionStorage.setItem(PAGE_KEY, window.location.pathname);
    } catch {}
  }, []);
  return null;
}
