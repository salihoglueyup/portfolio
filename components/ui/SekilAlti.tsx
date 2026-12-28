/**
 * Şemanın altındaki numaralı açıklama ("Şek. 1"). Numarayı globals.css sayar (.sekil-alti), sayfa başına yeniden başlar.
 * `yalin`: özetin hemen yanında duran şemada (ana sayfadaki proje satırları) yalnızca ekran okuyucuya kalır.
 */
export function SekilAlti({ yalin, children }: { yalin?: boolean; children: React.ReactNode }) {
  return <figcaption className={yalin ? "sr-only" : "sekil-alti"}>{children}</figcaption>;
}
