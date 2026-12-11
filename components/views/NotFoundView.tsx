import Link from "next/link";
import { paths, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <main className="mx-auto flex min-h-[60svh] max-w-xl flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-medium tracking-tight">{ui[locale].notFound.title}</h1>
      <Link
        href={paths[locale].home}
        className="mt-6 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
      >
        {ui[locale].notFound.home}
      </Link>
    </main>
  );
}
