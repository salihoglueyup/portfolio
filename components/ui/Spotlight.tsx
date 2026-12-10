"use client";

import { useEffect } from "react";

/** İmlecin üzerinde durduğu .glow-card öğesine konumunu yazar; parlamayı CSS çizer. */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    function move(event: PointerEvent) {
      const card = (event.target as Element).closest?.<HTMLElement>(".glow-card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - box.left}px`);
      card.style.setProperty("--y", `${event.clientY - box.top}px`);
    }

    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return null;
}
