import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Smartphone, TrendingUp, CheckCircle } from 'lucide-react'

interface Props {
  params: Promise<{ price: string }>
}

export async function generateStaticParams() {
  return [
    { price: '20000' },
    { price: '30000' },
    { price: '40000' },
    { price: '50000' },
  ]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { price } = await params
  const priceNum = parseInt(price) || 0
  return {
    title: `Best Phones Under ₹${priceNum.toLocaleString('en-IN')} in 2025`,
    description: `Find the best smartphones under ₹${priceNum.toLocaleString('en-IN')} in 2025. Detailed comparison of top phones with specs, cameras, and value analysis.`,
    keywords: [`best phone under ${priceNum}`, 'best smartphone 2025', `phones under ₹${priceNum}`, 'budget smartphone'],
  }
}

const priceRecommendations: Record<string, { phones: string[]; tip: string }> = {
  '20000': {
    phones: ['Google Pixel 7a', 'Samsung Galaxy A54', 'OnePlus Nord CE 3', 'Nothing Phone 2a'],
    tip: 'At this budget, look for phones with AMOLED displays, 5G support, and at least 128GB storage.',
  },
  '30000': {
    phones: ['Google Pixel 8a', 'Samsung Galaxy A55', 'OnePlus 12R', 'Nothing Phone 2'],
    tip: 'This range offers flagship-level cameras and processors. Focus on software update longevity.',
  },
  '40000': {
    phones: ['OnePlus 13', 'Samsung Galaxy S23 FE', 'Google Pixel 8', 'iQOO 12'],
    tip: 'Near-flagship territory. You can get Snapdragon 8 Gen 2 performance and pro-grade cameras.',
  },
  '50000': {
    phones: ['iPhone 15', 'Samsung Galaxy S24', 'Google Pixel 8 Pro', 'OnePlus 13'],
    tip: 'This budget gets you true flagship specs. Prioritize ecosystem fit and multi-year updates.',
  },
}

async function getPhonesInBudget(maxPrice: number) {
  try {
    const inrConversion = 83
    const maxUSD = maxPrice / inrConversion
    return await prisma.smartphone.findMany({
      where: { price: { lte: maxUSD + 200 } },
      orderBy: { benchmarkScore: 'desc' },
      take: 6,
    })
  } catch {
    return []
  }
}

export default async function BestPhoneUnderPricePage({ params }: Props) {
  const { price } = await params
  const priceNum = parseInt(price)
  const phones = await getPhonesInBudget(priceNum)
  const recs = priceRecommendations[price] || priceRecommendations['30000']

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 px-4 border-b border-white/5 bg-gradient-to-b from-blue-500/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 text-sm text-blue-300 mb-6">
            <Smartphone className="w-4 h-4" />
            Curated List — Updated 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Best Phones Under{' '}
            <span className="gradient-text">₹{priceNum.toLocaleString('en-IN')}</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Our AI-analyzed picks for the best smartphones in this budget. Based on benchmark scores, camera quality, battery life, and value.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Expert Tip */}
        <div className="glass rounded-2xl p-6 border border-blue-500/20">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
              <TrendingUp className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="font-semibold text-white mb-1">Expert Buying Tip</p>
              <p className="text-slate-400">{recs.tip}</p>
            </div>
          </div>
        </div>

        {/* Top Picks */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Top Recommendations for ₹{priceNum.toLocaleString('en-IN')}
          </h2>
          <div className="space-y-3">
            {recs.phones.map((phone, i) => (
              <div key={phone} className="glass-card flex items-center gap-4 p-5">
                <span className="text-3xl font-bold text-slate-700 w-10 flex-shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <p className="font-semibold text-white">{phone}</p>
                  <p className="text-sm text-slate-500">Best for {['overall value', 'cameras', 'battery', 'performance'][i % 4]}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Phones from DB */}
        {phones.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Compare These Phones</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {phones.map((phone) => (
                <Link
                  key={phone.id}
                  href={`/smartphones/${phone.slug}`}
                  className="glass-card p-5 group"
                >
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{phone.brand}</p>
                  <p className="font-semibold text-white group-hover:text-blue-400 transition-colors mb-3">
                    {phone.model}
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Price</span>
                      <span className="text-white font-medium">${phone.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Score</span>
                      <span className="text-green-400 font-medium">{phone.benchmarkScore.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Chipset</span>
                      <span className="text-slate-300 text-xs">{phone.chipset}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Other budget options */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Other Budget Options</h2>
          <div className="flex flex-wrap gap-3">
            {['20000', '30000', '40000', '50000']
              .filter((p) => p !== price)
              .map((p) => (
                <Link
                  key={p}
                  href={`/best-phone-under-${p}`}
                  className="px-4 py-2 rounded-xl glass border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-sm"
                >
                  Best phones under ₹{parseInt(p).toLocaleString('en-IN')}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
