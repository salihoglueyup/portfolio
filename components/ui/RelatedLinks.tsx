import Link from "next/link";

/** Başlıklı kısa bağlantı listesi (ilgili yazılar, ilgili hizmetler). Liste boşsa hiç görünmez. */
export function RelatedLinks({ title, links }: { title: string; links: { href: string; text: string }[] }) {
  if (!links.length) return null;
  return (
    <section>
      <h2 className="text-2xl">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block py-1 underline decoration-fg/40 underline-offset-4 hover:text-accent hover:decoration-accent">
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
