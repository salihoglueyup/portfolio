"use client";

import { useEffect } from "react";

/** Işığın şeride ulaştığı uzaklık (piksel); app/globals.css'teki maskeyle aynı */
const MENZIL = 150;

/**
 * Fare taralı bir şeride yaklaşınca şeridin o kısmı mavileşir. Tek dinleyici bütün şeritlere bakar, kare başına en çok bir kez;
 * renk ve maske app/globals.css'te (`.bant::after`). Dokunmatik ekranda çalışmaz.
 */
export function Isik() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let at: { x: number; y: number } | null = null;
    const paint = () => {
      frame = 0;
      for (const band of document.querySelectorAll<HTMLElement>(".bant")) {
        const box = at && band.getBoundingClientRect();
        if (!at || !box || !box.height || at.y < box.top - MENZIL || at.y > box.bottom + MENZIL) {
          delete band.dataset.isik;
          continue;
        }
        band.style.setProperty("--isik-x", `${at.x - box.left}px`);
        band.style.setProperty("--isik-y", `${at.y - box.top}px`);
        band.dataset.isik = "";
      }
    };
    const ask = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      at = { x: event.clientX, y: event.clientY };
      ask();
    };
    const leave = () => {
      at = null;
      ask();
    };
    // Kaydırınca şerit farenin altından geçer, ışık yerinde kalır
    const scroll = () => at && ask();
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
