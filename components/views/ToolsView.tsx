import { Fragment } from "react";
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
    <main>
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].tools]]} title={t.title} lead={t.lead} />
      {TOOLS.map(({ id, post: slug, Tool }) => {
        const post = posts.find((p) => p.slug === slug);
        return (
          <Fragment key={id}>
            <div aria-hidden="true" className="bant" />
          <section id={id} className="satir">
            <div className="ic py-6">
            <Tool locale={locale} />
            {post && (
              <Link
                href={paths[locale].post(post.slug)}
                className="mt-4 inline-block max-w-full py-1 text-accent underline underline-offset-4 hover:text-fg"
              >
                {t.related}: {post.title} <ArrowRight className="inline size-4" />
              </Link>
            )}
            </div>
          </section>
          </Fragment>
        );
      })}
    </main>
  );
}
