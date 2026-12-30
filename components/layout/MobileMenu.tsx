"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { FileText, Menu, Search, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { openCommandMenu } from "@/lib/events";
import { menuYonu } from "@/lib/gecis";
import { paths, switchPath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Telefondaki yan menü: sayfalar, iletişim, arama, tema ve dil. */
function Panel({ locale, pathname, ask }: { locale: Locale; pathname: string; ask: boolean }) {
  const t = ui[locale];
  const p = paths[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const other: Locale = locale === "tr" ? "en" : "tr";
  const close = () => dialog.current?.close();

  const links = [
    { href: p.home, label: t.command.home },
    { href: p.projects, label: t.nav.projects },
    { href: p.services, label: t.nav.services },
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
        className="grid size-9 place-items-center text-fg hover:text-accent md:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-label={t.nav.label}
        onClick={(event) => event.target === dialog.current && close()}
        className="acilir-pencere yan-menu m-0 ml-auto h-dvh [--gelis:100%_0] max-h-none w-[min(22rem,100vw)] max-w-none border-l border-line bg-bg p-0 text-fg backdrop:bg-bg/70"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-14 items-center justify-between border-b border-line px-4">
            <span className="bilgi">{t.menu.title}</span>
            <button
              type="button"
              autoFocus
              onClick={close}
              aria-label={t.menu.close}
              className="grid size-9 place-items-center hover:text-accent"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={t.nav.label}>
            <ul>
              {links.map((link) => {
                const active = !link.href.includes("#") && (pathname === link.href || (link.href !== p.home && pathname.startsWith(`${link.href}/`)));
                return (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      transitionTypes={menuYonu(pathname, link.href, locale)}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="block px-4 py-3 font-[550] hover:bg-surface aria-[current=page]:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto grid gap-2.5 p-4 pt-8">
            <Link
              href={p.section("iletisim")}
              transitionTypes={menuYonu(pathname, p.home, locale)}
              onClick={close}
              className="dugme dugme-dolu justify-center"
            >
              {t.nav.contact}
            </Link>
            <Link
              href={p.resume}
              transitionTypes={menuYonu(pathname, p.resume, locale)}
              onClick={close}
              className="dugme justify-center"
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
                className="dugme flex-1 justify-center"
              >
                <Search className="size-4" aria-hidden="true" /> {ask ? t.menu.searchAsk : t.menu.search}
              </button>
              <ThemeToggle locale={locale} />
              {/* Diller ayrı kök düzenler olduğu için tam sayfa yüklenir. */}
              <a
                href={pathname ? switchPath(pathname, other) : paths[other].home}
                hrefLang={other}
                className="bilgi grid min-h-9 min-w-9 place-items-center hover:text-fg"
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
