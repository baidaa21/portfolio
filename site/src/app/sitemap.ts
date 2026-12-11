import type { MetadataRoute } from "next";
import { projects, site } from "@/content/site";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "monthly", priority: 1, images: [abs(site.portrait)] },
    { url: `${site.url}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.7,
      // cover first, then every still image from the case study
      images: [p.image, ...(p.gallery ?? []), ...(p.posts ?? [])]
        .map((m) => (typeof m === "string" ? m : m && !m.video ? m.src : undefined))
        .filter((x): x is string => !!x)
        .map(abs),
    })),
  ];
}
