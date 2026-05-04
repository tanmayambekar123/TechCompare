import { Metadata } from 'next'
import { Suspense } from 'react'
import { prisma } from '@/lib/prisma'
import type { AITool } from '@prisma/client'
import ProductCard from '@/components/ProductCard'
import FilterSidebarWrapper from '@/components/FilterSidebarWrapper'
import { Bot } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'AI Tools Comparison - Compare ChatGPT, Claude, Gemini & More',
  description: 'Compare the best AI tools and models. ChatGPT vs Claude vs Gemini - find the perfect AI assistant for coding, writing, and research.',
  keywords: ['AI tools comparison', 'ChatGPT vs Claude', 'best AI 2025', 'AI assistant comparison'],
}

const categoryFilters = {
  id: 'category',
  label: 'Category',
  type: 'checkbox' as const,
  options: [
    { value: 'General AI Assistant', label: 'General Assistant' },
    { value: 'Code Assistant', label: 'Code Assistant' },
    { value: 'Image Generation', label: 'Image Generation' },
    { value: 'Research Assistant', label: 'Research' },
  ],
}

const pricingFilter = {
  id: 'hasAPI',
  label: 'Features',
  type: 'checkbox' as const,
  options: [
    { value: 'true', label: 'Has API Access' },
    { value: 'featured', label: 'Featured Tools' },
  ],
}

async function AIToolGrid() {
  let tools: AITool[] = []
  try {
    tools = await prisma.aITool.findMany({
      orderBy: [{ isFeatured: 'desc' }, { name: 'asc' }],
    })
  } catch {
    tools = []
  }

  if (tools.length === 0) {
    return (
      <div className="col-span-3 text-center py-20">
        <Bot className="w-12 h-12 text-slate-600 mx-auto mb-4" />
        <p className="text-slate-400 text-lg font-medium mb-2">No AI tools found</p>
        <p className="text-slate-600 text-sm">Connect a database and run the seed script to populate data.</p>
      </div>
    )
  }

  return (
    <>
      {tools.map((tool, i) => (
        <ProductCard
          key={tool.id}
          id={tool.id}
          slug={tool.slug}
          name={tool.name}
          imageUrl={`https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400`}
          price={20}
          specs={[
            { label: 'Category', value: tool.category },
            { label: 'Pricing', value: tool.pricing.split('/')[0] },
            { label: 'API', value: tool.hasAPI ? 'Available' : 'No API' },
            { label: 'Top Models', value: tool.models[0] || 'N/A' },
          ]}
          category="ai-tools"
          isFeatured={tool.isFeatured}
          index={i}
        />
      ))}
    </>
  )
}

export default function AIToolsPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
              <Bot className="w-5 h-5 text-purple-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">AI Tools</h1>
          </div>
          <p className="text-slate-400 max-w-xl">
            Compare the most powerful AI tools. Find the best AI assistant for coding, writing, image generation, and research.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebarWrapper filters={[categoryFilters, pricingFilter]} />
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
                <AIToolGrid />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
