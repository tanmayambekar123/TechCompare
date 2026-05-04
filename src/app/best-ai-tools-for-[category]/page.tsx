import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Bot, CheckCircle, Star } from 'lucide-react'

interface Props {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  return [
    { category: 'writing' },
    { category: 'coding' },
    { category: 'image-generation' },
    { category: 'productivity' },
    { category: 'research' },
  ]
}

const categoryConfig: Record<string, {
  title: string
  description: string
  topTools: { name: string; reason: string }[]
  tips: string[]
}> = {
  writing: {
    title: 'Writing',
    description: 'Best AI tools for content creation, copywriting, blog posts, and creative writing.',
    topTools: [
      { name: 'Claude', reason: 'Best for long-form, nuanced writing with consistent style' },
      { name: 'ChatGPT', reason: 'Great all-rounder with Canvas for editing' },
      { name: 'Jasper AI', reason: 'Purpose-built for marketing copy' },
      { name: 'Copy.ai', reason: 'Best templates for marketing content' },
    ],
    tips: ['Look for tools with memory/style consistency', 'Check for plagiarism detection', 'Consider SEO optimization features'],
  },
  coding: {
    title: 'Coding',
    description: 'Best AI coding assistants for software development, debugging, and code review.',
    topTools: [
      { name: 'GitHub Copilot', reason: 'Best IDE integration with multi-file edits' },
      { name: 'Claude', reason: 'Best for complex reasoning and large codebases' },
      { name: 'ChatGPT', reason: 'Excellent for explanations and algorithms' },
      { name: 'Cursor', reason: 'Full IDE experience with AI-native editing' },
    ],
    tips: ['Prioritize IDE integration', 'Check supported languages', 'Look for codebase context support'],
  },
  'image-generation': {
    title: 'Image Generation',
    description: 'Best AI image generators for art, design, marketing, and creative projects.',
    topTools: [
      { name: 'Midjourney', reason: 'Best overall quality for artistic images' },
      { name: 'DALL-E 3', reason: 'Best text understanding and prompt adherence' },
      { name: 'Stable Diffusion', reason: 'Most flexible, open-source, free to run' },
      { name: 'Adobe Firefly', reason: 'Best for commercial use (licensed content)' },
    ],
    tips: ['Check commercial licensing terms', 'Consider prompt complexity', 'Look for style consistency features'],
  },
  productivity: {
    title: 'Productivity',
    description: 'AI tools that supercharge your workflow, automate tasks, and boost output.',
    topTools: [
      { name: 'ChatGPT', reason: 'Excellent for task automation and planning' },
      { name: 'Gemini', reason: 'Best Google Workspace integration' },
      { name: 'Notion AI', reason: 'Best in-document AI assistance' },
      { name: 'Microsoft Copilot', reason: 'Best Office 365 integration' },
    ],
    tips: ['Check your existing tool integrations', 'Look for automation capabilities', 'Consider data privacy policies'],
  },
  research: {
    title: 'Research',
    description: 'Best AI tools for academic research, fact-checking, and information synthesis.',
    topTools: [
      { name: 'Perplexity AI', reason: 'Best real-time search with cited sources' },
      { name: 'Claude', reason: 'Best for analyzing large documents (200K context)' },
      { name: 'ChatGPT', reason: 'Good for summarization and analysis' },
      { name: 'Gemini', reason: 'Best deep research with Google integration' },
    ],
    tips: ['Prioritize tools with source citations', 'Look for real-time web access', 'Check for file/document upload support'],
  },
}

async function getAIToolsForCategory(category: string) {
  const categoryMap: Record<string, string> = {
    coding: 'Code Assistant',
    writing: 'General AI Assistant',
    research: 'Research Assistant',
    'image-generation': 'Image Generation',
    productivity: 'General AI Assistant',
  }

  try {
    const dbCategory = categoryMap[category]
    if (!dbCategory) return []
    return await prisma.aITool.findMany({
      where: { OR: [{ category: dbCategory }, { isFeatured: true }] },
      orderBy: { isFeatured: 'desc' },
      take: 6,
    })
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const config = categoryConfig[category]
  const title = config?.title || (category ? String(category) : 'AI')

  return {
    title: `Best AI Tools for ${title} in 2025`,
    description: `Discover the best AI tools for ${title.toLowerCase()} in 2025. Compare features, pricing, and capabilities to find the perfect AI assistant.`,
    keywords: [`best AI for ${category}`, `AI ${category} tools`, 'AI tools comparison', `${category} AI 2025`],
  }
}

export default async function BestAIToolsPage({ params }: Props) {
  const { category } = await params
  const config = categoryConfig[category]
  const tools = await getAIToolsForCategory(category)

  if (!config) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-slate-400">Invalid category</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 px-4 border-b border-white/5 bg-gradient-to-b from-purple-500/5 to-transparent">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20 text-sm text-purple-300 mb-6">
            <Bot className="w-4 h-4" />
            AI Expert Guide — 2025
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Best AI Tools for{' '}
            <span className="gradient-text">{config.title}</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{config.description}</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {/* Top Tools */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Top AI Tools for {config.title}</h2>
          <div className="space-y-4">
            {config.topTools.map((tool, i) => (
              <div key={tool.name} className="glass-card flex items-start gap-4 p-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg font-bold text-white">#{i + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-white text-lg">{tool.name}</h3>
                    {i === 0 && (
                      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-400 text-xs">
                        <Star className="w-3 h-3" />
                        Top Pick
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-sm">{tool.reason}</p>
                </div>
                <Link
                  href={`/compare/${tool.name.toLowerCase().replace(/\s+/g, '-')}-vs-chatgpt`}
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors flex-shrink-0 mt-1"
                >
                  Compare →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Buying Tips */}
        <div className="glass rounded-2xl p-6 border border-purple-500/20">
          <h2 className="font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-purple-400" />
            Expert Tips for {config.title}
          </h2>
          <ul className="space-y-2">
            {config.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-slate-300 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* DB tools */}
        {tools.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Full Comparison</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((tool) => (
                <Link key={tool.id} href={`/ai-tools/${tool.slug}`} className="glass-card p-5 group">
                  <p className="font-semibold text-white group-hover:text-purple-400 transition-colors mb-2">
                    {tool.name}
                  </p>
                  <p className="text-xs text-slate-500 mb-3">{tool.category}</p>
                  <p className="text-sm text-slate-400 mb-3">{tool.pricing.split('/')[0]}</p>
                  <div className="flex flex-wrap gap-1">
                    {tool.features.slice(0, 2).map((f) => (
                      <span key={f} className="px-2 py-0.5 rounded-full bg-white/5 text-xs text-slate-500">{f}</span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Explore others */}
        <div className="glass rounded-2xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Explore Other Categories</h2>
          <div className="flex flex-wrap gap-3">
            {Object.keys(categoryConfig)
              .filter((c) => c !== category)
              .map((c) => (
                <Link
                  key={c}
                  href={`/best-ai-tools-for-${c}`}
                  className="px-4 py-2 rounded-xl glass border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors text-sm"
                >
                  Best AI for {categoryConfig[c].title}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}
