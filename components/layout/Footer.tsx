import { Suspense } from "react";
import { AltMenu, AltMenuFallback, LanguageSwitch, LanguageSwitchFallback } from "@/components/layout/NavLinks";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const link = "inline-block py-1 hover:text-fg";

export function Footer({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];
  const p = paths[locale];
  // GitHub, LinkedIn ve e-posta; ardından takip için RSS ve yapay zekâ araçları için düz metin
  const others = [
    { href: `mailto:${profile.email}`, label: t.footer.email },
    { href: profile.linkedin, label: "LinkedIn", external: true },
    { href: profile.github, label: "GitHub", external: true },
    { href: p.rss, label: "RSS" },
    { href: locale === "en" ? "/en/llms.txt" : "/llms.txt", label: "llms.txt" },
  ];

  return (
    <footer className="cerceveli text-[0.9375rem] text-muted">
      <div aria-hidden="true" className="bant" />
      <div className="satir">
        <nav aria-label={t.footer.label} className="ic py-4">
          <Suspense fallback={<AltMenuFallback locale={locale} />}>
            <AltMenu locale={locale} />
          </Suspense>
          <ul className="flex flex-wrap gap-x-5">
            {others.map(({ href, label, external }) => (
              <li key={label}>
                <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="px-(--kenar)">
        <div className="ic flex flex-wrap items-center justify-between gap-x-5 py-3 text-sm">
          <p>
            © {profile.name}, {profile.location}
          </p>
          <p className="flex items-center">
            {t.footer.language}
            <Suspense fallback={<LanguageSwitchFallback locale={locale} />}>
              <LanguageSwitch locale={locale} />
            </Suspense>
          </p>
        </div>
      </div>
    </footer>
  );
}
