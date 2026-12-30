"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuYonu } from "@/lib/gecis";
import { paths, switchPath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const links = (locale: Locale) => [
  { href: paths[locale].projects, label: ui[locale].nav.projects },
  { href: paths[locale].services, label: ui[locale].nav.services },
  { href: paths[locale].blog, label: ui[locale].nav.blog },
  { href: paths[locale].about, label: ui[locale].nav.about },
  { href: paths[locale].resume, label: ui[locale].command.resume },
];

function List({ locale, pathname }: { locale: Locale; pathname: string }) {
  return links(locale).map((link) => {
    // Sayfa içi bağlantılar (#) "etkin sayfa" sayılmaz.
    const active = !link.href.includes("#") && (pathname === link.href || pathname.startsWith(`${link.href}/`));
    return (
      <Link
        key={link.href}
        href={link.href}
        transitionTypes={menuYonu(pathname, link.href, locale)}
        aria-current={active ? "page" : undefined}
        className="relative whitespace-nowrap py-1 hover:text-fg aria-[current=page]:text-fg"
      >
        {link.label}
        {/* Sayfa değişince eski bağlantının altından yenisine kayar (app/globals.css) */}
        {active && <span className="menu-cizgi absolute inset-x-0 bottom-0 border-b-2 border-accent" />}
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

const altLinks = (locale: Locale) => [...links(locale), { href: paths[locale].tools, label: ui[locale].tools.title }];

/** Sayfanın altındaki bağlantılar: üst menüdekiler ve Araçlar, aynı yönle */
export function AltMenu({ locale }: { locale: Locale }) {
  return <AltListe locale={locale} pathname={usePathname()} />;
}

export function AltMenuFallback({ locale }: { locale: Locale }) {
  return <AltListe locale={locale} pathname="" />;
}

function AltListe({ locale, pathname }: { locale: Locale; pathname: string }) {
  return (
    <ul className="flex flex-wrap gap-x-5">
      {altLinks(locale).map(({ href, label }) => (
        <li key={href}>
          <Link href={href} transitionTypes={menuYonu(pathname, href, locale)} className="inline-block py-1 hover:text-fg">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Switch({ locale, pathname }: { locale: Locale; pathname: string }) {
  const other: Locale = locale === "tr" ? "en" : "tr";
  return (
    // Diller ayrı kök düzenler olduğu için tam sayfa yüklenir.
    <a
      href={pathname ? switchPath(pathname, other) : paths[other].home}
      hrefLang={other}
      className="bilgi inline-grid min-h-9 min-w-9 place-items-center hover:text-fg"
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
