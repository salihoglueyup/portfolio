// Tema seçimi tarayıcıda saklanır; seçim yoksa işletim sistemi ayarı izlenir.
export const THEME_KEY = "tema";

/** <head> içinde, sayfa boyanmadan önce çalışır: yanlış temanın bir an görünmesini önler. */
export const themeScript = `try{var t=localStorage.getItem("${THEME_KEY}")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=t}catch(e){}`;

export function toggleTheme() {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
}
