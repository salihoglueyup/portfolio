"use client";

import { useEffect, useState } from "react";

/** Yapışkan içindekiler; ekranda okunan bölümü işaretler. */
export function Toc({ title, items }: { title: string; items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter((el) => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Ekranın üst üçte biri "okunan yer" sayılır.
      { rootMargin: "-96px 0px -66% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;
  return (
    <nav aria-label={title} className="sticky top-28 hidden lg:block">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{title}</p>
      <ol className="mt-4 space-y-2 border-l border-line text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className="-ml-px block border-l border-transparent py-0.5 pl-4 text-muted hover:text-fg aria-[current=location]:border-accent aria-[current=location]:text-fg"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
