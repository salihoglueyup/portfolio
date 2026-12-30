"use client";

import { useLayoutEffect, useRef, ViewTransition } from "react";
import { acildi, altta, ilkKez } from "@/lib/acilis";

const yonlu = { ileri: "ileri", geri: "geri", default: "sayfa" };

/**
 * Sayfanın gövdesi. İki işi var, hareketlerin kendisi app/globals.css'te:
 * - Sayfa geçişi. Düzende değil sayfada durur; böylece eski ve yeni sayfa ayrı ayrı oynar ve kaydırılmış sayfa yerinden uçmaz.
 * - Ekranın altında kalan bölüm şeritlerini, proje akışlarını, katkı tablosunu, senaryo oklarını, merkez şemasının bağlantılarını, "Nasıl çalışırım" ve deneyim çizgisini, görününce bir kez çizdirir. Durum `data-ciz`dedir:
 *   bekle → oynuyor → bitti. Yazılar hiç beklemez; işaret yoksa (JavaScript kapalı, hareket azaltma) her şey çizilmiş görünür.
 */
export function Sayfa({ className, children }: { className?: string; children: React.ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = main.current!;
    const steps = [...el.querySelectorAll<HTMLElement>(".adimlar > li, .deneyim > li")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>("[data-ciz]").forEach((e) => (e.dataset.ciz = "bitti"));
      return;
    }
    if (ilkKez()) {
      // Çalışma adımları ya hep ya hiç çizilir (yan yana dururlar); deneyim çizgisi uzun ekranda görünmeyen kayıttan başlar
      for (const e of [...el.querySelectorAll<HTMLElement>(".bant, ol.akis, .katki-kaydir, .cizilir"), ...(steps[0] && (altta(steps[0]) || steps[0].matches(".deneyim > *")) ? steps : [])]) {
        if (altta(e)) e.dataset.ciz = "bekle";
      }
      acildi();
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
