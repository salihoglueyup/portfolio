"use client";

import { useEffect, useRef } from "react";

/** Ekran pikseli: çizim dar pencerede küçülür, yazı küçülmez */
const LABEL = { width: 112, height: 22, gap: 10 };

/**
 * Girişteki çizimin ölçü imleci: farenin olduğu yerden geçen iki ince çizgi ve o noktanın sütundaki yeri (piksel).
 * Çizimin (`svg`) içinde durur, konum doğrudan özniteliğe yazılır; dokunmatik ekranda görünmez.
 */
export function OlcuImleci() {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = ref.current!;
    const svg = group.ownerSVGElement!;
    const [across, down, label] = group.children;
    const text = label.querySelector("text")!;

    const hide = () => delete group.dataset.acik;
    const move = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      const [x, y] = [event.clientX - box.left, event.clientY - box.top];
      // Yardımcı çizgiler çizimin dışına taşar, imleç taşmaz
      if (event.pointerType === "touch" || x < 0 || y < 0 || x > box.width || y > box.height) return hide();
      const k = svg.viewBox.baseVal.width / box.width;
      across.setAttribute("transform", `translate(0 ${y * k})`);
      down.setAttribute("transform", `translate(${x * k} 0)`);
      // Yazı sağda ve üstte durur; kenara ya da yapışkan üst menüye gelince öbür yana geçer
      const ceiling = Math.max(0, (document.querySelector(".ust-menu")?.getBoundingClientRect().bottom ?? 0) - box.top);
      const left = x + LABEL.gap + LABEL.width > box.width ? x - LABEL.gap - LABEL.width : x + LABEL.gap;
      const top = y - LABEL.gap - LABEL.height < ceiling ? y + LABEL.gap : y - LABEL.gap - LABEL.height;
      label.setAttribute("transform", `translate(${left * k} ${top * k}) scale(${k})`);
      text.textContent = `x ${Math.round(x)}  y ${Math.round(y)}`;
      group.dataset.acik = "";
    };
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerleave", hide);
    // Sayfa farenin altından kayınca hareket olayı gelmez, çizgi yanlış yerde kalırdı
    addEventListener("scroll", hide, { passive: true });
    return () => {
      hide();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", hide);
      removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <g ref={ref} aria-hidden="true" className="olcu-imleci">
      <path d="M-4000 0H4768" className="stroke-accent" />
      <path d="M0 0V424" className="stroke-accent" />
      <g>
        <rect width={LABEL.width} height={LABEL.height} className="fill-bg stroke-accent" />
        <text x={LABEL.width / 2} y="15.5" textAnchor="middle" className="fill-accent font-mono text-[12px] whitespace-pre" />
      </g>
    </g>
  );
}
