import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Smartphone, Laptop, Bot, TrendingUp, Zap, ChevronRight } from 'lucide-react'
import SearchBar from '@/components/SearchBar'
import HeroSceneWrapper from '@/components/HeroSceneWrapper'

export const metadata: Metadata = {
  title: 'TechCompare - AI-Powered Tech Comparison Platform',
  description:
    'Compare smartphones, laptops, and AI tools side-by-side with AI-powered insights. Find the best tech for your needs.',
}

const categories = [
  {
    href: '/smartphones',
    icon: Smartphone,
    title: 'Smartphones',
    description: 'Compare the latest flagships and mid-rangers',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-500/20 hover:border-blue-500/40',
    iconColor: 'text-blue-400',
    count: '6+ phones',
  },
  {
    href: '/ai-tools',
    icon: Bot,
    title: 'AI Tools',
    description: 'Find the best AI assistant for your workflow',
    gradient: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/20 hover:border-purple-500/40',
    iconColor: 'text-purple-400',
    count: '6+ tools',
  },
  {
    href: '/laptops',
    icon: Laptop,
    title: 'Laptops',
    description: 'From ultrabooks to gaming powerhouses',
    gradient: 'from-green-500/20 to-teal-500/20',
    border: 'border-green-500/20 hover:border-green-500/40',
    iconColor: 'text-green-400',
    count: '6+ laptops',
  },
]

const trendingComparisons = [
  {
    href: '/compare/apple-iphone-16-pro-vs-samsung-galaxy-s25-ultra',
    title: 'iPhone 16 Pro vs Galaxy S25 Ultra',
    views: '15.4K',
    category: 'Smartphones',
  },
  {
    href: '/compare/chatgpt-vs-claude',
    title: 'ChatGPT vs Claude',
    views: '23.1K',
    category: 'AI Tools',
  },
  {
    href: '/compare/apple-macbook-pro-14-m4-pro-vs-dell-xps-15-9530',
    title: 'MacBook Pro M4 vs Dell XPS 15',
    views: '8.9K',
    category: 'Laptops',
  },
  {
    href: '/compare/apple-iphone-16-pro-vs-google-pixel-9-pro',
    title: 'iPhone 16 Pro vs Pixel 9 Pro',
    views: '12.3K',
    category: 'Smartphones',
  },
  {
    href: '/compare/claude-vs-gemini',
    title: 'Claude vs Gemini',
    views: '9.9K',
    category: 'AI Tools',
  },
]

const featuredProducts = [
  {
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    price: 999,
    href: '/smartphones/apple-iphone-16-pro',
    badge: 'Top Rated',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    score: 1620,
  },
  {
    name: 'Claude Sonnet 4',
    brand: 'Anthropic',
    price: 20,
    href: '/ai-tools/claude',
    badge: 'Best AI',
    badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    score: null,
  },
  {
    name: 'MacBook Pro M4 Pro',
    brand: 'Apple',
    price: 1999,
    href: '/laptops/apple-macbook-pro-14-m4-pro',
    badge: 'Editors Choice',
    badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30',
    score: 3800,
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
        {/* Three.js background */}
        <HeroSceneWrapper />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid opacity-50" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-blue-500/20 text-sm text-blue-300 mb-8">
            <Zap className="w-4 h-4 text-blue-400" />
            AI-Powered Tech Intelligence Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Compare Any
            <br />
            <span className="gradient-text">Tech Product</span>
            <br />
            Intelligently
          </h1>

          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Side-by-side comparisons with AI-generated verdicts. Smartphones,
            laptops, and AI tools — find what&apos;s right for you.
          </p>

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar placeholder="Search iPhone 16 Pro, ChatGPT, MacBook Pro M4..." />
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            <span className="text-slate-600">Popular:</span>
            {trendingComparisons.slice(0, 3).map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                {c.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/10 flex items-start justify-center p-1">
            <div className="w-1 h-3 bg-blue-500 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 px-4 bg-grid relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Comprehensive specs, benchmarks, and AI-powered comparisons across all major tech categories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className={`glass-card p-8 flex flex-col items-start gap-4 border ${cat.border} transition-all duration-300 group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center border ${cat.border}`}>
                  <cat.icon className={`w-7 h-7 ${cat.iconColor}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-xl text-white">{cat.title}</h3>
                    <span className="text-xs text-slate-500">{cat.count}</span>
                  </div>
                  <p className="text-slate-400 text-sm">{cat.description}</p>
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${cat.iconColor} mt-auto group-hover:gap-2 transition-all`}>
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Editor&apos;s <span className="gradient-text">Picks</span>
              </h2>
              <p className="text-slate-400">Handpicked top performers</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.href} href={product.href}>
                <div className="glass-card p-6 flex flex-col gap-4 h-full">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                        {product.brand}
                      </p>
                      <h3 className="font-semibold text-white text-lg">{product.name}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${product.badgeColor}`}>
                      {product.badge}
                    </span>
                  </div>

                  <div className="flex items-end justify-between mt-auto pt-4 border-t border-white/5">
                    <div>
                      <p className="text-xs text-slate-500">Starting from</p>
                      <p className="text-2xl font-bold gradient-text">${product.price}/mo</p>
                    </div>
                    {product.score && (
                      <div className="flex items-center gap-1 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-400" />
                        <span className="text-green-400 font-medium">{product.score.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Comparisons */}
      <section className="py-24 px-4 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Trending <span className="gradient-text">Comparisons</span>
              </h2>
              <p className="text-slate-400">Most viewed head-to-head battles</p>
            </div>
          </div>

          <div className="space-y-3">
            {trendingComparisons.map((comp, i) => (
              <Link
                key={comp.href}
                href={comp.href}
                className="flex items-center justify-between p-5 glass-card group"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-slate-700 w-8">{i + 1}</span>
                  <div>
                    <p className="font-medium text-white group-hover:text-blue-400 transition-colors">
                      {comp.title}
                    </p>
                    <p className="text-xs text-slate-500">{comp.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-500 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {comp.views} views
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-colors group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card p-12 relative overflow-hidden gradient-border">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Find Your Perfect Tech?
              </h2>
              <p className="text-slate-400 mb-8 max-w-xl mx-auto">
                Join thousands of users who use TechCompare to make smarter tech buying decisions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/smartphones"
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25"
                >
                  Start Comparing
                </Link>
                <Link
                  href="/blog"
                  className="px-8 py-3 rounded-xl glass border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
                >
                  Read Reviews
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
