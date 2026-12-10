import Link from "next/link";
import { profile } from "@/lib/data/profile";

const sections = [
  { href: "/#hizmetler", label: "Hizmetler" },
  { href: "/#projeler", label: "Projeler" },
  { href: "/#surec", label: "Nasıl çalışırım" },
  { href: "/#hakkimda", label: "Hakkımda" },
];

const contacts = [
  { href: `mailto:${profile.email}`, label: "E-posta" },
  { href: profile.linkedin, label: "LinkedIn" },
  { href: profile.github, label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-medium">{profile.name}</p>
          <p className="mt-2 text-sm text-muted">{profile.title}</p>
          <p className="mt-1 text-sm text-muted">{profile.location}</p>
        </div>
        <nav aria-label="Alt menü">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">Bölümler</p>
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
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">İletişim</p>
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
