import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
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

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str
  return str.slice(0, length) + '...'
}

export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function parseComparisonSlug(slug: string): {
  productA: string
  productB: string
} | null {
  const vsIndex = slug.indexOf('-vs-')
  if (vsIndex === -1) return null
  return {
    productA: slug.slice(0, vsIndex),
    productB: slug.slice(vsIndex + 4),
  }
}

export function scoreToColor(score: number, maxScore: number): string {
  const ratio = score / maxScore
  if (ratio >= 0.8) return '#22c55e' // green
  if (ratio >= 0.6) return '#3b82f6' // blue
  if (ratio >= 0.4) return '#f59e0b' // amber
  return '#ef4444' // red
}

export function getBatteryColor(battery: number): string {
  if (battery >= 5000) return 'text-green-400'
  if (battery >= 4000) return 'text-blue-400'
  if (battery >= 3000) return 'text-yellow-400'
  return 'text-red-400'
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  return function (...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function getScoreBadge(score: number, maxScore = 5000): {
  label: string
  color: string
} {
  const ratio = score / maxScore
  if (ratio >= 0.85) return { label: 'Excellent', color: 'text-green-400' }
  if (ratio >= 0.7) return { label: 'Great', color: 'text-blue-400' }
  if (ratio >= 0.5) return { label: 'Good', color: 'text-yellow-400' }
  if (ratio >= 0.3) return { label: 'Average', color: 'text-orange-400' }
  return { label: 'Below Average', color: 'text-red-400' }
}

export const categoryConfig = {
  smartphones: {
    label: 'Smartphones',
    icon: '📱',
    color: 'from-blue-500 to-cyan-500',
    href: '/smartphones',
  },
  'ai-tools': {
    label: 'AI Tools',
    icon: '🤖',
    color: 'from-purple-500 to-pink-500',
    href: '/ai-tools',
  },
  laptops: {
    label: 'Laptops',
    icon: '💻',
    color: 'from-green-500 to-teal-500',
    href: '/laptops',
  },
} as const
