"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const FILM = { genis: "/sahne/v1/aksam.mp4", dar: "/sahne/v1/aksam-dar.mp4" };
const DAR = "(max-width: 47.99rem)";
const film = () => (matchMedia(DAR).matches ? FILM.dar : FILM.genis);

/** hazir: film yüklü değil, ışıkları yanmış son kare duruyor. bozuk: film açılamadı, düğme de yok. */
type Durum = "bekliyor" | "oynuyor" | "durdu" | "bitti" | "hazir" | "bozuk";
const KARE: Record<Durum, "film" | "son" | undefined> = {
  bekliyor: undefined,
  oynuyor: "film",
  durdu: "film",
  bitti: "film",
  hazir: "son",
  bozuk: "son",
};

// Film sayfa her yüklendiğinde kendiliğinden bir kez oynar (yenileme ve dil değişimi yeni yüklemedir);
// site içinde gezip ana sayfaya dönünce ışıkları yanmış son karesiyle durur.
let izlendi = false;

/**
 * Girişteki kâğıttan Boğaz: koyu temada akşam olur, pencereler yanar (5 sn, sessiz, tekrarsız).
 * Görseller ve tema globals.css'te (.bogaz). Film sayfa yüklendikten sonra ve sahne görünürken başlar;
 * açık temada video gizli olduğu için hiç indirilmez, koyu temaya geçilince ışıklar o an yanar.
 * Hareket azaltmada, veri tasarrufunda ve JavaScript'siz ışıkları yanmış son kare görünür.
 */
export function BogazFilmi({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = ui[locale].hero;
  const ref = useRef<HTMLVideoElement>(null);
  const [durum, setDurum] = useState<Durum>(() => (izlendi ? "hazir" : "bekliyor"));

  // İlk kare globals.css'ten çağrılır, tarayıcı onu geç fark eder; önceden istenmezse yazıdan sonra belirir
  if (durum === "bekliyor") {
    for (const [ad, ekran] of [["aksam-ilk-dar", DAR], ["aksam-ilk", "(min-width: 48rem)"]]) {
      preload(`/sahne/v1/${ad}.webp`, { as: "image", fetchPriority: "high", media: `${ekran} and (prefers-reduced-motion: no-preference)` });
    }
  }

  function oynat() {
    const video = ref.current;
    if (!video) return;
    if (!video.getAttribute("src")) video.src = film();
    video.play().catch((error: DOMException) => {
      // Tarayıcı kendiliğinden oynatmayı engellediyse düğme kalır
      if (error.name === "NotAllowedError") setDurum("hazir");
    });
  }

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const azalt = matchMedia("(prefers-reduced-motion: reduce)");
    const dar = matchMedia(DAR);
    const iptal = new AbortController();
    const { signal } = iptal;

    const kaldir = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
      setDurum("hazir");
    };
    // Ana sayfa gizlenirken durumunu korur (cacheComponents). Film yarıdayken çıkılıp dönüldüyse ya da bu arada
    // ekran genişliği değiştiyse yarım kare yerine son kare gösterilir.
    const kalan = video.getAttribute("src");
    if (izlendi && kalan && (!video.ended || kalan !== film())) kaldir();

    // Dar ve geniş ekranın filmi ayrı: telefon yan çevrilince yenisi aynı yerden sürer
    dar.addEventListener(
      "change",
      () => {
        const yuklu = video.getAttribute("src");
        if (!yuklu || yuklu === film()) return;
        const [an, suruyor] = [video.currentTime, !video.paused && !video.ended];
        kaldir();
        if (!suruyor) return;
        oynat();
        video.currentTime = an;
      },
      { signal },
    );
    const gorunce = new IntersectionObserver(
      ([kayit]) => {
        if (!kayit.isIntersecting) return;
        gorunce.disconnect();
        const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
        if (connection?.saveData) setDurum("hazir");
        else oynat();
      },
      // Sahne ekranın orta kısmına gelince başlar; oran vermek kısa ekranda hiç tutmuyordu
      { rootMargin: "-30% 0px" },
    );
    const basla = () => {
      if (!izlendi && !azalt.matches) gorunce.observe(video);
    };
    azalt.addEventListener(
      "change",
      () => {
        if (!azalt.matches) basla();
        else if (video.getAttribute("src")) kaldir();
      },
      { signal },
    );
    if (document.readyState === "complete") basla();
    else addEventListener("load", basla, { once: true, signal });

    return () => {
      iptal.abort();
      gorunce.disconnect();
      video.pause();
    };
  }, []);

  const dugme = { bekliyor: "", bozuk: "", oynuyor: t.pause, durdu: t.resume, bitti: t.replay, hazir: t.play }[durum];

  return (
    <section data-kare={KARE[durum]} className="bogaz relative isolate overflow-hidden">
      <div role="img" aria-label={t.scene} className="bogaz-gorsel no-print -z-10" />
      <video
        ref={ref}
        muted
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
        className="bogaz-film no-print -z-10"
        onPlaying={() => {
          izlendi = true;
          setDurum("oynuyor");
        }}
        onPause={({ currentTarget: video }) => video.getAttribute("src") && !video.ended && !video.error && setDurum("durdu")}
        onEnded={() => setDurum("bitti")}
        onError={(event) => event.currentTarget.getAttribute("src") && setDurum("bozuk")}
      />
      <div aria-hidden="true" className="bogaz-perde no-print -z-10" />
      {children}
      {dugme && (
        <div className="no-print absolute inset-x-0 bottom-4 motion-reduce:hidden md:bottom-7">
          <div className="sayfa">
            <button
              type="button"
              onClick={() => (durum === "oynuyor" ? ref.current?.pause() : oynat())}
              className="bogaz-dugme min-w-36 rounded-full border border-fg/40 bg-bg/85 px-5 py-2.5 text-sm font-semibold hover:bg-bg hover:text-accent"
            >
              {dugme}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
