import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectList } from "@/components/ui/ProjectList";
import { projectListGraph } from "@/lib/jsonld";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Projeler",
  "Yapay zekâ, otomasyon, web ve güvenlik alanlarındaki projelerim.",
  "/projeler",
);

export default function ProjectsPage() {
  return (
    <main className="section-glow mx-auto max-w-6xl px-5 py-16">
      <JsonLd data={projectListGraph(getProjects())} />
      <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">Projeler</h1>
      <p className="mb-8 mt-4 max-w-xl text-lg text-muted">
        Her birinde hangi sorunla başladığımı ve ne yaptığımı anlatıyorum.
      </p>
      <ProjectList projects={getProjects()} />
    </main>
  );
}
