import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Lantern, PageHead } from "@/components/ui/PageHead";
import { SearchButton } from "@/components/ui/SearchButton";
import { fener } from "@/lib/data/fenerler";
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
    { href: p.services, label: t.nav.services },
    { href: p.about, label: t.nav.about },
    { href: p.section("iletisim"), label: t.nav.contact },
  ];

  return (
    <main className="sayfa pb-24 pt-8">
      {/* Yolunu kaybedene deniz feneri: "Bu site" projesinin feneriyle aynı görsel */}
      <PageHead locale={locale} kicker="404" title={t.notFound.title} lead={t.notFound.lead} picture={<Lantern src={fener("portfolyo")} />}>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={p.home} className="rounded-full bg-accent px-6 py-3 font-semibold text-bg hover:bg-fg">
          {t.notFound.home}
        </Link>
        <SearchButton label={features.assistant() ? t.menu.searchAsk : t.menu.search} />
      </div>
      </PageHead>

      <div className="mt-14 grid gap-x-16 gap-y-10 border-t border-line pt-10 sm:grid-cols-2">
        <nav aria-label={t.notFound.suggested}>
          <p className="font-baslik text-2xl">{t.notFound.suggested}</p>
          <ul className="mt-4">
            {suggestions.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="group flex items-center justify-between py-2 text-lg hover:text-accent">
                  {link.label}
                  <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-baslik text-2xl">{t.blog.homeTitle.replace(".", "")}</p>
          <ul className="mt-4 space-y-4">
            {getPosts(locale)
              .slice(0, 2)
              .map((post) => (
                <li key={post.slug}>
                  <Link href={p.post(post.slug)} className="block text-lg leading-snug hover:text-accent">
                    {post.title}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>

      {english && (
        <p className="mt-14 border-t border-line pt-6 text-muted">
          <a href="/en" lang="en" hrefLang="en" className="text-accent underline underline-offset-4">
            English home page
          </a>
        </p>
      )}
    </main>
  );
}
