import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BellekHesap } from "@/components/lab/BellekHesap";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { paths, type Locale } from "@/lib/i18n";
import { getPosts } from "@/lib/posts";
import { ui } from "@/lib/ui";

// Her araç ilgili yazıya bağlanır (yazı yoksa bağlantı gösterilmez).
const TOOLS = [
  { id: "bellek", post: "yerelde-yapay-zeka-donanimi", Tool: BellekHesap },
  { id: "otomasyon", post: "kucuk-isletmede-otomasyon", Tool: OtomasyonHesap },
];

export function ToolsView({ locale }: { locale: Locale }) {
  const t = ui[locale].tools;
  const posts = getPosts(locale);

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <Breadcrumbs locale={locale} items={[[t.title, paths[locale].tools]]} />
      <h1 className="mt-8 text-4xl font-medium tracking-tight sm:text-5xl">{t.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.lead}</p>
      {TOOLS.map(({ id, post: slug, Tool }) => {
        const post = posts.find((p) => p.slug === slug);
        return (
          <section key={id} id={id} className="mt-14">
            <Tool locale={locale} />
            {post && (
              <Link
                href={paths[locale].post(post.slug)}
                className="mt-4 inline-flex items-center gap-2 text-sm text-accent hover:text-fg"
              >
                {t.related}: {post.title} <ArrowRight className="size-4" />
              </Link>
            )}
          </section>
        );
      })}
    </main>
  );
}
