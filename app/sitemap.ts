import type { MetadataRoute } from "next";
import { profile } from "@/lib/data/profile";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projeler", "/hakkimda", ...getProjects().map((project) => `/projeler/${project.slug}`)];
  return paths.map((path) => ({ url: `${profile.siteUrl}${path}` }));
}
