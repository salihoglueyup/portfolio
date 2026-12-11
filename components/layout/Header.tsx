import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavLinksFallback } from "@/components/layout/NavLinks";
import { profile } from "@/lib/data/profile";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="text-sm font-medium tracking-tight">
          {profile.name}
        </Link>
        <nav
          aria-label="Ana menü"
          className="order-last flex w-full justify-between gap-2 text-[13px] text-fg/85 md:order-none md:w-auto md:justify-start md:gap-5 md:text-sm"
        >
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks />
          </Suspense>
        </nav>
        <Link
          href="/#iletisim"
          className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:bg-accent"
        >
          İletişim
        </Link>
      </div>
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-px bg-accent" />
    </header>
  );
}
