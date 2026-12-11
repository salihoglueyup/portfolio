import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Mail } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { processSteps } from "@/lib/data/process";
import { services } from "@/lib/data/services";
import { serviceGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findService = (slug: string) => services.find((service) => service.slug === slug);

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  return service ? pageMetadata(service.title, service.description, `/hizmetler/${service.slug}`) : {};
}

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

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const related = getProjects()
    .filter((project) => project.tags.includes(service.tag))
    .slice(0, 2);

  return (
    <main className="section-glow mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={serviceGraph(service)} />
      <Link href="/#hizmetler" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> Hizmetler
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">{service.title}</p>
      <h1 className="mt-3 text-balance text-4xl font-medium tracking-tight sm:text-5xl">{service.question}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{service.description}</p>

      <List title="Ne zaman işinize yarar" items={service.signs} />
      <List title="Neler yapıyorum" items={service.scope} />
      <List title="Başlamak için sizden gerekenler" items={service.needs} />

      <section className="mt-12">
        <h2 className="text-xl font-medium tracking-tight">Nasıl ilerliyoruz</h2>
        <ol className="mt-4 space-y-3">
          {processSteps.map((step, i) => (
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
          <h2 className="text-xl font-medium tracking-tight">İlgili çalışmalar</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">Durumunuz bunlara benziyorsa birkaç cümleyle anlatın.</p>
        <Link
          href="/#iletisim"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          <Mail className="size-4" /> İletişime geç
        </Link>
      </div>
    </main>
  );
}
