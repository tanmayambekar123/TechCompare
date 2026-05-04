import { MetadataRoute } from 'next'
import { prisma } from '@/lib/prisma'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://techcompare.io'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: APP_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${APP_URL}/smartphones`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${APP_URL}/laptops`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${APP_URL}/ai-tools`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${APP_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    // SEO landing pages
    { url: `${APP_URL}/best-phone-under-20000`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${APP_URL}/best-phone-under-30000`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${APP_URL}/best-phone-under-40000`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${APP_URL}/best-phone-under-50000`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${APP_URL}/best-laptop-for-gaming`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-laptop-for-students`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-laptop-for-business`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-laptop-for-video-editing`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-laptop-for-coding`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-ai-tools-for-writing`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-ai-tools-for-coding`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-ai-tools-for-image-generation`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-ai-tools-for-productivity`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${APP_URL}/best-ai-tools-for-research`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  ]

  try {
    const [smartphones, laptops, aiTools, comparisons, blogPosts] = await Promise.all([
      prisma.smartphone.findMany({ select: { slug: true, createdAt: true } }),
      prisma.laptop.findMany({ select: { slug: true } }),
      prisma.aITool.findMany({ select: { slug: true } }),
      prisma.comparison.findMany({ select: { slug: true, createdAt: true } }),
      prisma.blogPost.findMany({ select: { slug: true, publishedAt: true } }),
    ])

    const dynamicRoutes: MetadataRoute.Sitemap = [
      ...smartphones.map((s) => ({
        url: `${APP_URL}/smartphones/${s.slug}`,
        lastModified: s.createdAt,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
      ...laptops.map((l) => ({
        url: `${APP_URL}/laptops/${l.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
      ...aiTools.map((t) => ({
        url: `${APP_URL}/ai-tools/${t.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      })),
      ...comparisons.map((c) => ({
        url: `${APP_URL}/compare/${c.slug}`,
        lastModified: c.createdAt,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
      ...blogPosts.map((b) => ({
        url: `${APP_URL}/blog/${b.slug}`,
        lastModified: b.publishedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ]

    return [...staticRoutes, ...dynamicRoutes]
  } catch {
    return staticRoutes
  }
}
