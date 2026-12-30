import { paths, type Locale } from "./i18n";

/**
 * Sayfa geçişinin yönü: `<Link transitionTypes>` ile verilir, components/ui/Sayfa.tsx okur, hareketi app/globals.css'tedir.
 * İçeri girerken (listeden projeye) ve menüde sağa gidince sayfa sağdan, yukarı dönerken ve sola gidince soldan gelir;
 * yönü olmayan geçiş yalnızca yumuşar. Aynı sayfanın bölümüne giden bağlantı sayfayı kaydırmaz, yön verilse de olur.
 */
export const ILERI = ["ileri"];
export const GERI = ["geri"];

/** Menüdeki yeri; alt sayfa kendi listesinin yerindedir. Menüde olmayan sayfa -1. */
function sira(path: string, locale: Locale) {
  const { projects, services, blog, about, resume, tools } = paths[locale];
  return [projects, services, blog, about, resume, tools].findIndex((p) => path === p || path.startsWith(`${p}/`));
}

/** Menü, arama ve alt menü bağlantısının yönü. `from` adres henüz bilinmezken boştur. */
export function menuYonu(from: string, to: string, locale: Locale) {
  const { home } = paths[locale];
  const target = to.split("#")[0];
  if (!from || from === target) return undefined;
  if (target === home || from.startsWith(`${target}/`)) return GERI;
  if (from === home) return ILERI;
  const [a, b] = [sira(from, locale), sira(target, locale)];
  if (a < 0 || b < 0) return undefined;
  return b < a ? GERI : ILERI;
}
