import Image from "next/image";
import { ViewTransition } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Locale } from "@/lib/i18n";

const frame = "aspect-[4/3] w-full rounded-xl bg-surface md:aspect-[4/5] print:hidden";

/** Sayfa başındaki kâğıt fener. `transition` karttaki fenerle aynı ad olursa görsel karttan buraya kayar. */
export function Lantern({ src, transition }: { src: string; transition?: string }) {
  const image = (
    <Image src={src} alt="" width={900} height={1125} preload sizes="(min-width: 64rem) 384px, (min-width: 48rem) 256px, 90vw" className={`object-cover ${frame}`} />
  );
  if (!transition) return image;
  return (
    <ViewTransition name={transition} share="morph" default="none">
      {image}
    </ViewTransition>
  );
}

/** Hakkımda sayfasının görseli: girişteki Boğaz'ın dikey hâli, temaya göre akşam ya da gündüz (globals.css) */
export const Bogaz = () => <div aria-hidden="true" className={`bogaz-portre ${frame}`} />;

/** İç sayfaların ortak başı: sayfa yolu, büyük başlık, kısa metin, varsa sağda görsel. */
export function PageHead({
  locale,
  crumbs,
  kicker,
  title,
  lead,
  picture,
  long,
  children,
}: {
  locale: Locale;
  crumbs?: [name: string, path: string][];
  kicker?: React.ReactNode;
  title: string;
  lead?: string;
  picture?: React.ReactNode;
  /** Cümle uzunluğundaki başlık (yazılar) bir boy küçük durur */
  long?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div>
      {crumbs && <Breadcrumbs locale={locale} items={crumbs} />}
      <div className={`mt-10 ${picture ? "grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_16rem] md:items-center lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-20 print:block" : ""}`}>
        <div className="min-w-0">
          {kicker && <div className="mb-4 text-accent">{kicker}</div>}
          <h1 className={`max-w-4xl print:text-4xl ${long ? "text-[min(1.875rem,7.5vw)] sm:text-5xl" : "text-[min(2.5rem,12vw)] sm:text-6xl"}`}>{title}</h1>
          {lead && <p className="mt-5 max-w-[38em] text-lg text-muted sm:text-xl">{lead}</p>}
          {children}
        </div>
        {picture}
      </div>
    </div>
  );
}
