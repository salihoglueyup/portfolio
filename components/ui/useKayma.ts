import { useLayoutEffect, useRef } from "react";

/** Sayfa geçişiyle aynı süre ve eğri: app/globals.css, `--sure-gecis` ve `--yavaslayan` */
const HAREKET = { id: "kayma", duration: 320, easing: "cubic-bezier(0.16, 1, 0.3, 1)" };

/**
 * Sırası değişen ya da süzülen listenin kalan satırlarını eski yerinden yenisine kaydırır. `olc` durum değişmeden hemen önce
 * çağrılır; hareket sürerken yeniden çağrılırsa satırlar o an göründükleri yerden devam eder. Yeni gelen satır beklemeden yerinde
 * çıkar. Yerler listenin kendi üst kenarına göre ölçülür: liste sayfada kayarsa, sırası değişmeyen satır oynamaz. `zemin`: kayan satır altından geçtiği yazıyı örtsün diye yalnızca hareket boyunca verilen renk.
 */
export function useKayma<T extends HTMLElement>(zemin = "var(--color-bg)") {
  const liste = useRef<T>(null);
  const eski = useRef<Map<Element, number>>(undefined);

  useLayoutEffect(() => {
    const once = eski.current;
    eski.current = undefined;
    if (!once || !liste.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const satirlar = [...liste.current.children];
    for (const e of [liste.current, ...satirlar]) e.getAnimations().forEach((a) => a.id === HAREKET.id && a.cancel());
    const { top: ust, height: boy } = liste.current.getBoundingClientRect();
    const yeni = satirlar.map((e) => e.getBoundingClientRect());
    let kaydi = false;
    // Kısalan listede satır yeni alt kenarın altından gelirdi ve liste bir an boş kalırdı: en az yarısı, bir sonrakinin üstünde görünür başlar
    let sinir = boy;
    for (let i = satirlar.length - 1; i >= 0; i--) {
      const e = satirlar[i];
      const { top, height } = yeni[i];
      const yer = top - ust;
      const eskiYer = once.get(e) ?? yer;
      const enAlt = sinir - height / 2;
      if (eskiYer > yer && eskiYer > enAlt) sinir = enAlt;
      const fark = eskiYer > yer ? Math.min(eskiYer, enAlt) - yer : eskiYer - yer;
      const gorunmez = (y: number) => y > innerHeight || y + height < 0;
      if (Math.abs(fark) < 1 || (gorunmez(top) && gorunmez(top + fark))) continue;
      e.animate([{ translate: `0 ${fark}px`, backgroundColor: zemin }, { translate: "0 0", backgroundColor: zemin }], HAREKET);
      kaydi = true;
    }
    // Aşağıdan gelen satır, listenin altındaki bölümün üstünden değil, kenarından girsin
    if (kaydi) liste.current.animate({ overflow: ["clip", "clip"] }, HAREKET);
  });

  return {
    liste,
    olc: () => {
      const ust = liste.current?.getBoundingClientRect().top ?? 0;
      eski.current = new Map([...(liste.current?.children ?? [])].map((e) => [e, e.getBoundingClientRect().top - ust]));
    },
  };
}
