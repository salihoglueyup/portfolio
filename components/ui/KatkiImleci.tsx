"use client";

import { useEffect, useRef } from "react";
import { dayAt } from "@/lib/katki-gun";

const YAZI = { width: 168, height: 22 };
/** Dar ekranda tablonun solundaki yumuşama (app/globals.css, `.katki-kaydir`) */
const KENAR = 24;

/**
 * Katkı tablosunun imleci: üstüne gelinen (telefonda dokunulan) günün karesini çerçeveler, o hafta ile güne ince çizgi çeker,
 * tarihini ve yoğunluğunu yazar. Çizimin (`svg`) içinde durur, konum doğrudan özniteliğe yazılır.
 */
export function KatkiImleci({ start, levels, width, height, names, months }: { start: string; levels: string; width: number; height: number; names: string[]; months: string[] }) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = ref.current!;
    const svg = group.ownerSVGElement!;
    const [across, down, square, label] = group.children;
    const text = label.querySelector("text")!;

    const hide = () => delete group.dataset.acik;
    const show = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      const k = width / box.width;
      const day = dayAt(start, levels, (event.clientX - box.left) * k, (event.clientY - box.top) * k);
      if (!day) return hide();
      const { x, y, date, level } = day;
      across.setAttribute("transform", `translate(0 ${y + 6})`);
      down.setAttribute("transform", `translate(${x + 6} 0)`);
      square.setAttribute("transform", `translate(${x} ${y})`);
      // Telefonda tablo yana kayar: yazı görünen kısmın içinde, solda kenar yumuşamasının dışında kalır
      const view = svg.parentElement!.getBoundingClientRect();
      const first = Math.max(0, (view.left - box.left) * k) + (view.width < box.width - 1 ? KENAR : 0);
      const end = Math.min(width, (view.right - box.left) * k);
      const left = Math.max(first + 0.5, Math.min(x + 6 - YAZI.width / 2, end - YAZI.width - 0.5));
      // Yazı karenin üstünde durur; üst satırlarda ay adlarını örtmesin diye altına iner
      label.setAttribute("transform", `translate(${left} ${y > 56 ? y - YAZI.height - 6 : y + 18})`);
      text.textContent = `${date.getUTCDate()} ${months[date.getUTCMonth()].slice(0, 3)} ${date.getUTCFullYear()} · ${names[level]}`;
      group.dataset.acik = "";
    };
    // Dokununca parmak kalksa da yazı okunana kadar durur; kaydırınca ya da başka yere dokununca gider
    const move = (event: PointerEvent) => event.pointerType !== "touch" && show(event);
    const leave = (event: PointerEvent) => event.pointerType !== "touch" && hide();
    const outside = (event: PointerEvent) => !svg.contains(event.target as Node) && hide();
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerleave", leave);
    svg.addEventListener("click", show as EventListener);
    document.addEventListener("pointerdown", outside);
    addEventListener("scroll", hide, { passive: true, capture: true });
    return () => {
      hide();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);
      svg.removeEventListener("click", show as EventListener);
      document.removeEventListener("pointerdown", outside);
      removeEventListener("scroll", hide, { capture: true });
    };
  }, [start, levels, width, names, months]);

  return (
    <g ref={ref} className="olcu-imleci" fill="none">
      <path d={`M0 0H${width}`} className="stroke-accent" />
      <path d={`M0 16V${height}`} className="stroke-accent" />
      <rect x="0.75" y="0.75" width="10.5" height="10.5" strokeWidth="1.5" className="stroke-fg" />
      <g>
        <rect width={YAZI.width} height={YAZI.height} className="fill-bg stroke-accent" />
        <text x={YAZI.width / 2} y="15" textAnchor="middle" className="fill-accent font-mono text-[11.5px]" />
      </g>
    </g>
  );
}
