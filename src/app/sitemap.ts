import type { MetadataRoute } from "next";
import { phones, popularComparisons } from "@/data/phones";
import { laptops } from "@/data/laptops";
import { blogPosts } from "@/data/blog";

const BASE_URL = "https://techcompare.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { url: BASE_URL, lastModified: new Date(), priority: 1 },
    { url: `${BASE_URL}/smartphones`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/laptops`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/ai-tools`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/best-phones-under-30000`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/best-phones-under-50000`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/best-laptops-for-students`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/best-laptops-for-gaming`, lastModified: new Date(), priority: 0.8 },
  ];

  const phoneRoutes = phones.map((p) => ({
    url: `${BASE_URL}/smartphones/${p.id}`,
    lastModified: new Date(),
    priority: 0.7,
  }));

  const laptopRoutes = laptops.map((l) => ({
    url: `${BASE_URL}/laptops/${l.id}`,
    lastModified: new Date(),
    priority: 0.7,
  }));

  const compareRoutes = popularComparisons.map((c) => ({
    url: `${BASE_URL}/compare/${c.slug}`,
    lastModified: new Date(),
    priority: 0.75,
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${BASE_URL}/blog/${b.slug}`,
    lastModified: new Date(),
    priority: 0.7,
  }));

  return [...staticRoutes, ...phoneRoutes, ...laptopRoutes, ...compareRoutes, ...blogRoutes];
}
