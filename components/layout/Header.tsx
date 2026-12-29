import Link from "next/link";
import { Suspense } from "react";
import { LanguageSwitch, LanguageSwitchFallback, NavLinks, NavLinksFallback } from "@/components/layout/NavLinks";
import { profiles } from "@/lib/data/profile";
import { GERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { MobileMenu, MobileMenuFallback } from "@/components/layout/MobileMenu";
import { CommandMenu } from "@/components/ui/CommandMenu";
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
      hint: [...new Set([...pr.tags.map((tag) => label(locale, tag)), ...pr.stack, ...pr.terms])].join(" "),
      href: p.project(pr.slug),
    })),
    ...getPosts(locale).map((post) => ({
      group: c.posts,
      label: post.title,
      hint: [...post.tags.map((tag) => label(locale, tag)), ...post.terms].join(" "),
      href: p.post(post.slug),
    })),
    { group: c.actions, label: c.language, action: "language" },
    { group: c.actions, label: c.theme, action: "theme" },
  ];
}

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="ust-menu satir cerceveli sticky! top-0 z-50 bg-bg">
      <div className="ic flex h-14 items-center gap-x-4">
        <Link href={paths[locale].home} transitionTypes={GERI} className="mr-auto py-1 text-[1.2rem] font-bold leading-none tracking-tight">
          EZS <span className="sr-only">{`${profiles[locale].name}, ${ui[locale].command.home}`}</span>
        </Link>
        <nav aria-label={ui[locale].nav.label} className="hidden gap-4 text-[0.9375rem] text-muted md:flex">
          <Suspense fallback={<NavLinksFallback locale={locale} />}>
            <NavLinks locale={locale} />
          </Suspense>
        </nav>
        {/* Son düğmenin iç boşluğu kadar dışarı taşar: simge ve yazı içerik kenarıyla hizalanır */}
        <div className="-mr-2 flex shrink-0 items-center gap-1">
          <CommandMenu
            locale={locale}
            items={commandItems(locale)}
            ask={features.assistant() ? { site: profiles[locale].siteUrl, email: profiles[locale].email } : undefined}
          />
          {/* Telefonda tema ve dil menünün içinde */}
          <ThemeToggle locale={locale} className="max-md:hidden" />
          <span className="max-md:hidden">
            <Suspense fallback={<LanguageSwitchFallback locale={locale} />}>
              <LanguageSwitch locale={locale} />
            </Suspense>
          </span>
          <Suspense fallback={<MobileMenuFallback locale={locale} ask={features.assistant()} />}>
            <MobileMenu locale={locale} ask={features.assistant()} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
