"use client";

import { useEffect } from "react";

/**
 * Düz `#bölüm` bağlantısının açtığı geçmiş kaydını Next.js'e tanıtır. Tarayıcı bu kaydı boş durumla açar, Next.js de
 * boş durumlu kayda dönülünce hiçbir şey yapmaz: başka sayfadan geri gelince adres değişir, ekran eski sayfada kalırdı.
 * `replaceState` Next.js'te yönlendiriciye bağlıdır, sayfanın durumunu kayda o yazar.
 */
export function BolumGecmisi() {
  useEffect(() => {
    const tanit = ({ oldURL, newURL }: HashChangeEvent) => {
      // Sayfalar arası dönüşte de hashchange gelebilir; o an ekrandaki sayfa bu kaydın sayfası değildir
      if (history.state === null && oldURL.split("#")[0] === newURL.split("#")[0]) history.replaceState(null, "", location.href);
    };
    window.addEventListener("hashchange", tanit);
    return () => window.removeEventListener("hashchange", tanit);
  }, []);
  return null;
}
