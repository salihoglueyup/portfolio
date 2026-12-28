/** Şemanın altındaki numaralı açıklama ("Şek. 1"). Numarayı globals.css sayar (.sekil-alti), sayfa başına yeniden başlar. */
export function SekilAlti({ children }: { children: React.ReactNode }) {
  return <figcaption className="sekil-alti">{children}</figcaption>;
}
