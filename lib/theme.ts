// Site herkese aydınlık açılır. Düğmeyle seçilen tema tarayıcıda saklanır.
export const THEME_KEY = "tema";

/** <head> içinde, sayfa boyanmadan önce çalışır: yanlış temanın bir an görünmesini önler. */
export const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("${THEME_KEY}")||"light"}catch(e){}`;

/**
 * Yalnızca ana sayfa ilk kez açılırken çalışır: girişteki çizim oturumda bir kez çizilsin diye <html>'e işaret koyar,
 * çizim bitince kaldırır (app/globals.css, "Girişin çizilmesi"). Boyanmadan önce çalışmalı; yoksa çizim görünüp silinir.
 */
export const cizimScript = `try{if(/^\\/(en\\/?)?$/.test(location.pathname)&&!sessionStorage.getItem("cizim")){sessionStorage.setItem("cizim","1");document.documentElement.dataset.cizim="";setTimeout(function(){delete document.documentElement.dataset.cizim},1600)}}catch(e){}`;

/**
 * Temayı değiştirir. Renk geçişleri bu sırada kapatılır: yoksa her öğe kendi hızında döner ve sayfa bir an
 * iki temanın karışımı gibi görünür. `origin` verilirse (fareli ekranda tema düğmesi) yeni tema düğmeden
 * açılan bir daireyle gelir; dokunmatik ekranda ve hareket azaltmada anında değişir.
 */
let pending = 0;

export function toggleTheme(origin?: Element) {
  const root = document.documentElement;
  // Hedef değişim anında hesaplanır: art arda iki tıklama iki kez değiştirir.
  const apply = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  };
  // Üst üste değişimlerde bayrak, sonuncusu bitince kalkar.
  pending++;
  root.dataset.temaDegisiyor = "";
  const done = () =>
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (--pending === 0) delete root.dataset.temaDegisiyor;
      }),
    );

  const fancy =
    origin && typeof document.startViewTransition === "function" && matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
  if (!fancy) {
    apply();
    done();
    return;
  }
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  root.style.setProperty("--tema-x", `${x}px`);
  root.style.setProperty("--tema-y", `${y}px`);
  // Daire tam ekranı kapladığı anda biter; büyütülmüş bir yarıçap hareketin çoğunu görünmez kılardı.
  root.style.setProperty("--tema-r", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  let transition: ViewTransition;
  try {
    transition = document.startViewTransition({ update: apply, types: ["tema"] });
  } catch {
    // Türleri bilmeyen tarayıcı: daire yerine kısa bir solma olur
    transition = document.startViewTransition(apply);
  }
  // Geçiş sürerken tıklamalar sayfanın köküne gider; düğmenin alanına gelen ikinci tıklama yeniden değiştirir.
  const again = (event: MouseEvent) => {
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) return;
    // Her geçiş yalnızca bir kez yeniden tetiklenir
    document.removeEventListener("click", again, true);
    event.preventDefault();
    event.stopPropagation();
    toggleTheme(origin);
  };
  document.addEventListener("click", again, true);
  transition.finished.finally(() => {
    document.removeEventListener("click", again, true);
    done();
  });
}
