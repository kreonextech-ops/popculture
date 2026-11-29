import type { MetadataRoute } from "next";
import { PRODUCTS, COMBOS } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/shop"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/build-a-box"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: absoluteUrl("/about"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/contact"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/shipping-policy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/refund-policy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];

  const seenSlugs = new Set<string>();
  const productRoutes: MetadataRoute.Sitemap = [];

  for (const item of [...Object.values(PRODUCTS), ...Object.values(COMBOS)]) {
    if (!item.slug || seenSlugs.has(item.slug)) continue;
    seenSlugs.add(item.slug);
    productRoutes.push({
      url: absoluteUrl(`/product/${item.slug}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  return [...staticRoutes, ...productRoutes];
}
