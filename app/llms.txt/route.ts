import { profile } from "@/lib/data/profile";
import { services } from "@/lib/data/services";
import { getProjects } from "@/lib/projects";

/** Sitenin yapay zekâ araçları için düz metin özeti; içerik dosyalarından üretilir. */
export function GET() {
  const text = [
    `# ${profile.name}`,
    "",
    `> ${profile.title}. ${profile.intro}`,
    "",
    "## Hizmetler",
    ...services.map((service) => `- ${service.title}: ${service.description}`),
    "",
    "## Projeler",
    ...getProjects().map((p) => `- [${p.title}](${profile.siteUrl}/projeler/${p.slug}): ${p.summary}`),
    "",
    "## İletişim",
    `- E-posta: ${profile.email}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
