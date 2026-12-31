import { Check, Mail } from "lucide-react";
import { KaynakDemo } from "@/components/lab/gec";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { ContactForm } from "@/components/sections/ContactForm";
import { Process } from "@/components/sections/Process";
import { AcilirSatir } from "@/components/ui/AcilirSatir";
import { Akis } from "@/components/ui/Akis";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { HizmetIzgarasi } from "@/components/ui/HizmetIzgarasi";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { ProjeSatirlari } from "@/components/ui/ProjeSatirlari";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { Sayfa } from "@/components/ui/Sayfa";
import { Senaryo } from "@/components/ui/Senaryo";
import { serviceIcon } from "@/components/ui/Simge";
import { getDonem } from "@/lib/bugun";
import { clientFaq } from "@/lib/data/faq";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { paths, type Locale } from "@/lib/i18n";
import { faqGraph, serviceGraph } from "@/lib/jsonld";
import { getProjects, projectLine } from "@/lib/projects";
import { contactFormId, contactHref, postsForService } from "@/lib/related";
import { faqItems, serviceFaq } from "@/lib/serviceFaq";
import { TOOL_TITLES } from "@/lib/tools/basliklar";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

/** `kutu`: yapılanı değil, ziyaretçinin kendine soracağı ya da hazırlayacağı şeyi sayar; onay işareti yanıltır */
function Checks({ items, kutu }: { items: string[]; kutu?: boolean }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          {kutu ? (
            <span aria-hidden="true" className="mx-0.5 mt-1.5 size-3 shrink-0 border border-field" />
          ) : (
            <Check className="mt-1 size-4 shrink-0 text-accent" />
          )}
          <span className="min-w-0 wrap-anywhere">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export async function ServiceView({ locale, service }: { locale: Locale; service: Service }) {
  const t = ui[locale].service;
  // Hizmeti en iyi gösteren proje başta, sonra canlısı açılabilenler, sonra aynı etiketi taşıyan öbürleri
  const projects = getProjects(locale).filter((p) => p.slug === service.example || p.tags.includes(service.tag));
  const rank = (p: (typeof projects)[number]) => (p.slug === service.example ? 0 : p.liveUrl ? 1 : 2);
  const related = projects.toSorted((a, b) => rank(a) - rank(b)).slice(0, 3);
  const posts = postsForService(locale, service);
  const faq = serviceFaq(locale, service);
  const donem = await getDonem();
  const client = clientFaq(locale, donem);

  return (
    <Sayfa>
      <JsonLd data={serviceGraph(locale, service)} />
      <JsonLd data={faqGraph([...faqItems(faq), ...client])} />
      <PageHead
        locale={locale}
        crumbs={[
          [ui[locale].servicesPage.title, paths[locale].services],
          [service.title, paths[locale].service(service.slug)],
        ]}
        icon={serviceIcon(service.id)}
        gecis={`hizmet-${service.id}`}
        kicker={service.title}
        title={service.question}
        lead={service.description}
        long
      >
        <a href="#yaz" className="dugme dugme-dolu mt-4">
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </a>
      </PageHead>

      <div aria-hidden="true" className="bant" />
      <div className="satir">
        <div className="izgara md:grid-cols-2">
          {[
            { id: "ne-zaman", kutu: true, ...faq.signs },
            { id: "kapsam", kutu: false, ...faq.scope },
          ].map(({ id, kutu, question, items }) => (
            <section key={id} id={id} aria-labelledby={`${id}-baslik`} className="ic bg-bg py-5">
              <h2 id={`${id}-baslik`} className="mb-3.5 text-xl font-semibold leading-snug tracking-tight">
                {question}
              </h2>
              <Checks items={items} kutu={kutu} />
            </section>
          ))}
        </div>
      </div>
      <Bolum id="ornek-akis" title={t.flow}>
        <Satir>
          <p className="mb-4 text-muted">{ui[locale].scenario.single}</p>
          <Senaryo locale={locale} service={service} formHref={contactHref(locale, service)} />
        </Satir>
        <Satir className="py-5">
          <Akis proje={service.flow} locale={locale} />
        </Satir>
      </Bolum>
      <Process locale={locale} title={faq.process.question} />

      {service.id === "ai" && (
        <Bolum id="kaynak" title={TOOL_TITLES.kaynak[locale]}>
          <Satir className="py-5">
            <KaynakDemo locale={locale} duz />
          </Satir>
        </Bolum>
      )}

      {service.id === "automation" && (
        <Bolum id="hesap" title={TOOL_TITLES.otomasyon[locale]}>
          <Satir>
            <OtomasyonHesap locale={locale} duz />
          </Satir>
        </Bolum>
      )}

      {related.length > 0 && (
        <Bolum id="ilgili-calismalar" title={t.related}>
          <ProjeSatirlari locale={locale} projects={related.map((project) => projectLine(locale, project))} />
        </Bolum>
      )}

      <Bolum id="sorular" title={ui[locale].faq.title}>
        {client.map((item) => (
          <AcilirSatir key={item.question} title={item.question}>
            <p>{item.answer}</p>
          </AcilirSatir>
        ))}
      </Bolum>

      {/* Ne gerektiği, yazmaya başlanan yerin hemen üstünde durur. */}
      <Bolum id="yaz" title={donem === "askerde" ? t.ctaAskerde : t.cta}>
        <Satir>
          <h3 className="mb-3 font-semibold">{faq.needs.question}</h3>
          <Checks items={faq.needs.items} kutu />
          <p className="mt-3 text-[0.9375rem] text-muted">{t.needsNote}</p>
          <p className="mt-3 text-[0.9375rem] text-muted">
            {t.direct}:{" "}
            <a href={`mailto:${profile.email}`} className="wrap-anywhere text-accent underline underline-offset-4 hover:text-fg">
              {profile.email}
            </a>
          </p>
        </Satir>
        <Satir>
          <ContactForm locale={locale} id={contactFormId(service)} title={ui[locale].brief.titleHere} defaultService={service.title} />
        </Satir>
      </Bolum>

      <RelatedLinks id="ilgili-yazilar" title={t.posts} links={posts.map((post) => ({ href: paths[locale].post(post.slug), text: post.title }))} />

      {/* Yanlış konuya düşen ziyaretçi öbür hizmetlere buradan geçer. */}
      <nav aria-label={t.others}>
        <Bolum id="diger-konular" title={t.others} bant={!posts.length} kucuk>
          <HizmetIzgarasi locale={locale} services={servicesByLocale[locale].filter((s) => s.id !== service.id)} />
        </Bolum>
      </nav>
    </Sayfa>
  );
}
