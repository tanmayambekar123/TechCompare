import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { Smartphone, Laptop, Bot, GitCompare, BookOpen, TrendingUp } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Dashboard - TechCompare',
  description: 'Admin dashboard for TechCompare platform',
  robots: { index: false, follow: false },
}

async function getStats() {
  try {
    const [smartphones, laptops, aiTools, comparisons, blogPosts] = await Promise.all([
      prisma.smartphone.count(),
      prisma.laptop.count(),
      prisma.aITool.count(),
      prisma.comparison.count(),
      prisma.blogPost.count(),
    ])

    const topComparisons = await prisma.comparison.findMany({
      orderBy: { views: 'desc' },
      take: 5,
    })

    return { smartphones, laptops, aiTools, comparisons, blogPosts, topComparisons }
  } catch {
    return {
      smartphones: 0,
      laptops: 0,
      aiTools: 0,
      comparisons: 0,
      blogPosts: 0,
      topComparisons: [],
    }
  }
}

const statCards = [
  { key: 'smartphones', label: 'Smartphones', icon: Smartphone, color: 'text-blue-400', bg: 'bg-blue-500/20 border-blue-500/30' },
  { key: 'laptops', label: 'Laptops', icon: Laptop, color: 'text-green-400', bg: 'bg-green-500/20 border-green-500/30' },
  { key: 'aiTools', label: 'AI Tools', icon: Bot, color: 'text-purple-400', bg: 'bg-purple-500/20 border-purple-500/30' },
  { key: 'comparisons', label: 'Comparisons', icon: GitCompare, color: 'text-orange-400', bg: 'bg-orange-500/20 border-orange-500/30' },
  { key: 'blogPosts', label: 'Blog Posts', icon: BookOpen, color: 'text-cyan-400', bg: 'bg-cyan-500/20 border-cyan-500/30' },
]

export default async function AdminPage() {
  const stats = await getStats()

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">TechCompare platform overview</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {statCards.map(({ key, label, icon: Icon, color, bg }) => (
            <div key={key} className="glass-card p-6 text-center">
              <div className={`w-12 h-12 rounded-xl border ${bg} flex items-center justify-center mx-auto mb-3`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <p className={`text-3xl font-bold ${color}`}>{stats[key as keyof typeof stats] as number}</p>
              <p className="text-slate-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Top Comparisons */}
        <div className="glass rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-white/5 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Top Comparisons by Views</h2>
          </div>
          {stats.topComparisons.length === 0 ? (
            <div className="p-10 text-center text-slate-500">
              No comparisons data. Run seed script to populate.
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {stats.topComparisons.map((comp, i) => (
                <div key={comp.id} className="flex items-center justify-between p-5 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-slate-700 w-8">{i + 1}</span>
                    <div>
                      <p className="font-medium text-white">{comp.productA} vs {comp.productB}</p>
                      <p className="text-xs text-slate-500 capitalize">{comp.category.replace('-', ' ')}</p>
                    </div>
                  </div>
                  <span className="text-slate-400 text-sm">{comp.views.toLocaleString()} views</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DB Status */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Database Setup</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-white/[0.03] rounded-xl">
              <span className="text-slate-400">DATABASE_URL</span>
              <span className={`text-sm px-3 py-1 rounded-full ${process.env.DATABASE_URL ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {process.env.DATABASE_URL ? 'Configured' : 'Not configured'}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/[0.03] rounded-xl">
              <span className="text-slate-400">ANTHROPIC_API_KEY</span>
              <span className={`text-sm px-3 py-1 rounded-full ${process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your-anthropic-api-key' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                {process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your-anthropic-api-key' ? 'Configured' : 'Placeholder'}
              </span>
            </div>
          </div>
          <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
            <p className="text-blue-300 text-sm font-medium mb-2">Setup Commands:</p>
            <code className="text-xs text-slate-400 block">
              npx prisma migrate dev --name init
              <br />
              npx ts-node prisma/seed.ts
            </code>
          </div>
        </div>
      </div>
    </div>
  )
}
