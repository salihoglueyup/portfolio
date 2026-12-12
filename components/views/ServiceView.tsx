import Link from "next/link";
import { ArrowLeft, Check, Mail } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { processByLocale } from "@/lib/data/process";
import { paths, type Locale } from "@/lib/i18n";
import { serviceGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { postsForService } from "@/lib/related";
import type { Service } from "@/lib/types";
import { ui } from "@/lib/ui";

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-medium tracking-tight">{title}</h2>
      <ul className="mt-4 space-y-3 leading-relaxed text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-1 size-4 shrink-0 text-accent" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceView({ locale, service }: { locale: Locale; service: Service }) {
  const t = ui[locale].service;
  const related = getProjects(locale)
    .filter((project) => project.tags.includes(service.tag))
    .slice(0, 2);
  const posts = postsForService(locale, service);

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={serviceGraph(locale, service)} />
      <Link href={paths[locale].section("hizmetler")} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> {t.back}
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">{service.title}</p>
      <h1 className="mt-3 text-balance text-4xl font-medium tracking-tight sm:text-5xl">{service.question}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{service.description}</p>

      <List title={t.signs} items={service.signs} />
      <List title={t.scope} items={service.scope} />
      <List title={t.needs} items={service.needs} />

      <section className="mt-12">
        <h2 className="text-xl font-medium tracking-tight">{t.process}</h2>
        <ol className="mt-4 space-y-3">
          {processByLocale[locale].map((step, i) => (
            <li key={step.title} className="flex gap-4 leading-relaxed text-muted">
              <span className="font-mono text-sm text-accent">0{i + 1}</span>
              <span>
                <span className="font-medium text-fg">{step.title}.</span> {step.description}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-medium tracking-tight">{t.related}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((project) => (
              <ProjectCard key={project.slug} locale={locale} project={project} />
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-medium tracking-tight">{t.posts}</h2>
          <ul className="mt-4 space-y-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={paths[locale].post(post.slug)} className="text-muted hover:text-accent">
                  {post.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">{t.cta}</p>
        <Link
          href={paths[locale].section("iletisim")}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          <Mail className="size-4" /> {ui[locale].hero.contact}
        </Link>
      </div>
    </main>
  );
}
