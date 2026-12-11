import Link from "next/link";
import { Suspense } from "react";
import { LanguageSwitch, LanguageSwitchFallback, NavLinks, NavLinksFallback } from "@/components/layout/NavLinks";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <Link href={paths[locale].home} className="text-sm font-medium tracking-tight">
          {profiles[locale].name}
        </Link>
        <nav
          aria-label={ui[locale].nav.label}
          className="order-last flex w-full justify-between gap-2 text-[13px] text-fg/85 md:order-none md:w-auto md:justify-start md:gap-5 md:text-sm"
        >
          <Suspense fallback={<NavLinksFallback locale={locale} />}>
            <NavLinks locale={locale} />
          </Suspense>
        </nav>
        <div className="flex items-center gap-2">
          <Suspense fallback={<LanguageSwitchFallback locale={locale} />}>
            <LanguageSwitch locale={locale} />
          </Suspense>
          <Link
            href={paths[locale].section("iletisim")}
            className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:bg-accent"
          >
            {ui[locale].nav.contact}
          </Link>
        </div>
      </div>
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-px bg-accent" />
    </header>
  );
}
