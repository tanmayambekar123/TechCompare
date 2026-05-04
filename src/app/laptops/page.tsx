import { Metadata } from 'next'
import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import type { Laptop as LaptopType } from '@prisma/client'
import ProductCard from '@/components/ProductCard'
import FilterSidebarWrapper from '@/components/FilterSidebarWrapper'
import { Laptop } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Laptop Comparison - Compare MacBook, Dell XPS, ThinkPad & More',
  description: 'Compare the best laptops of 2025. MacBook Pro M4 vs Dell XPS 15, ASUS ROG Zephyrus, Lenovo ThinkPad - find your perfect laptop.',
  keywords: ['laptop comparison', 'best laptop 2025', 'MacBook vs Dell', 'gaming laptop'],
}

async function LaptopGrid() {
  let laptops: LaptopType[] = []
  try {
    laptops = await prisma.laptop.findMany({
      orderBy: [{ isFeatured: 'desc' }, { benchmarkScore: 'desc' }],
    })
  } catch {
    laptops = []
  }

  if (laptops.length === 0) {
    return (
      <div className="col-span-3 text-center py-20">
        <Laptop className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg font-medium mb-2">No laptops found</p>
        <p className="text-slate-600 text-sm">Connect a database and run the seed script to populate data.</p>
      </div>
    )
  }

  return (
    <>
      {laptops.map((laptop, i) => (
        <ProductCard
          key={laptop.id}
          id={laptop.id}
          slug={laptop.slug}
          name={laptop.model}
          brand={laptop.brand}
          imageUrl={laptop.imageUrl}
          price={laptop.price}
          benchmarkScore={laptop.benchmarkScore}
          specs={[
            { label: 'CPU', value: laptop.cpu },
            { label: 'GPU', value: laptop.gpu },
            { label: 'Battery', value: `${laptop.batteryLife}h` },
            { label: 'Weight', value: `${laptop.weight}kg` },
          ]}
          category="laptops"
          isFeatured={laptop.isFeatured}
          index={i}
        />
      ))}
    </>
  )
}

export default function LaptopsPage() {
  const filters = [
    {
      id: 'brand',
      label: 'Brand',
      type: 'checkbox' as const,
      options: [
        { value: 'Apple', label: 'Apple' },
        { value: 'Dell', label: 'Dell' },
        { value: 'Lenovo', label: 'Lenovo' },
        { value: 'ASUS', label: 'ASUS' },
        { value: 'HP', label: 'HP' },
        { value: 'Microsoft', label: 'Microsoft' },
      ],
    },
    {
      id: 'price',
      label: 'Max Price',
      type: 'range' as const,
      min: 500,
      max: 3000,
      step: 100,
      unit: '$',
    },
    {
      id: 'usecase',
      label: 'Use Case',
      type: 'checkbox' as const,
      options: [
        { value: 'gaming', label: 'Gaming' },
        { value: 'business', label: 'Business' },
        { value: 'creative', label: 'Creative Work' },
        { value: 'ultrabook', label: 'Ultrabook' },
      ],
    },
  ]

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
              <Laptop className="w-5 h-5 text-green-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">Laptops</h1>
          </div>
          <p className="text-slate-400 max-w-xl">
            From ultra-thin MacBooks to gaming powerhouses. Compare specs, battery life, and performance.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebarWrapper filters={filters} />
          </aside>

          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <Suspense fallback={
                <>
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="glass-card h-96 animate-shimmer rounded-2xl" />
                  ))}
                </>
              }>
                <LaptopGrid />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
