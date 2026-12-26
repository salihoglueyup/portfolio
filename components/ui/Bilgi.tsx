/** Tanım listesinin tek satırı: solda adı, sağda değeri */
export function Bilgi({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="grid items-baseline gap-x-4 gap-y-0.5 sm:grid-cols-[12.5rem_minmax(0,1fr)]">
      <dt className="bilgi">{name}</dt>
      <dd>{children}</dd>
    </div>
  );
}
