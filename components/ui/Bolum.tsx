/**
 * Taralı şeritle ayrılan bölüm: başlık kendi satırında, altındaki satırları çağıran verir.
 * Sayfa sonundaki yardımcı bölümler (ilgili yazılar gibi) `kucuk` başlık alır; art arda gelenleri `bant={false}` yalnızca çizgiyle ayırır.
 */
export function Bolum({
  id,
  title,
  count,
  kucuk,
  bant = true,
  children,
}: {
  id: string;
  title: string;
  count?: number;
  kucuk?: boolean;
  bant?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      {bant && <div aria-hidden="true" className="bant" />}
      <section id={id} aria-labelledby={`${id}-baslik`}>
        <div className="satir">
          <h2 id={`${id}-baslik`} className={`ic ${kucuk ? "py-2.5 text-[1.0625rem] font-semibold leading-snug" : "baslik py-1.5"}`}>
            {title}
            {count !== undefined && <sup aria-hidden="true" className="bilgi ml-1.5 align-[0.6em] leading-none tracking-normal">({count})</sup>}
          </h2>
        </div>
        {children}
      </section>
    </>
  );
}

/** Bölümün düz yazı ya da form taşıyan satırı */
export function Satir({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className="satir">
      <div className={`ic py-4 ${className}`}>{children}</div>
    </div>
  );
}

/** Satırın tamamı bağlantı olan liste öğesi */
export const satirBaglantisi = "ic flex items-baseline justify-between gap-x-6 gap-y-1 py-3.5 wrap-anywhere font-[550] hover:bg-surface max-md:flex-col";
