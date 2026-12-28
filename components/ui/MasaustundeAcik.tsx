"use client";

import { useLayoutEffect, useRef } from "react";

const DAR = "(max-width: 47.99rem)";

/**
 * Açık başlayan <details>. Telefonda sayfa uzamasın diye ilk açılışta kapanır; sonra ziyaretçinin bıraktığı gibi kalır.
 * Kapatmayı satır içi betik ilk çizimden önce yapar: /#surec gibi adresler doğru yerde durur. Site içi geçişte betik
 * çalışmaz, orada etki kapatır (Next.js kılavuzu: preventing-flash-before-hydration).
 * `hash` verilirse o adrese gelen ziyaretçide telefonda da açılır (ör. "İletişime geç" → form).
 */
export function MasaustundeAcik({ hash, ...props }: React.ComponentProps<"details"> & { hash?: `#${string}` }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const settled = useRef(false);
  useLayoutEffect(() => {
    // Betik çalıştıysa dokunma: ziyaretçi sayfa hazır olmadan satırı açmış olabilir
    if (!settled.current && ref.current && !ref.current.dataset.betik && matchMedia(DAR).matches) ref.current.open = false;
    settled.current = true;
    if (!hash) return;
    const arrive = () => {
      if (ref.current && location.hash === hash) ref.current.open = true;
    };
    arrive();
    // Site içi bağlantılar adresi pushState ile değiştirir, hashchange gelmez. Navigation API'si olmayan
    // tarayıcıda yalnızca düz bağlantılar açar; satır yine tek dokunuş uzakta.
    const { navigation } = window as { navigation?: EventTarget };
    window.addEventListener("hashchange", arrive);
    navigation?.addEventListener("currententrychange", arrive);
    return () => {
      window.removeEventListener("hashchange", arrive);
      navigation?.removeEventListener("currententrychange", arrive);
    };
  }, [hash]);
  return (
    <>
      <details ref={ref} open suppressHydrationWarning {...props} />
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `{const d=document.currentScript.previousElementSibling;d.dataset.betik=1;if(matchMedia("${DAR}").matches${hash ? `&&location.hash!=="${hash}"` : ""})d.open=false}` }}
      />
    </>
  );
}
