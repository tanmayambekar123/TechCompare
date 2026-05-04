import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Laptop, CheckCircle, TrendingUp } from 'lucide-react'

interface Props {
  params: Promise<{ usecase: string }>
}

export async function generateStaticParams() {
  return [
    { usecase: 'gaming' },
    { usecase: 'students' },
    { usecase: 'business' },
    { usecase: 'video-editing' },
    { usecase: 'coding' },
  ]
}

const usecaseConfig: Record<string, {
  title: string
  description: string
  priorities: string[]
  recommendations: string[]
  avoid: string[]
  minScore: number
}> = {
  gaming: {
    title: 'Gaming',
    description: 'Best gaming laptops combining high-refresh displays, powerful GPUs, and effective cooling.',
    priorities: ['Dedicated GPU (RTX 4070+)', 'High-refresh display (144Hz+)', 'Effective cooling', 'Fast RAM (16GB+)'],
    recommendations: ['ASUS ROG Zephyrus G16', 'MSI Raider GE78', 'Alienware m16 R2', 'Lenovo Legion 7i Gen 9'],
    avoid: ['Thin ultrabooks with integrated graphics', 'Battery-focused laptops'],
    minScore: 3000,
  },
  students: {
    title: 'Students',
    description: 'Lightweight, long-battery laptops perfect for campus life and all-day productivity.',
    priorities: ['Long battery life (12h+)', 'Lightweight (<1.5kg)', 'Good keyboard', 'Value for money'],
    recommendations: ['MacBook Air M3', 'HP Spectre x360 14', 'Dell XPS 13', 'Microsoft Surface Laptop 6'],
    avoid: ['Heavy gaming laptops', 'Workstations with short battery'],
    minScore: 1500,
  },
  business: {
    title: 'Business',
    description: 'Professional laptops with excellent keyboards, security features, and reliability.',
    priorities: ['Reliable build quality', 'Security features (TPM, IR camera)', 'Professional keyboard', 'Good display for video calls'],
    recommendations: ['Lenovo ThinkPad X1 Carbon Gen 12', 'HP EliteBook 840 G10', 'Dell Latitude 9440', 'Microsoft Surface Laptop 6'],
    avoid: ['Gaming laptops', 'Consumer-grade builds'],
    minScore: 1800,
  },
  'video-editing': {
    title: 'Video Editing',
    description: 'Color-accurate displays, powerful CPUs/GPUs, and fast storage for seamless editing.',
    priorities: ['Color-accurate display (100% DCI-P3)', 'Fast CPU (8+ cores)', 'Dedicated GPU with VRAM', 'Fast NVMe SSD (1TB+)'],
    recommendations: ['MacBook Pro M4 Pro', 'ASUS ProArt Studiobook 16', 'Dell XPS 15 OLED', 'LG Gram Pro 16'],
    avoid: ['Budget laptops with TN panels', 'Integrated graphics only'],
    minScore: 2500,
  },
  coding: {
    title: 'Coding & Development',
    description: 'Excellent keyboards, crisp displays, and powerful processors for software development.',
    priorities: ['Excellent keyboard', 'Sharp display (2K+)', 'Fast processor', 'Good RAM (16GB+)'],
    recommendations: ['MacBook Pro M4', 'Dell XPS 15', 'Lenovo ThinkPad X1 Carbon', 'System76 Lemur Pro'],
    avoid: ['Gaming laptops with poor keyboards', 'Low-RAM configurations'],
    minScore: 2000,
  },
}

async function getLaptopsForUsecase(usecase: string) {
  try {
    const config = usecaseConfig[usecase]
    return await prisma.laptop.findMany({
      where: {
        benchmarkScore: { gte: config?.minScore || 1500 },
      },
      orderBy: { benchmarkScore: 'desc' },
      take: 6,
    })
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { usecase } = await params
  const config = usecaseConfig[usecase]
  const title = config?.title || (usecase ? String(usecase) : 'Laptops')

  return {
    title: `Best Laptop for ${title} in 2025 - Top Picks & Comparison`,
    description: `Find the best laptop for ${title.toLowerCase()} in 2025. Expert recommendations with detailed specs, benchmark scores, and buying advice.`,
    keywords: [`best laptop for ${usecase}`, `${usecase} laptop 2025`, 'laptop comparison', 'laptop buying guide'],
  }
}

export default async function BestLaptopForUsecasePage({ params }: Props) {
  const { usecase } = await params
  const config = usecaseConfig[usecase]
  const laptops = await getLaptopsForUsecase(usecase)

  if (!config) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-slate-400">Invalid use case</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 px-4 border-b border-white/5 bg-gradient-to-b from-green-500/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-green-500/20 text-sm text-green-300 mb-6">
            <Laptop className="w-4 h-4" />
            Expert Curated — 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Best Laptop for{' '}
            <span className="gradient-text">{config.title}</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{config.description}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Key Priorities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-400" />
              What to Look For
            </h2>
            <ul className="space-y-2">
              {config.priorities.map((p) => (
                <li key={p} className="flex items-start gap-2 text-slate-300 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-400" />
              What to Avoid
            </h2>
            <ul className="space-y-2">
              {config.avoid.map((a) => (
                <li key={a} className="flex items-start gap-2 text-slate-400 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Top Recommendations */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Top {config.title} Laptops</h2>
          <div className="space-y-3">
            {config.recommendations.map((laptop, i) => (
              <div key={laptop} className="glass-card flex items-center gap-4 p-5">
                <span className="text-3xl font-bold text-slate-700 w-10 flex-shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-semibold text-white">{laptop}</p>
                  <p className="text-sm text-slate-500">
                    {['Best overall', 'Best value', 'Best display', 'Best portability'][i % 4]}
                  </p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* DB Laptops */}
        {laptops.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Compare Specs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {laptops.map((laptop) => (
                <Link key={laptop.id} href={`/laptops/${laptop.slug}`} className="glass-card p-5 group">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{laptop.brand}</p>
                  <p className="font-semibold text-white group-hover:text-green-400 transition-colors mb-3 text-sm leading-tight">
                    {laptop.model}
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Price</span>
                      <span className="text-white font-medium">${laptop.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Battery</span>
                      <span className="text-green-400 font-medium">{laptop.batteryLife}h</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Weight</span>
                      <span className="text-slate-300">{laptop.weight}kg</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Other use cases */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Explore Other Use Cases</h2>
          <div className="flex flex-wrap gap-3">
            {Object.keys(usecaseConfig)
              .filter((u) => u !== usecase)
              .map((u) => (
                <Link
                  key={u}
                  href={`/best-laptop-for-${u}`}
                  className="px-4 py-2 rounded-xl glass border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-sm capitalize"
                >
                  Best for {usecaseConfig[u].title}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
