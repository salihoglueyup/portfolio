import Link from "next/link";
import { Suspense } from "react";
import { LanguageSwitch, LanguageSwitchFallback } from "@/components/layout/NavLinks";
import { Monogram } from "@/components/ui/Monogram";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

const heading = "font-mono text-xs uppercase tracking-[0.15em] text-accent";

export function Footer({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];
  const p = paths[locale];
  const sections = [
    { href: p.section("hizmetler"), label: t.nav.services },
    { href: p.projects, label: t.nav.projects },
    { href: p.section("surec"), label: t.nav.process },
    { href: p.blog, label: t.nav.blog },
    { href: p.about, label: t.nav.about },
    { href: p.tools, label: t.tools.title },
    { href: p.resume, label: t.command.resume },
  ];
  const contacts = [
    { href: `mailto:${profile.email}`, label: t.footer.email },
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
  ];
  // Makineler ve takip için: RSS akışı ve yapay zekâ araçları için düz metin
  const feeds = [
    { href: p.rss, label: "RSS" },
    { href: locale === "en" ? "/en/llms.txt" : "/llms.txt", label: "llms.txt" },
  ];

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr_1fr]">
        <div>
          <Link href={p.home} className="flex items-center gap-3">
            <Monogram className="size-10 shrink-0" />
            <span className="font-medium">{profile.name}</span>
          </Link>
          <p className="mt-4 text-sm text-muted">{profile.title}</p>
          <p className="mt-1 text-sm text-muted">{profile.location}</p>
        </div>
        <nav aria-label={t.footer.label}>
          <p className={heading}>{t.footer.sections}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {sections.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-fg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={heading}>{t.blog.homeTitle.replace(".", "")}</p>
          <ul className="mt-4 space-y-3 text-sm">
            {getPosts(locale)
              .slice(0, 3)
              .map((post) => (
                <li key={post.slug}>
                  <Link href={p.post(post.slug)} className="leading-snug text-muted hover:text-fg">
                    {post.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <p className={heading}>{t.footer.contact}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {contacts.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex gap-4 font-mono text-xs text-muted">
            {feeds.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="underline underline-offset-4 hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-muted">
          <p>© {profile.name}</p>
          <div className="flex items-center gap-3">
            <span>{t.footer.language}</span>
            <Suspense fallback={<LanguageSwitchFallback locale={locale} />}>
              <LanguageSwitch locale={locale} />
            </Suspense>
          </div>
        </div>
      </div>
    </footer>
  );
}
