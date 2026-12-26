"use client";

import { useLayoutEffect, useRef } from "react";

/** Açık başlayan <details>. Telefonda sayfa uzamasın diye ilk açılışta kapanır; sonra ziyaretçinin bıraktığı gibi kalır. */
export function MasaustundeAcik(props: React.ComponentProps<"details">) {
  const ref = useRef<HTMLDetailsElement>(null);
  const settled = useRef(false);
  useLayoutEffect(() => {
    if (!settled.current && ref.current && matchMedia("(max-width: 47.99rem)").matches) ref.current.open = false;
    settled.current = true;
  }, []);
  return <details ref={ref} open {...props} />;
}
