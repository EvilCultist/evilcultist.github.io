import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/paths";

export const dynamic = "force-static";

const siteDate = new Date("2026-10-25T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/projects/", "/blog/", "/about/", "/contact/"].map(
    (route) => ({
      url: absoluteUrl(route),
      lastModified: siteDate,
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    }),
  );

  const projectRoutes = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}/`),
    lastModified: siteDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const postRoutes = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}/`),
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...postRoutes];
}
