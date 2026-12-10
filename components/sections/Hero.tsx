import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { profile } from "@/lib/data/profile";

export function Hero() {
  return (
    <section className="relative flex min-h-[88svh] flex-col items-center overflow-hidden px-5 pb-44 pt-14 text-center sm:pb-52 sm:pt-24">
      <div className="grid-bg" aria-hidden="true" />
      <div className="light-arc" aria-hidden="true">
        <span />
      </div>
      <div className="relative">
        <p className="inline-block rounded-full border border-accent/30 bg-surface px-4 py-1.5 text-xs text-fg/90">
          {profile.title}
        </p>
        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-4xl font-medium tracking-tight sm:text-6xl">
          {profile.headline}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.intro}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/#projeler"
            className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
          >
            Projeleri gör <ArrowDown className="size-4" />
          </Link>
          <Link
            href="/#iletisim"
            className="rounded-full border border-line bg-bg/60 px-6 py-3 text-sm hover:border-accent"
          >
            İletişime geç
          </Link>
        </div>
      </div>
    </section>
  );
}
