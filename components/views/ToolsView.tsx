import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BellekHesap } from "@/components/lab/BellekHesap";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { PageHead } from "@/components/ui/PageHead";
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
    <main className="sayfa pb-24 pt-12">
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].tools]]} title={t.title} lead={t.lead} />
      <div className="mt-12 grid grid-cols-1 items-start gap-x-8 gap-y-14 xl:grid-cols-2">
      {TOOLS.map(({ id, post: slug, Tool }) => {
        const post = posts.find((p) => p.slug === slug);
        return (
          <section key={id} id={id} className="min-w-0">
            <Tool locale={locale} />
            {post && (
              <Link
                href={paths[locale].post(post.slug)}
                className="mt-4 inline-block py-1 text-accent underline underline-offset-4 hover:text-fg"
              >
                {t.related}: {post.title} <ArrowRight className="inline size-4" />
              </Link>
            )}
          </section>
        );
      })}
      </div>
    </main>
  );
}
