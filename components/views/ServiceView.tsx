import { Check } from "lucide-react";
import { OtomasyonHesap } from "@/components/lab/OtomasyonHesap";
import { ContactForm } from "@/components/sections/ContactForm";
import { Process } from "@/components/sections/Process";
import { Bolum, Satir } from "@/components/ui/Bolum";
import { HizmetIzgarasi } from "@/components/ui/HizmetIzgarasi";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHead } from "@/components/ui/PageHead";
import { ProjeSatirlari } from "@/components/ui/ProjeSatirlari";
import { RelatedLinks } from "@/components/ui/RelatedLinks";
import { serviceIcon } from "@/components/ui/Simge";
import { profile } from "@/lib/data/profile";
import { servicesByLocale } from "@/lib/data/services";
import { paths, type Locale } from "@/lib/i18n";
import { faqGraph, serviceGraph } from "@/lib/jsonld";
import { getProjects, projectLine } from "@/lib/projects";
import { contactFormId, postsForService } from "@/lib/related";
import { faqItems, serviceFaq } from "@/lib/serviceFaq";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="mt-1 size-4 shrink-0 text-accent" />
          <span className="min-w-0 wrap-anywhere">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServiceView({ locale, service }: { locale: Locale; service: Service }) {
  const t = ui[locale].service;
  // Hizmeti en iyi gösteren proje başta, ardından aynı etiketi taşıyanlar
  const projects = getProjects(locale);
  const related = [
    ...projects.filter((p) => p.slug === service.example),
    ...projects.filter((p) => p.slug !== service.example && p.tags.includes(service.tag)),
  ].slice(0, 2);
  const posts = postsForService(locale, service);
  const faq = serviceFaq(locale, service);

  return (
    <main>
      <JsonLd data={serviceGraph(locale, service)} />
      <JsonLd data={faqGraph(faqItems(faq))} />
      <PageHead
        locale={locale}
        crumbs={[
          [ui[locale].servicesPage.title, paths[locale].services],
          [service.title, paths[locale].service(service.slug)],
        ]}
        icon={serviceIcon(service.id)}
        kicker={service.title}
        title={service.question}
        lead={service.description}
        long
      />

      <Bolum id="ne-zaman" title={faq.signs.question}>
        <Satir>
          <Checks items={faq.signs.items} />
        </Satir>
      </Bolum>
      <Bolum id="kapsam" title={faq.scope.question}>
        <Satir>
          <Checks items={faq.scope.items} />
        </Satir>
      </Bolum>
      <Process locale={locale} title={faq.process.question} />

      {service.id === "automation" && (
        <>
          <div aria-hidden="true" className="bant" />
          <Satir>
            <OtomasyonHesap locale={locale} />
          </Satir>
        </>
      )}

      {related.length > 0 && (
        <Bolum id="ilgili-calismalar" title={t.related}>
          <ProjeSatirlari locale={locale} projects={related.map((project) => projectLine(locale, project))} />
        </Bolum>
      )}
      <RelatedLinks id="ilgili-yazilar" title={t.posts} links={posts.map((post) => ({ href: paths[locale].post(post.slug), text: post.title }))} />

      {/* Ne gerektiği, yazmaya başlanan yerin hemen üstünde durur. */}
      <Bolum id="yaz" title={t.cta}>
        <Satir>
          <h3 className="mb-3 font-semibold">{faq.needs.question}</h3>
          <Checks items={faq.needs.items} />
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

      {/* Yanlış konuya düşen ziyaretçi öbür hizmetlere buradan geçer. */}
      <nav aria-label={t.others}>
        <Bolum id="diger-konular" title={t.others}>
          <HizmetIzgarasi locale={locale} services={servicesByLocale[locale].filter((s) => s.id !== service.id)} />
        </Bolum>
      </nav>
    </main>
  );
}
