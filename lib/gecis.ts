/**
 * Sayfa geçişinin yönü: `<Link transitionTypes>` ile verilir, components/ui/Sayfa.tsx okur, hareketi app/globals.css'tedir.
 * İçeri girerken (listeden projeye) sayfa sağdan, yukarı dönerken (projeden listeye) soldan gelir; yönü olmayan geçiş yalnızca yumuşar.
 */
export const ILERI = ["ileri"];
export const GERI = ["geri"];

/** Menüdeki bağlantının yönü: ana sayfaya ve bulunulan sayfanın listesine dönüş geri, ana sayfadan çıkış ileridir. */
export function menuYonu(from: string, to: string, home: string) {
  if (!from || from === to) return undefined;
  if (to === home || from.startsWith(`${to}/`)) return GERI;
  return from === home ? ILERI : undefined;
}
