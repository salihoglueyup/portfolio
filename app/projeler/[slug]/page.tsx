import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { projectGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

// Sayfalar build sırasında üretiliyor; URL okuması için ara yükleme ekranı gerekmiyor.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const months = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

function formatMonth(value: string) {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1] ?? ""} ${year}`.trim();
}

const findProject = (slug: string) => getProjects().find((project) => project.slug === slug);

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const path = `/projeler/${project.slug}`;
  return pageMetadata(project.title, project.summary, path, `${path}/opengraph-image`);
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { default: Content } = await import(`@/content/projeler/${project.slug}.mdx`);

  const facts = [
    ["Rolüm", project.role],
    ["Tarih", project.start && `${formatMonth(project.start)} – ${project.end ? formatMonth(project.end) : "devam ediyor"}`],
    ["Tür", project.type],
    ["Durum", project.status],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  const links = [
    { href: project.liveUrl, label: "Canlı hâlini aç" },
    { href: project.repoUrl, label: "Kaynak kodu" },
  ].filter((link) => link.href);

  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={projectGraph(project)} />
      <Link href="/projeler" className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft className="size-4" /> Tüm projeler
      </Link>
      <p className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-accent">{project.tags.join(" · ")}</p>
      <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">{project.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>

      {facts.length > 0 && (
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-line py-5">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-[11px] text-muted">{label}</dt>
              <dd className="mt-1 text-sm first-letter:uppercase">{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-10">
        <ProjectVisual project={project} priority />
      </div>

      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Teknolojiler">
        {project.stack.map((item) => (
          <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
            {item}
          </li>
        ))}
      </ul>

      <article>
        <Content />
      </article>

      {links.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
            >
              {link.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-line pt-8">
        <p className="text-muted">Benzer bir ihtiyacınız mı var?</p>
        <Link
          href="/#iletisim"
          className="mt-4 inline-block rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg hover:bg-accent"
        >
          İletişime geç
        </Link>
      </div>
    </main>
  );
}
