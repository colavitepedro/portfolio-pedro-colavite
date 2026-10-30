import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const base = siteUrl.replace(/\/$/, "");
  return [
    { path: "", priority: 1 },
    { path: "/projetos", priority: 0.8 },
    { path: "/projetos/hermes", priority: 0.8 },
    { path: "/en", priority: 0.9 },
    { path: "/en/projects", priority: 0.8 },
    { path: "/en/projects/hermes", priority: 0.8 },
  ].map(({ path, priority }) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  }));
}
