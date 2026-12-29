"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** Okuma çizgisi: başlığı bu yüksekliğin üstüne çıkan son bölüm okunuyor sayılır (yapışkan üst menü + pay). */
const READING_LINE = 140;

/** Yapışkan içindekiler; ekranda okunan bölümü işaretler. `framed`: satır çizgilerinin üstünde durduğu yerde (ana sayfa) kendi çerçevesi olur. */
export function Toc({ title, items, framed }: { title: string; items: { id: string; title: string }[]; framed?: boolean }) {
  const [active, setActive] = useState(items[0]?.id);
  const box = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!items.length) return;
    let frame = 0;
    function update() {
      frame = 0;
      // Uzun bir bölümün ortasında ya da yukarı kaydırırken de doğru kalsın diye konumdan hesaplanır.
      const root = document.documentElement;
      const topOf = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const line = Math.max(READING_LINE, 7 * parseFloat(getComputedStyle(root).fontSize));
      let current = items[0].id;
      for (const item of items) if (topOf(item.id) <= line) current = item.id;
      // Sayfa sonundaki kısa bölümler çizgiye ulaşamaz: tıklanan bölüm, yoksa sonuncusu.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        const clicked = items.find((item) => `#${item.id}` === decodeURIComponent(location.hash) && topOf(item.id) >= 0);
        current = (clicked ?? items[items.length - 1]).id;
      }
      setActive(current);
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [items]);

  // İşaret, okunan bölümün yanına kayar; yazı büyüyüp satırlar kayınca yerini yeniden bulur
  useLayoutEffect(() => {
    if (!box.current) return;
    const place = () => {
      const link = box.current?.querySelector<HTMLElement>("[aria-current]");
      if (!link || !marker.current) return;
      marker.current.style.translate = `0 ${link.offsetTop}px`;
      marker.current.style.height = `${link.offsetHeight}px`;
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [active]);

  if (items.length < 2) return null;
  return (
    <nav aria-label={title} className={framed ? "sticky top-22 border border-line bg-bg p-4" : "sticky top-20 pt-7"}>
      <p className="bilgi">{title}</p>
      <div ref={box} className="relative mt-3 border-l border-line">
        <span ref={marker} aria-hidden="true" className="toc-isareti absolute -left-px top-0 border-l-2 border-accent forced-colors:border-[Highlight]" />
        <ol className="space-y-1.5 text-sm">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className="block py-0.5 pl-4 text-muted hover:text-fg aria-[current=location]:text-fg"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
