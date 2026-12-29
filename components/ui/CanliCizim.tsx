"use client";

import { useLayoutEffect } from "react";
import { useOynatma } from "@/components/ui/Oynat";
import { altta, ilkKez } from "@/lib/acilis";

// Kartta adımlar daha sık: 5 × 180 + 420 ms (app/globals.css, "Kartın çizimi")
const SURE = 1400;
/** Fare kartların üstünden geçip giderken çizimler oynamasın */
const BEKLEME = 120;

/**
 * Kartta ve listede duran çizim: fare kartın üstünde durunca ya da klavyeyle karta gelince sistemi bir kez oynatır.
 * Dokunmatik ekranda, sayfa ilk kez açıldıysa, ekrana gelince oynar. Kart en yakın `group` öğesidir.
 */
export function CanliCizim({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const { box, hold, play, rest } = useOynatma(SURE);

  useLayoutEffect(() => {
    const el = box.current!;
    const card = el.closest<HTMLElement>(".group")!;
    let wait = 0;
    let arrived = false;
    const start = () => {
      if (el.dataset.durum !== "oynuyor") play();
    };
    // Gelmek yetmez, fare kıpırdamalı: geri dönülen sayfada ya da kaydırırken duran farenin altına gelen kart yalnızca
    // `pointerenter` alır, oynamaz
    const enter = () => {
      arrived = true;
    };
    const move = (event: PointerEvent) => {
      if (!arrived || event.pointerType !== "mouse") return;
      arrived = false;
      wait = window.setTimeout(start, BEKLEME);
    };
    const leave = () => {
      arrived = false;
      clearTimeout(wait);
    };
    const focus = (event: FocusEvent) => {
      if ((event.target as Element).matches(":focus-visible")) start();
    };
    card.addEventListener("pointerenter", enter);
    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("focusin", focus);

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        start();
      },
      { threshold: 0.5 },
    );
    const touch = matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)").matches;
    if (touch && ilkKez() && el.offsetWidth > 0 && altta(el)) hold();
    if (el.dataset.durum === "bekle") seen.observe(el);

    return () => {
      card.removeEventListener("pointerenter", enter);
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", leave);
      card.removeEventListener("focusin", focus);
      seen.disconnect();
      leave();
      rest(el);
    };
  }, [box, hold, play, rest]);

  // Betik gelmezse çizim tam görünür: durum sunucudan "bitti" gelir
  return (
    <div ref={box} data-durum="bitti" className={`oynat kart-cizimi ${className}`}>
      {children}
    </div>
  );
}
