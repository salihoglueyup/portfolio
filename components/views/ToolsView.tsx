import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BellekHesap } from "@/components/lab/BellekHesap";
import { IlkIs } from "@/components/lab/IlkIs";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { Sayfa } from "@/components/ui/Sayfa";
import { SayfaIzi } from "@/components/ui/SayfaIzi";
import { GERI } from "@/lib/gecis";
import { paths, type Locale } from "@/lib/i18n";
import { toolsGraph } from "@/lib/jsonld";
import { getPosts } from "@/lib/posts";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import { ui } from "@/lib/ui";

// Her araç ilgili yazıya bağlanır (yazı yoksa bağlantı gösterilmez).
const TOOLS = [
  { id: "otomasyon", post: "kucuk-isletmede-otomasyon", Tool: OtomasyonHesap },
  { id: "ilkIs", post: "kucuk-isletmede-otomasyon", Tool: IlkIs },
  { id: "bellek", post: "yerelde-yapay-zeka-donanimi", Tool: BellekHesap },
] as const;

export function ToolsView({ locale }: { locale: Locale }) {
  const t = ui[locale].tools;
  const posts = getPosts(locale);

  return (
    <Sayfa>
      <SayfaIzi />
      <JsonLd data={toolsGraph(locale)} />
      <PageHead locale={locale} crumbs={[[t.title, paths[locale].tools]]} title={t.title} lead={t.lead} />
      {TOOLS.map(({ id, post: slug, Tool }) => {
        const post = posts.find((p) => p.slug === slug);
        return (
          <Bolum key={id} id={id} title={TOOL_TITLES[id][locale]}>
            <Satir>
              <Tool locale={locale} duz />
              {post && (
                <Link href={paths[locale].post(post.slug)} transitionTypes={GERI} className="mt-6 inline-block max-w-full py-1 text-accent underline underline-offset-4 hover:text-fg">
                  {t.related}: {post.title} <ArrowRight className="inline size-4" />
                </Link>
              )}
            </Satir>
          </Bolum>
        );
      })}
    </Sayfa>
  );
}
