import Link from "next/link";
import { profiles } from "@/lib/data/profile";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function Footer({ locale }: { locale: Locale }) {
  const profile = profiles[locale];
  const t = ui[locale];
  const sections = [
    { href: paths[locale].section("hizmetler"), label: t.nav.services },
    { href: paths[locale].projects, label: t.nav.projects },
    { href: paths[locale].section("surec"), label: t.nav.process },
    { href: paths[locale].blog, label: t.nav.blog },
    { href: paths[locale].about, label: t.nav.about },
  ];
  const contacts = [
    { href: `mailto:${profile.email}`, label: t.footer.email },
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
  ];

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-medium">{profile.name}</p>
          <p className="mt-2 text-sm text-muted">{profile.title}</p>
          <p className="mt-1 text-sm text-muted">{profile.location}</p>
        </div>
        <nav aria-label={t.footer.label}>
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.footer.sections}</p>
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
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">{t.footer.contact}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {contacts.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
