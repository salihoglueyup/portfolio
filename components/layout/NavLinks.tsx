"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#hizmetler", label: "Hizmetler" },
  { href: "/projeler", label: "Projeler" },
  { href: "/#surec", label: "Nasıl çalışırım" },
  { href: "/hakkimda", label: "Hakkımda" },
];

function List({ pathname }: { pathname: string }) {
  return links.map((link) => {
    // Sayfa içi bağlantılar (#) "etkin sayfa" sayılmaz.
    const active = !link.href.includes("#") && (pathname === link.href || pathname.startsWith(`${link.href}/`));
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? "page" : undefined}
        className="whitespace-nowrap py-1 underline-offset-8 hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline"
      >
        {link.label}
      </Link>
    );
  });
}

export function NavLinks() {
  return <List pathname={usePathname()} />;
}

/** Adres henüz bilinmezken (ön üretim) gösterilen, işaretsiz menü. */
export function NavLinksFallback() {
  return <List pathname="" />;
}
