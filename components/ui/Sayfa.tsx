"use client";

import { useLayoutEffect, useRef, ViewTransition } from "react";

/** Bu ziyarette açılmış adresler. Çizim adres başına bir kezdir; işaretler DOM'da durduğu için sayfa atılıp yeniden kurulunca kaybolurdu. */
const acilan = new Set<string>();

const yonlu = { ileri: "ileri", geri: "geri", default: "sayfa" };

/**
 * Sayfanın gövdesi. İki işi var, hareketlerin kendisi app/globals.css'te:
 * - Sayfa geçişi. Düzende değil sayfada durur; böylece eski ve yeni sayfa ayrı ayrı oynar ve kaydırılmış sayfa yerinden uçmaz.
 * - Ekranın altında kalan bölüm şeritlerini ve "Nasıl çalışırım" çizgisini, görününce bir kez çizdirir. Durum `data-ciz`dedir:
 *   bekle → oynuyor → bitti. Yazılar hiç beklemez; işaret yoksa (JavaScript kapalı, hareket azaltma) her şey çizilmiş görünür.
 */
export function Sayfa({ className, children }: { className?: string; children: React.ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = main.current!;
    const steps = [...el.querySelectorAll<HTMLElement>(".adimlar > li")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>("[data-ciz]").forEach((e) => (e.dataset.ciz = "bitti"));
      return;
    }
    if (!acilan.has(location.pathname)) {
      // İlk açılışta ziyaretçi sayfayı betikten önce görür: ekrandaki çizgi silinip yeniden çizilmesin. Bağlantıyla
      // gelince yer sayfanın başına göre ölçülür, kaydırma henüz eski sayfanınki olabilir.
      const scrolled = acilan.size === 0 ? 0 : scrollY;
      const below = (e: Element) => e.getBoundingClientRect().top + scrolled >= innerHeight;
      for (const e of [...el.querySelectorAll<HTMLElement>(".bant"), ...(steps[0] && below(steps[0]) ? steps : [])]) {
        if (below(e)) e.dataset.ciz = "bekle";
      }
      acilan.add(location.pathname);
    }

    const visible = new Set<Element>();
    /** Adımlar sırayla: önceki bitmeden ve kendisi görünmeden başlamaz, üstte kalıp görülmeyen adım atlanır. */
    const nextStep = () => {
      const step = steps.find((s) => s.dataset.ciz && s.dataset.ciz !== "bitti");
      if (step?.dataset.ciz !== "bekle") return;
      if (step.getBoundingClientRect().bottom < 0) step.dataset.ciz = "bitti";
      else if (visible.has(step)) step.dataset.ciz = "oynuyor";
      else return;
      nextStep();
    };
    const seen = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          seen.unobserve(target);
          if (steps.includes(target as HTMLElement)) visible.add(target);
          else (target as HTMLElement).dataset.ciz = "oynuyor";
        }
        nextStep();
      },
      // Üstte kalan da görülmüş sayılır: bölüme atlayınca şerit menünün arkasında kalır, çizgisi eksik görünmesin
      { threshold: 0.5, rootMargin: "1000000px 0px 0px" },
    );
    el.querySelectorAll('[data-ciz="bekle"]').forEach((e) => seen.observe(e));
    const ended = ({ target }: AnimationEvent) => {
      if (!(target instanceof HTMLElement) || target.dataset.ciz !== "oynuyor") return;
      target.dataset.ciz = "bitti";
      nextStep();
    };
    el.addEventListener("animationend", ended);
    return () => {
      seen.disconnect();
      el.removeEventListener("animationend", ended);
      // Next.js sayfayı saklar: geri gelince yarım kalan çizim baştan başlamasın
      el.querySelectorAll<HTMLElement>('[data-ciz="oynuyor"]').forEach((e) => (e.dataset.ciz = "bitti"));
    };
  }, []);

  return (
    <ViewTransition enter={yonlu} exit={yonlu} default="none">
      <main ref={main} className={className}>
        {children}
      </main>
    </ViewTransition>
  );
}
