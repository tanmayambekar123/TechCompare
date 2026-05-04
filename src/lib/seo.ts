import type { Metadata } from 'next'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://techcompare.io'
const SITE_NAME = 'TechCompare'
const DEFAULT_DESCRIPTION =
  'Compare smartphones, laptops, and AI tools side-by-side with AI-powered insights. Find the best tech for your needs.'

export function generateMetadata({
  title,
  description,
  path = '',
  image,
  keywords,
  noIndex = false,
}: {
  title: string
  description?: string
  path?: string
  image?: string
  keywords?: string[]
  noIndex?: boolean
}): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
  const metaDescription = description || DEFAULT_DESCRIPTION
  const url = `${APP_URL}${path}`
  const ogImage = image || `${APP_URL}/og-default.png`

  return {
    title: fullTitle,
    description: metaDescription,
    keywords: keywords?.join(', '),
    authors: [{ name: SITE_NAME }],
    openGraph: {
      title: fullTitle,
      description: metaDescription,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: metaDescription,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  }
}

export function generateComparisonMetadata(
  productA: string,
  productB: string,
  category: string
): Metadata {
  return generateMetadata({
    title: `${productA} vs ${productB} - Detailed ${category} Comparison`,
    description: `Compare ${productA} vs ${productB} side by side. See specs, benchmarks, AI-powered verdict, and find out which ${category} is right for you.`,
    path: `/compare/${slugify(productA)}-vs-${slugify(productB)}`,
    keywords: [productA, productB, 'comparison', category, 'vs', 'review', 'specs'],
  })
}

export function generateProductMetadata(
  brand: string,
  model: string,
  category: string,
  price: number
): Metadata {
  return generateMetadata({
    title: `${brand} ${model} Review, Specs & Price`,
    description: `${brand} ${model} full specifications, benchmark scores, and expert review. Price: $${price}. Compare with other ${category}.`,
    path: `/${category}/${slugify(brand)}-${slugify(model)}`,
    keywords: [brand, model, category, 'review', 'specs', 'price', `$${price}`],
  })
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function formatPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price)
}

export const structuredDataOrganization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: APP_URL,
  logo: `${APP_URL}/logo.png`,
  sameAs: [
    'https://twitter.com/techcompare',
    'https://github.com/techcompare',
  ],
}

export function generateBreadcrumbLD(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${APP_URL}${item.url}`,
    })),
  }
}
