import type { MetadataRoute } from "next";
import { phones, popularComparisons } from "@/data/phones";
import { laptops } from "@/data/laptops";
import { aitools } from "@/data/aitools";
import { processors } from "@/data/processors";
import { tablets } from "@/data/tablets";
import { earphones } from "@/data/earphones";
import { blogPosts } from "@/data/blog";

const BASE = "https://techcompare.in";
const now = new Date();

const brands = ["apple", "samsung", "google", "oneplus", "xiaomi", "nothing", "motorola", "realme", "iqoo"];
const years = ["2023", "2024", "2025"];
const budgetPrices = ["10000", "12000", "15000", "20000", "25000", "30000", "35000", "40000", "45000", "50000", "100000"];
const phoneUses = ["camera", "battery-life", "gaming", "students"];
const laptopPrices = ["50000", "70000", "100000"];
const laptopUses = ["students", "gaming", "creative-professionals", "travel"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // Core pages
    { url: BASE, lastModified: now, priority: 1 },
    { url: `${BASE}/smartphones`, lastModified: now, priority: 0.95 },
    { url: `${BASE}/laptops`, lastModified: now, priority: 0.95 },
    { url: `${BASE}/ai-tools`, lastModified: now, priority: 0.95 },
    { url: `${BASE}/processors`, lastModified: now, priority: 0.9 },
    { url: `${BASE}/processors/mobile`, lastModified: now, priority: 0.85 },
    { url: `${BASE}/processors/laptop`, lastModified: now, priority: 0.85 },
    { url: `${BASE}/tablets`, lastModified: now, priority: 0.9 },
    { url: `${BASE}/earphones`, lastModified: now, priority: 0.9 },
    { url: `${BASE}/blog`, lastModified: now, priority: 0.8 },
    { url: `${BASE}/smartphones/all`, lastModified: now, priority: 0.8 },
    { url: `${BASE}/laptops/all`, lastModified: now, priority: 0.8 },
    { url: `${BASE}/ai-tools/all`, lastModified: now, priority: 0.8 },
    { url: `${BASE}/best-5g-phones-india`, lastModified: now, priority: 0.85 },

    // Device detail pages
    ...phones.map((p) => ({ url: `${BASE}/smartphones/${p.id}`, lastModified: now, priority: 0.75 })),
    ...laptops.map((l) => ({ url: `${BASE}/laptops/${l.id}`, lastModified: now, priority: 0.75 })),
    ...aitools.map((t) => ({ url: `${BASE}/ai-tools/${t.id}`, lastModified: now, priority: 0.75 })),
    ...processors.map((p) => ({ url: `${BASE}/processors/${p.id}`, lastModified: now, priority: 0.75 })),
    ...tablets.map((t) => ({ url: `${BASE}/tablets/${t.id}`, lastModified: now, priority: 0.7 })),
    ...earphones.map((e) => ({ url: `${BASE}/earphones/${e.id}`, lastModified: now, priority: 0.7 })),

    // Pre-built comparisons
    ...popularComparisons.map((c) => ({ url: `${BASE}/compare/${c.slug}`, lastModified: now, priority: 0.8 })),

    // Brand pages
    ...brands.map((b) => ({ url: `${BASE}/smartphones/brand/${b}`, lastModified: now, priority: 0.8 })),
    ...brands.flatMap((b) => years.map((y) => ({ url: `${BASE}/best-${b}-phones-${y}`, lastModified: now, priority: 0.75 }))),

    // Phone budget pages
    ...budgetPrices.map((p) => ({ url: `${BASE}/best-phones-under-${p}`, lastModified: now, priority: 0.8 })),
    ...phoneUses.map((u) => ({ url: `${BASE}/best-phones-for-${u}`, lastModified: now, priority: 0.8 })),

    // Laptop pages
    ...laptopPrices.map((p) => ({ url: `${BASE}/best-laptops-under-${p}`, lastModified: now, priority: 0.8 })),
    ...laptopUses.map((u) => ({ url: `${BASE}/best-laptops-for-${u}`, lastModified: now, priority: 0.8 })),

    // Blog
    ...blogPosts.map((b) => ({ url: `${BASE}/blog/${b.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
