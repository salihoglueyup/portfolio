import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectShowcase } from "@/components/ui/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjects } from "@/lib/projects";

export function Projects() {
  const projects = getProjects();
  const featured = projects.filter((project) => project.featured);

  return (
    <section id="projeler" className="section-glow mx-auto max-w-6xl px-5 py-24">
      <SectionHeading label="Öne çıkan projeler" title="Parçaları birbirine bağlayan işler." />
      <div className="space-y-20">
        {featured.map((project, i) => (
          <ProjectShowcase key={project.slug} project={project} flip={i % 2 === 1} />
        ))}
      </div>
      <div className="mt-16 text-center">
        <Link
          href="/projeler"
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm hover:border-accent"
        >
          Tüm projeler ({projects.length}) <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
