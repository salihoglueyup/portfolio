"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Uzun sayfalarda sağ altta beliren "başa dön" düğmesi. Telefonda yazının üstüne binmesin diye yalnızca yukarı kaydırırken görünür. */
export function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 47.99rem)");
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 900) setVisible(false);
      else if (!narrow.matches) setVisible(true);
      // Parmağın küçük oynamaları yön sayılmaz
      else if (Math.abs(y - last) > 8) setVisible(y < last);
      else return;
      last = y;
    };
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
      className={`no-print fixed bottom-5 right-5 z-40 border border-field bg-bg p-3 text-fg transition-opacity hover:border-fg focus-visible:pointer-events-auto focus-visible:opacity-100 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
