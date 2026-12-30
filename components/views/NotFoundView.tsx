import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Bolum, satirBaglantisi } from "@/components/ui/Bolum";
import { Cizim404 } from "@/components/ui/Cizim";
import { PageHead } from "@/components/ui/PageHead";
import { Sayfa } from "@/components/ui/Sayfa";
import { SearchButton } from "@/components/ui/SearchButton";
import { GERI, ILERI } from "@/lib/gecis";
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
    { href: p.services, label: t.nav.services },
    { href: p.blog, label: t.nav.blog },
    { href: p.about, label: t.nav.about },
    { href: p.section("iletisim"), label: t.nav.contact },
  ];

  return (
    <Sayfa>
      <div className="satir overflow-x-clip">
        <Cizim404 />
      </div>
      <PageHead locale={locale} title={t.notFound.title} lead={t.notFound.lead}>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link href={p.home} transitionTypes={GERI} className="dugme dugme-dolu">
            {t.notFound.home}
          </Link>
          <SearchButton label={features.assistant() ? t.menu.searchAsk : t.menu.search} />
          {english && (
            <a href="/en" lang="en" hrefLang="en" className="dugme">
              English home page
            </a>
          )}
        </div>
      </PageHead>

      <nav aria-label={t.notFound.suggested}>
        <Bolum id="oneriler" title={t.notFound.suggested}>
          <ul>
            {suggestions.map((link) => (
              <li key={link.href} className="satir">
                <Link href={link.href} transitionTypes={link.href.includes("#") ? GERI : ILERI} className="ic flex items-center justify-between py-3 font-[550] hover:bg-surface">
                  {link.label} <ArrowRight className="size-4 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </Bolum>
      </nav>
      <Bolum id="son-yazilar" title={t.blog.homeTitle}>
        <ul>
          {getPosts(locale)
            .slice(0, 2)
            .map((post) => (
              <li key={post.slug} className="satir">
                <Link href={p.post(post.slug)} transitionTypes={ILERI} className={satirBaglantisi}>
                  {post.title}
                </Link>
              </li>
            ))}
        </ul>
      </Bolum>
    </Sayfa>
  );
}
