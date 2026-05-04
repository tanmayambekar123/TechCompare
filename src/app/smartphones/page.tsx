import { Metadata } from 'next'
import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import type { Smartphone as SmartphoneType } from '@prisma/client'
import ProductCard from '@/components/ProductCard'
import FilterSidebarWrapper from '@/components/FilterSidebarWrapper'
import { Smartphone } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Smartphones Comparison - Compare All Phones',
  description: 'Compare the latest smartphones side by side. iPhone 16 Pro, Samsung Galaxy S25 Ultra, Google Pixel 9 Pro and more.',
  keywords: ['smartphone comparison', 'best phone 2025', 'iPhone vs Samsung', 'phone specs'],
}

const brandFilters = {
  id: 'brand',
  label: 'Brand',
  type: 'checkbox' as const,
  options: [
    { value: 'Apple', label: 'Apple' },
    { value: 'Samsung', label: 'Samsung' },
    { value: 'Google', label: 'Google' },
    { value: 'OnePlus', label: 'OnePlus' },
    { value: 'Xiaomi', label: 'Xiaomi' },
  ],
}

const priceFilter = {
  id: 'price',
  label: 'Max Price',
  type: 'range' as const,
  min: 0,
  max: 1500,
  step: 50,
  unit: '$',
}

async function SmartphoneGrid() {
  let phones: SmartphoneType[] = []
  try {
    phones = await prisma.smartphone.findMany({
      orderBy: [{ isFeatured: 'desc' }, { benchmarkScore: 'desc' }],
    })
  } catch {
    // DB not configured - show placeholder
    phones = []
  }

  if (phones.length === 0) {
    return (
      <div className="col-span-3 text-center py-20">
        <Smartphone className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg font-medium mb-2">No smartphones found</p>
        <p className="text-slate-600 text-sm">Connect a database and run the seed script to populate data.</p>
      </div>
    )
  }

  return (
    <>
      {phones.map((phone, i) => (
        <ProductCard
          key={phone.id}
          id={phone.id}
          slug={phone.slug}
          name={phone.model}
          brand={phone.brand}
          imageUrl={phone.imageUrl}
          price={phone.price}
          benchmarkScore={phone.benchmarkScore}
          specs={[
            { label: 'Chipset', value: phone.chipset },
            { label: 'Battery', value: `${phone.battery} mAh` },
            { label: 'Camera', value: `${phone.mainCamera}MP` },
            { label: 'OS', value: phone.os },
          ]}
          category="smartphones"
          isFeatured={phone.isFeatured}
          index={i}
        />
      ))}
    </>
  )
}

export default function SmartphonesPage() {
  const filters = [brandFilters, priceFilter]

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-blue-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">Smartphones</h1>
          </div>
          <p className="text-slate-400 max-w-xl">
            Compare the latest smartphones with detailed specs, benchmark scores, and AI-powered insights.
          </p>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebarWrapper filters={filters} />
          </aside>

          {/* Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <Suspense fallback={
                <>
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="glass-card h-96 animate-shimmer rounded-2xl" />
                  ))}
                </>
              }>
                <SmartphoneGrid />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
