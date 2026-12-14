"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths, switchPath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const links = (locale: Locale) => [
  { href: paths[locale].section("hizmetler"), label: ui[locale].nav.services },
  { href: paths[locale].projects, label: ui[locale].nav.projects },
  { href: paths[locale].section("surec"), label: ui[locale].nav.process, wide: true },
  { href: paths[locale].blog, label: ui[locale].nav.blog },
  { href: paths[locale].about, label: ui[locale].nav.about },
];

function List({ locale, pathname }: { locale: Locale; pathname: string }) {
  return links(locale).map((link) => {
    // Sayfa içi bağlantılar (#) "etkin sayfa" sayılmaz.
    const active = !link.href.includes("#") && (pathname === link.href || pathname.startsWith(`${link.href}/`));
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? "page" : undefined}
        // Dar ekranda beş bağlantı sığmıyor; "wide" olanlar yalnızca altbilgide kalır.
        className={`whitespace-nowrap py-1 underline-offset-8 hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline${link.wide ? " max-sm:hidden" : ""}`}
      >
        {link.label}
      </Link>
    );
  });
}

export function NavLinks({ locale }: { locale: Locale }) {
  return <List locale={locale} pathname={usePathname()} />;
}

/** Adres henüz bilinmezken (ön üretim) gösterilen, işaretsiz menü. */
export function NavLinksFallback({ locale }: { locale: Locale }) {
  return <List locale={locale} pathname="" />;
}

function Switch({ locale, pathname }: { locale: Locale; pathname: string }) {
  const other: Locale = locale === "tr" ? "en" : "tr";
  return (
    // Diller ayrı kök düzenler olduğu için tam sayfa yüklenir.
    <a
      href={pathname ? switchPath(pathname, other) : paths[other].home}
      hrefLang={other}
      className="rounded-full border border-line px-3 py-2 font-mono text-xs hover:border-accent"
    >
      {/* Görünen yazı erişilebilir adın parçası olsun diye etiket aria-label yerine gizli metin */}
      <span className="sr-only">{ui[locale].language.label} </span>
      {ui[locale].language.short}
    </a>
  );
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  return <Switch locale={locale} pathname={usePathname()} />;
}

export function LanguageSwitchFallback({ locale }: { locale: Locale }) {
  return <Switch locale={locale} pathname="" />;
}
