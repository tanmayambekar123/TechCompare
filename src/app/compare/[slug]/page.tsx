import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'
import { parseComparisonSlug } from '@/lib/utils'
import ComparisonTable from '@/components/ComparisonTable'
import AIVerdict from '@/components/AIVerdict'
import RadarChart from '@/components/RadarChartWrapper'
import { GitCompare, TrendingUp } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

async function getProducts(slug: string) {
  const parsed = parseComparisonSlug(slug)
  if (!parsed) return null

  // Try smartphones
  const [phoneA, phoneB] = await Promise.all([
    prisma.smartphone.findUnique({ where: { slug: parsed.productA } }).catch(() => null),
    prisma.smartphone.findUnique({ where: { slug: parsed.productB } }).catch(() => null),
  ])
  if (phoneA && phoneB) return { productA: phoneA, productB: phoneB, category: 'smartphones' }

  // Try laptops
  const [laptopA, laptopB] = await Promise.all([
    prisma.laptop.findUnique({ where: { slug: parsed.productA } }).catch(() => null),
    prisma.laptop.findUnique({ where: { slug: parsed.productB } }).catch(() => null),
  ])
  if (laptopA && laptopB) return { productA: laptopA, productB: laptopB, category: 'laptops' }

  // Try AI tools
  const [toolA, toolB] = await Promise.all([
    prisma.aITool.findUnique({ where: { slug: parsed.productA } }).catch(() => null),
    prisma.aITool.findUnique({ where: { slug: parsed.productB } }).catch(() => null),
  ])
  if (toolA && toolB) return { productA: toolA, productB: toolB, category: 'ai-tools' }

  return null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const parsed = parseComparisonSlug(slug)
  if (!parsed) return {}

  const nameA = parsed.productA.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  const nameB = parsed.productB.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

  return {
    title: `${nameA} vs ${nameB} - Complete Comparison`,
    description: `Compare ${nameA} vs ${nameB} with detailed specs, benchmark scores, and AI-powered verdict. Which one should you buy?`,
    keywords: [nameA, nameB, 'comparison', 'vs', 'specs', 'review'],
  }
}

function getSmartphoneRows(a: Record<string, unknown>, b: Record<string, unknown>) {
  return [
    { label: 'Chipset', valueA: a.chipset as string, valueB: b.chipset as string },
    { label: 'RAM', valueA: `${(a.ram as number[])?.[0]}GB`, valueB: `${(b.ram as number[])?.[0]}GB` },
    { label: 'Battery', valueA: a.battery as number, valueB: b.battery as number, type: 'bar' as const, maxValue: 7000, unit: 'mAh', higherIsBetter: true },
    { label: 'Main Camera', valueA: a.mainCamera as number, valueB: b.mainCamera as number, type: 'score' as const, unit: 'MP', higherIsBetter: true },
    { label: 'Display', valueA: a.display as string, valueB: b.display as string },
    { label: 'OS', valueA: a.os as string, valueB: b.os as string },
    { label: 'Benchmark Score', valueA: a.benchmarkScore as number, valueB: b.benchmarkScore as number, type: 'score' as const, higherIsBetter: true },
    { label: 'Price', valueA: a.price as number, valueB: b.price as number, type: 'score' as const, unit: '$', higherIsBetter: false },
  ]
}

function getLaptopRows(a: Record<string, unknown>, b: Record<string, unknown>) {
  return [
    { label: 'CPU', valueA: a.cpu as string, valueB: b.cpu as string },
    { label: 'GPU', valueA: a.gpu as string, valueB: b.gpu as string },
    { label: 'RAM', valueA: `${(a.ram as number[])?.[0]}GB`, valueB: `${(b.ram as number[])?.[0]}GB` },
    { label: 'Display', valueA: `${a.displaySize}"`, valueB: `${b.displaySize}"` },
    { label: 'Battery Life', valueA: a.batteryLife as number, valueB: b.batteryLife as number, type: 'bar' as const, maxValue: 24, unit: 'hrs', higherIsBetter: true },
    { label: 'Weight', valueA: a.weight as number, valueB: b.weight as number, unit: 'kg', higherIsBetter: false },
    { label: 'Benchmark Score', valueA: a.benchmarkScore as number, valueB: b.benchmarkScore as number, type: 'score' as const, higherIsBetter: true },
    { label: 'Price', valueA: a.price as number, valueB: b.price as number, type: 'score' as const, unit: '$', higherIsBetter: false },
  ]
}

function getAIToolRows(a: Record<string, unknown>, b: Record<string, unknown>) {
  return [
    { label: 'Category', valueA: a.category as string, valueB: b.category as string },
    { label: 'Pricing', valueA: a.pricing as string, valueB: b.pricing as string },
    { label: 'Has API', valueA: a.hasAPI as boolean, valueB: b.hasAPI as boolean, type: 'boolean' as const },
    { label: 'Featured Models', valueA: (a.models as string[])?.[0] || 'N/A', valueB: (b.models as string[])?.[0] || 'N/A' },
    { label: 'Top Strength', valueA: (a.strengths as string[])?.[0] || 'N/A', valueB: (b.strengths as string[])?.[0] || 'N/A' },
  ]
}

// Fallback comparison data when DB is not connected
function getFallbackData(slug: string) {
  const parsed = parseComparisonSlug(slug)
  if (!parsed) return null

  const nameA = parsed.productA.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  const nameB = parsed.productB.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')

  return {
    productA: { id: '1', name: nameA, slug: parsed.productA, price: 999, benchmarkScore: 1500 },
    productB: { id: '2', name: nameB, slug: parsed.productB, price: 1299, benchmarkScore: 1580 },
    category: 'smartphones',
    nameA,
    nameB,
    isFallback: true,
  }
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params

  let data = null
  try {
    data = await getProducts(slug)
  } catch {
    // DB not connected
  }

  const fallback = !data ? getFallbackData(slug) : null

  if (!data && !fallback) {
    notFound()
  }

  const category = data?.category || fallback?.category || 'smartphones'
  const productA = data?.productA as Record<string, unknown> || fallback?.productA as Record<string, unknown>
  const productB = data?.productB as Record<string, unknown> || fallback?.productB as Record<string, unknown>

  const nameA = (productA?.model as string) || (productA?.name as string) || 'Product A'
  const nameB = (productB?.model as string) || (productB?.name as string) || 'Product B'

  const rows =
    category === 'laptops'
      ? getLaptopRows(productA, productB)
      : category === 'ai-tools'
      ? getAIToolRows(productA, productB)
      : getSmartphoneRows(productA, productB)

  const radarDataA = category === 'smartphones'
    ? [
        ((productA?.benchmarkScore as number) || 0) / 20,
        ((productA?.mainCamera as number) || 0) / 2.5,
        ((productA?.battery as number) || 0) / 80,
        Math.max(0, 100 - ((productA?.price as number) || 0) / 15),
        80,
      ]
    : category === 'laptops'
    ? [
        ((productA?.benchmarkScore as number) || 0) / 45,
        ((productA?.batteryLife as number) || 0) * 4,
        80,
        Math.max(0, 100 - ((productA?.weight as number) || 0) * 35),
        Math.max(0, 100 - ((productA?.price as number) || 0) / 30),
      ]
    : [70, 85, 75, 90, 80]

  const radarDataB = category === 'smartphones'
    ? [
        ((productB?.benchmarkScore as number) || 0) / 20,
        ((productB?.mainCamera as number) || 0) / 2.5,
        ((productB?.battery as number) || 0) / 80,
        Math.max(0, 100 - ((productB?.price as number) || 0) / 15),
        80,
      ]
    : category === 'laptops'
    ? [
        ((productB?.benchmarkScore as number) || 0) / 45,
        ((productB?.batteryLife as number) || 0) * 4,
        80,
        Math.max(0, 100 - ((productB?.weight as number) || 0) * 35),
        Math.max(0, 100 - ((productB?.price as number) || 0) / 30),
      ]
    : [65, 80, 90, 70, 85]

  const radarLabels =
    category === 'laptops'
      ? ['Performance', 'Battery', 'Display', 'Portability', 'Value']
      : category === 'ai-tools'
      ? ['Accuracy', 'Speed', 'Features', 'Value', 'Ease of Use']
      : ['Performance', 'Camera', 'Battery', 'Value', 'Software']

  // Typed helpers to avoid `unknown` in JSX
  const priceA = typeof productA?.price === 'number' ? productA.price : null
  const priceB = typeof productB?.price === 'number' ? productB.price : null
  const scoreA = typeof productA?.benchmarkScore === 'number' ? productA.benchmarkScore : null
  const scoreB = typeof productB?.benchmarkScore === 'number' ? productB.benchmarkScore : null

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
            <span className="capitalize">{category.replace('-', ' ')}</span>
            <span>/</span>
            <span>Compare</span>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <GitCompare className="w-8 h-8 text-blue-400" />
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                <span className="text-blue-400">{nameA}</span>
                <span className="text-slate-500 mx-3">vs</span>
                <span className="text-purple-400">{nameB}</span>
              </h1>
            </div>
          </div>
          {fallback?.isFallback && (
            <div className="mt-4 px-4 py-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm inline-block">
              Connect a PostgreSQL database and run the seed script for real data
            </div>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Sticky comparison header */}
        <div className="sticky top-16 z-20 glass rounded-2xl p-4 flex items-center justify-between">
          <div className="text-center flex-1">
            <p className="font-semibold text-white">{nameA}</p>
            {priceA !== null && (
              <p className="text-blue-400 text-sm">${priceA.toLocaleString()}</p>
            )}
          </div>
          <div className="w-px h-10 bg-white/10 mx-4" />
          <div className="text-center flex-1">
            <p className="font-semibold text-white">{nameB}</p>
            {priceB !== null && (
              <p className="text-purple-400 text-sm">${priceB.toLocaleString()}</p>
            )}
          </div>
        </div>

        {/* Benchmark scores */}
        {(scoreA !== null || scoreB !== null) && (
          <div className="grid grid-cols-2 gap-4">
            <div className="glass rounded-2xl p-6 text-center">
              <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-blue-400">{(scoreA || 0).toLocaleString()}</p>
              <p className="text-slate-400 text-sm mt-1">Benchmark Score</p>
              <p className="text-xs text-slate-600">{nameA}</p>
            </div>
            <div className="glass rounded-2xl p-6 text-center">
              <TrendingUp className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-purple-400">{(scoreB || 0).toLocaleString()}</p>
              <p className="text-slate-400 text-sm mt-1">Benchmark Score</p>
              <p className="text-xs text-slate-600">{nameB}</p>
            </div>
          </div>
        )}

        {/* Radar Chart */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-6">Performance Overview</h2>
          <RadarChart
            dataA={radarDataA}
            dataB={radarDataB}
            labels={radarLabels}
            nameA={nameA}
            nameB={nameB}
          />
        </div>

        {/* Comparison Table */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold text-white">Full Specifications</h2>
          </div>
          <ComparisonTable
            nameA={nameA}
            nameB={nameB}
            rows={rows}
            priceA={priceA ?? undefined}
            priceB={priceB ?? undefined}
          />
        </div>

        {/* AI Verdict */}
        <AIVerdict
          productA={productA}
          productB={productB}
          nameA={nameA}
          nameB={nameB}
          category={category}
        />
      </div>
    </div>
  )
}
