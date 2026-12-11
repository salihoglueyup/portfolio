import type { MetadataRoute } from "next";
import { profile } from "@/lib/data/profile";
import { services } from "@/lib/data/services";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projeler", "/hakkimda", ...services.map((s) => `/hizmetler/${s.slug}`), ...getProjects().map((project) => `/projeler/${project.slug}`)];
  return paths.map((path) => ({ url: `${profile.siteUrl}${path}` }));
}
