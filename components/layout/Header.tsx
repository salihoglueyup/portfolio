import Link from "next/link";
import { Suspense } from "react";
import { LanguageSwitch, LanguageSwitchFallback, NavLinks, NavLinksFallback } from "@/components/layout/NavLinks";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { MobileMenu, MobileMenuFallback } from "@/components/layout/MobileMenu";
import { CommandMenu } from "@/components/ui/CommandMenu";
import { Monogram } from "@/components/ui/Monogram";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { CommandItem } from "@/lib/command";
import { servicesByLocale } from "@/lib/data/services";
import { features } from "@/lib/server/env";
import { getPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";
import { label, ui } from "@/lib/ui";

/** Hızlı geçiş menüsünün öğeleri; build sırasında içerikten üretilir. */
function commandItems(locale: Locale): CommandItem[] {
  const t = ui[locale];
  const c = t.command;
  const p = paths[locale];
  return [
    { group: c.pages, label: c.home, href: p.home },
    { group: c.pages, label: t.nav.projects, href: p.projects },
    { group: c.pages, label: t.blog.title, href: p.blog },
    { group: c.pages, label: t.nav.about, href: p.about },
    { group: c.pages, label: c.resume, href: p.resume },
    { group: c.pages, label: t.servicesPage.title, href: p.services },
    { group: c.pages, label: t.tools.title, href: p.tools, hint: "hesaplayıcı calculator bellek memory otomasyon automation" },
    { group: c.pages, label: t.nav.process, href: p.section("surec") },
    { group: c.pages, label: t.nav.contact, href: p.section("iletisim") },
    ...servicesByLocale[locale].map((s) => ({ group: c.services, label: s.title, href: p.service(s.slug) })),
    ...getProjects(locale).map((pr) => ({
      group: c.projects,
      label: pr.title,
      hint: [...pr.tags.map((tag) => label(locale, tag)), ...pr.stack].join(" "),
      href: p.project(pr.slug),
    })),
    ...getPosts(locale).map((post) => ({ group: c.posts, label: post.title, href: p.post(post.slug) })),
    { group: c.actions, label: c.language, action: "language" },
    { group: c.actions, label: c.theme, action: "theme" },
  ];
}

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-6 px-5 py-3">
        <Link href={paths[locale].home} className="flex items-center gap-2.5 text-sm font-medium tracking-tight">
          <Monogram className="size-7 shrink-0" />
          {profiles[locale].name}
        </Link>
        <nav
          aria-label={ui[locale].nav.label}
          className="hidden gap-5 text-sm text-fg/85 lg:flex"
        >
          <Suspense fallback={<NavLinksFallback locale={locale} />}>
            <NavLinks locale={locale} />
          </Suspense>
        </nav>
        <div className="flex items-center gap-2">
          <CommandMenu
            locale={locale}
            items={commandItems(locale)}
            ask={features.assistant() ? { site: profiles[locale].siteUrl, email: profiles[locale].email } : undefined}
          />
          {/* Geniş ekran altında tema, dil ve iletişim telefon menüsünde */}
          <ThemeToggle locale={locale} className="max-lg:hidden" />
          <span className="max-lg:hidden">
            <Suspense fallback={<LanguageSwitchFallback locale={locale} />}>
              <LanguageSwitch locale={locale} />
            </Suspense>
          </span>
          <Link
            href={paths[locale].section("iletisim")}
            className="rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:bg-accent max-lg:hidden"
          >
            {ui[locale].nav.contact}
          </Link>
          <Suspense fallback={<MobileMenuFallback locale={locale} ask={features.assistant()} />}>
            <MobileMenu locale={locale} ask={features.assistant()} />
          </Suspense>
        </div>
      </div>
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-px bg-accent" />
    </header>
  );
}
