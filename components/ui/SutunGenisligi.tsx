"use client";

import { useEffect, useRef } from "react";

/** Çizimdeki ölçü yazısı: sütunun o anki genişliği (piksel). Sunucudan en geniş hâli gelir. */
export function SutunGenisligi() {
  const ref = useRef<SVGTSpanElement>(null);
  useEffect(() => {
    const text = ref.current;
    const svg = text?.ownerSVGElement;
    if (!text || !svg) return;
    const observer = new ResizeObserver(([entry]) => {
      text.textContent = String(Math.round(entry.contentRect.width));
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  return <tspan ref={ref}>768</tspan>;
}
