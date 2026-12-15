import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SearchButton } from "@/components/ui/SearchButton";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { features } from "@/lib/server/env";
import { ui } from "@/lib/ui";

/** 404: arama, önerilen sayfalar ve son yazılar. `english` ortak 404'te İngilizce sitenin bağlantısını ekler. */
export function NotFoundView({ locale, english }: { locale: Locale; english?: boolean }) {
  const t = ui[locale];
  const p = paths[locale];
  const suggestions = [
    { href: p.projects, label: t.nav.projects },
    { href: p.blog, label: t.nav.blog },
    { href: p.section("hizmetler"), label: t.nav.services },
    { href: p.about, label: t.nav.about },
    { href: p.section("iletisim"), label: t.nav.contact },
  ];

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{t.notFound.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{t.notFound.lead}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={p.home} className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent">
          {t.notFound.home}
        </Link>
        <SearchButton label={features.assistant() ? t.menu.searchAsk : t.menu.search} />
      </div>

      <div className="mt-14 grid gap-10 sm:grid-cols-2">
        <nav aria-label={t.notFound.suggested}>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.notFound.suggested}</p>
          <ul className="mt-4 space-y-1">
            {suggestions.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="group flex items-center justify-between rounded-lg py-2 hover:text-accent">
                  {link.label}
                  <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.blog.homeTitle.replace(".", "")}</p>
          <ul className="mt-4 space-y-4">
            {getPosts(locale)
              .slice(0, 2)
              .map((post) => (
                <li key={post.slug}>
                  <Link href={p.post(post.slug)} className="block leading-snug hover:text-accent">
                    {post.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {english && (
        <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
          <a href="/en" lang="en" hrefLang="en" className="text-accent underline underline-offset-4">
            English home page
          </a>
        </p>
      )}
    </main>
  );
}
