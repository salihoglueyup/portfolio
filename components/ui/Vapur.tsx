"use client";

import { useLayoutEffect, useRef } from "react";
import { ilkKez, ilkSayfa } from "@/lib/acilis";

/** Vapurun gidebildiği aralık (çizim birimi, durduğu yere göre): solda kule, sağda çizimin kenarı */
const SOL = -8;
const SAG = 478;
/** Vapurun ortası, durduğu yerde */
const ORTA = 237;
/** En yüksek hız, birim/saniye */
const HIZ = 150;

/** Boğaz'daki vapur: fareyi izler, telefonda dokunulan yere gider. Yolda burnu hafifçe kalkar, varınca durur. */
export function Vapur({ children }: { children: React.ReactNode }) {
  const ref = useRef<SVGGElement>(null);

  useLayoutEffect(() => {
    const ship = ref.current!;
    const svg = ship.ownerSVGElement!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let x = Number(ship.dataset.x ?? 0);
    let target = x;
    let speed = 0;
    let frame = 0;
    let last = 0;

    const place = () => {
      ship.dataset.x = x.toFixed(1);
      ship.setAttribute("transform", `translate(${x.toFixed(1)} 0) rotate(${(speed * -0.008 || 0).toFixed(2)} ${ORTA} 132)`);
    };
    const step = (now: number) => {
      // Sekme arkada kaldıysa vapur ışınlanmasın
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const want = Math.max(-HIZ, Math.min(HIZ, (target - x) * 1.8));
      speed += (want - speed) * Math.min(1, dt * 5);
      x += speed * dt;
      const there = Math.abs(target - x) < 0.4 && Math.abs(speed) < 2;
      if (there) speed = 0;
      // Hareket azaltma yoldayken açılırsa olduğu yerde, düz durur
      if (calm.matches) {
        target = x;
        speed = 0;
        frame = 0;
        place();
        return;
      }
      place();
      frame = there ? 0 : requestAnimationFrame(step);
    };
    const go = (to: number) => {
      if (calm.matches) return;
      target = Math.max(SOL, Math.min(SAG, to));
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const follow = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      go(((event.clientX - box.left) / box.width) * svg.viewBox.baseVal.width - ORTA);
    };
    const move = (event: PointerEvent) => event.pointerType !== "touch" && follow(event);

    // Bağlantıyla ilk gelişte köprü tarafından yanaşır. Doğrudan açılan sayfada vapur zaten görünmüştür, yerinden oynamaz.
    if (ilkKez() && !ilkSayfa() && !calm.matches) {
      x = 150;
      place();
      go(0);
    }
    svg.addEventListener("pointermove", move);
    svg.addEventListener("click", follow as EventListener);
    return () => {
      // Next.js sayfayı saklar: geri gelince vapur yolun ortasında eğik durmasın
      if (frame) {
        cancelAnimationFrame(frame);
        x = target;
        speed = 0;
        place();
      }
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("click", follow as EventListener);
    };
  }, []);

  return <g ref={ref}>{children}</g>;
}
