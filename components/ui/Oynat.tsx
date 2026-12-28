"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";

// En uzun çizim altı adımdır: 250 + 5 × 300 + 420 ms (app/globals.css, "Çizimin oynaması")
const SURE = 2300;

/**
 * İçindeki çizim ekrana gelince adımlarını (`data-adim`) sırayla bir kez oynatır, düğme yeniden oynatır.
 * Durum yalnızca `data-durum` özniteliğidir: bekle → oynuyor → bitti. Hareketin kendisi app/globals.css'te.
 */
export function Oynat({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const play = () => {
    const el = box.current!;
    clearTimeout(timer.current);
    el.dataset.durum = "bekle";
    void el.offsetWidth; // yeniden oynatırken animasyon baştan başlasın
    el.dataset.durum = "oynuyor";
    timer.current = window.setTimeout(() => (el.dataset.durum = "bitti"), SURE);
  };

  // Boyanmadan önce: bağlantıyla gelinen sayfada çizim bir an tam görünüp silikleşmesin. Betik çok geç geldiyse
  // CSS'teki bekleme bitmiş ve çizim tam görünmüştür; o zaman kendiliğinden oynamaz.
  useLayoutEffect(() => {
    const el = box.current!;
    el.dataset.durum ??= el.getAnimations({ subtree: true }).length > 0 ? "bekle" : "bitti";
  }, []);

  useEffect(() => {
    const el = box.current!;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        play();
      },
      { threshold: 0.5 },
    );
    if (el.dataset.durum === "bekle") seen.observe(el);
    return () => {
      seen.disconnect();
      // Sayfa gizlenip geri gelince (Next.js onu saklar) yarım kalan çizim yeniden başlamasın
      clearTimeout(timer.current);
      if (el.dataset.durum === "oynuyor") el.dataset.durum = "bitti";
    };
  }, []);

  return (
    <div ref={box} className={`oynat ${className ?? ""}`}>
      {children}
      <button type="button" onClick={play} className="oynat-dugme bilgi">
        <RotateCcw aria-hidden="true" className="size-3.5" /> {label}
      </button>
    </div>
  );
}
