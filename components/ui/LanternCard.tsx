import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

/** Kartın dizilişi. tall: görsel üstte. compact: geniş ekrana kadar görsel solda küçük, sonra üstte. row: görsel hep solda. */
const layouts = {
  tall: { card: "", image: "aspect-[4/3] md:aspect-[4/5]", text: "mt-5", title: "text-2xl", sizes: "(min-width: 88rem) 400px, (min-width: 48rem) 30vw, 90vw" },
  compact: {
    card: "grid grid-cols-[min(7rem,30%)_minmax(0,1fr)] gap-5 lg:block",
    image: "aspect-[4/5]",
    text: "lg:mt-5",
    title: "text-xl sm:text-2xl",
    sizes: "(min-width: 88rem) 300px, (min-width: 64rem) 22vw, 112px",
  },
  row: { card: "grid grid-cols-[min(7rem,30%)_minmax(0,1fr)] items-center gap-5 sm:gap-7", image: "aspect-[4/5]", text: "", title: "text-xl sm:text-2xl", sizes: "112px" },
};

export type LanternCardProps = {
  href: string;
  src: string;
  title: string;
  /** Hedef sayfadaki fenerle aynı ad: sayfa değişince görsel oraya kayar */
  transition: string;
  layout?: keyof typeof layouts;
  heading?: "h2" | "h3";
  /** Sayfa açılınca ilk görünen kart: görseli beklemeden iner */
  first?: boolean;
  children: React.ReactNode;
};

/** Kâğıt fenerli kart: tamamı hedef sayfaya götürür. İçindeki başka bağlantı `relative` olmalı. */
export function LanternCard({ href, src, title, transition, layout = "tall", heading: Heading = "h3", first, children }: LanternCardProps) {
  const l = layouts[layout];
  return (
    <article className={`group relative ${l.card}`}>
      {/* Görsel süs: adı ve özeti hemen yanında */}
      <ViewTransition name={transition} share="morph" default="none">
        <Image
          src={src}
          alt=""
          width={900}
          height={1125}
          preload={first}
          sizes={l.sizes}
          className={`w-full rounded-xl bg-surface object-cover transition-[filter] duration-(--sure-orta) group-hover:brightness-115 ${l.image}`}
        />
      </ViewTransition>
      <div className={`min-w-0 ${l.text}`}>
        <Heading className={`font-baslik leading-tight ${l.title}`}>
          <Link href={href} className="underline decoration-1 underline-offset-[0.2em] group-hover:text-accent after:absolute after:inset-0">
            {title}
          </Link>
        </Heading>
        {children}
      </div>
    </article>
  );
}
