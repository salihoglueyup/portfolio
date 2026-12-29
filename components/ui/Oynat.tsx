"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import { ilkKez } from "@/lib/acilis";

// En uzun çizim altı adımdır: 250 + 5 × 300 + 420 ms (app/globals.css, "Çizimin oynaması")
const SURE = 2300;

/** Çizimi oynatan çekirdek: `hold` silik bekletir, `play` baştan oynatır, `rest` sayfa gizlenince yarım kalan çizimi bitmiş sayar. */
export function useOynatma(sure: number) {
  const box = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const hold = useCallback(() => {
    box.current!.dataset.durum = "bekle";
  }, []);

  const play = useCallback(() => {
    const el = box.current!;
    clearTimeout(timer.current);
    el.dataset.durum = "bekle";
    void el.offsetWidth; // yeniden oynatırken animasyon baştan başlasın
    el.dataset.durum = "oynuyor";
    timer.current = window.setTimeout(() => (el.dataset.durum = "bitti"), sure);
  }, [sure]);

  // Next.js sayfayı saklar: geri gelince yarım kalan çizim yeniden başlamasın. Öğe dışarıdan gelir, sayfa gizlenirken `box` boşalmış olur.
  const rest = useCallback((el: HTMLElement) => {
    clearTimeout(timer.current);
    if (el.dataset.durum === "oynuyor") el.dataset.durum = "bitti";
  }, []);

  return { box, hold, play, rest };
}

/**
 * İçindeki çizim ekrana gelince adımlarını (`data-adim`) sırayla bir kez oynatır, düğme yeniden oynatır.
 * Durum yalnızca `data-durum` özniteliğidir: bekle → oynuyor → bitti. Hareketin kendisi app/globals.css'te.
 */
export function Oynat({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  const { box, play, rest } = useOynatma(SURE);

  // Boyanmadan önce: bağlantıyla gelinen sayfada çizim bir an tam görünüp silikleşmesin. Betik çok geç geldiyse
  // CSS'teki bekleme bitmiş ve çizim tam görünmüştür; o zaman ve bu ziyarette daha önce açılmış sayfada kendiliğinden oynamaz.
  useLayoutEffect(() => {
    const el = box.current!;
    el.dataset.durum ??= ilkKez() && el.getAnimations({ subtree: true }).length > 0 ? "bekle" : "bitti";
  }, [box]);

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
      rest(el);
    };
  }, [box, play, rest]);

  return (
    <div ref={box} className={`oynat ${className ?? ""}`}>
      {children}
      <button type="button" onClick={play} className="oynat-dugme bilgi">
        <RotateCcw aria-hidden="true" className="size-3.5" /> {label}
      </button>
    </div>
  );
}
