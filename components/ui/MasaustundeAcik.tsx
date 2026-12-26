"use client";

import { useLayoutEffect, useRef } from "react";

const DAR = "(max-width: 47.99rem)";

/**
 * Açık başlayan <details>. Telefonda sayfa uzamasın diye ilk açılışta kapanır; sonra ziyaretçinin bıraktığı gibi kalır.
 * Kapatmayı satır içi betik ilk çizimden önce yapar: /#surec gibi adresler doğru yerde durur. Site içi geçişte betik
 * çalışmaz, orada etki kapatır (Next.js kılavuzu: preventing-flash-before-hydration).
 */
export function MasaustundeAcik(props: React.ComponentProps<"details">) {
  const ref = useRef<HTMLDetailsElement>(null);
  const settled = useRef(false);
  useLayoutEffect(() => {
    if (!settled.current && ref.current && matchMedia(DAR).matches) ref.current.open = false;
    settled.current = true;
  }, []);
  return (
    <>
      <details ref={ref} open suppressHydrationWarning {...props} />
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `if(matchMedia("${DAR}").matches)document.currentScript.previousElementSibling.open=false` }}
      />
    </>
  );
}
