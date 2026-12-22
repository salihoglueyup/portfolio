"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FileText, Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { openCommandMenu } from "@/lib/events";
import { paths, switchPath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Geniş ekran altındaki tam ekran menü: sayfalar, iletişim, arama, tema ve dil. */
function Panel({ locale, pathname, ask }: { locale: Locale; pathname: string; ask: boolean }) {
  const t = ui[locale];
  const p = paths[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const other: Locale = locale === "tr" ? "en" : "tr";
  const close = () => dialog.current?.close();

  const links = [
    { href: p.home, label: t.command.home },
    { href: p.services, label: t.nav.services },
    { href: p.projects, label: t.nav.projects },
    { href: p.section("surec"), label: t.nav.process },
    { href: p.blog, label: t.nav.blog },
    { href: p.about, label: t.nav.about },
    { href: p.tools, label: t.tools.title },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={t.menu.open}
        aria-haspopup="dialog"
        className="rounded-full border border-line p-2 text-fg hover:border-accent lg:hidden"
      >
        <Menu className="size-4" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-label={t.nav.label}
        onClick={(event) => event.target === dialog.current && close()}
        className="acilir-pencere m-0 ml-auto h-dvh [--gelis:100%_0] max-h-none w-[min(22rem,100vw)] max-w-none border-l border-line bg-bg p-0 text-fg backdrop:bg-bg/60 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{t.menu.title}</span>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label={t.menu.close}
              className="rounded-full border border-line p-2 hover:border-accent"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t.nav.label} className="mt-8">
            <ul className="space-y-1">
              {links.map((link) => {
                const active = !link.href.includes("#") && (pathname === link.href || (link.href !== p.home && pathname.startsWith(`${link.href}/`)));
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="block rounded-xl px-3 py-3 text-xl tracking-tight hover:bg-surface aria-[current=page]:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto space-y-3 border-t border-line pt-5">
            <Link
              href={p.section("iletisim")}
              onClick={close}
              className="block rounded-full bg-fg px-5 py-3 text-center text-sm font-medium text-bg hover:bg-accent"
            >
              {t.nav.contact}
            </Link>
            <Link
              href={p.resume}
              onClick={close}
              className="flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
            >
              <FileText className="size-4" aria-hidden="true" /> {t.command.resume}
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  close();
                  openCommandMenu();
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm hover:border-accent"
              >
                <Search className="size-4" aria-hidden="true" /> {ask ? t.menu.searchAsk : t.menu.search}
              </button>
              <ThemeToggle locale={locale} />
              {/* Diller ayrı kök düzenler olduğu için tam sayfa yüklenir. */}
              <a
                href={pathname ? switchPath(pathname, other) : paths[other].home}
                hrefLang={other}
                className="rounded-full border border-line px-3 py-2 font-mono text-xs hover:border-accent"
              >
                <span className="sr-only">{t.language.label} </span>
                {t.language.short}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}

/** `ask`: "Bana sor" asistanı açıksa arama düğmesi bunu da söyler. */
export function MobileMenu({ locale, ask }: { locale: Locale; ask: boolean }) {
  return <Panel locale={locale} pathname={usePathname()} ask={ask} />;
}

export function MobileMenuFallback({ locale, ask }: { locale: Locale; ask: boolean }) {
  return <Panel locale={locale} pathname="" ask={ask} />;
}
