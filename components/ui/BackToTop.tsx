"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Uzun sayfalarda sağ altta beliren "başa dön" düğmesi. */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function top() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("icerik")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      onClick={top}
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      className={`no-print fixed bottom-5 right-5 z-40 rounded-full border border-line bg-surface/90 p-3 text-fg shadow-lg backdrop-blur transition-opacity hover:border-accent ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
