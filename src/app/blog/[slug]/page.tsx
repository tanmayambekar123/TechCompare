import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Calendar, Tag, ArrowLeft, BookOpen } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

async function getPost(slug: string) {
  try {
    return await prisma.blogPost.findUnique({ where: { slug } })
  } catch {
    return null
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.metaDesc,
    keywords: post.tags.join(', '),
    openGraph: {
      title: post.title,
      description: post.metaDesc,
      type: 'article',
      publishedTime: post.publishedAt.toISOString(),
    },
  }
}

function renderContent(content: string) {
  const lines = content.split('\n')
  return lines.map((line, i) => {
    if (line.startsWith('# ')) {
      return <h1 key={i} className="text-3xl font-bold text-white mt-8 mb-4">{line.slice(2)}</h1>
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} className="text-2xl font-bold text-white mt-8 mb-4 pb-2 border-b border-white/10">{line.slice(3)}</h2>
    }
    if (line.startsWith('### ')) {
      return <h3 key={i} className="text-xl font-semibold text-white mt-6 mb-3">{line.slice(4)}</h3>
    }
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} className="font-bold text-blue-300 my-2">{line.slice(2, -2)}</p>
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      return (
        <li key={i} className="text-slate-300 ml-4 my-1.5 list-disc leading-relaxed">
          {line.slice(2)}
        </li>
      )
    }
    if (line.trim() === '') return <br key={i} />
    return <p key={i} className="text-slate-300 leading-relaxed my-3">{line}</p>
  })
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)

  if (!post) {
    notFound()
  }

  const categoryColors: Record<string, string> = {
    smartphones: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    laptops: 'bg-green-500/20 text-green-400 border-green-500/30',
    'ai-tools': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Back */}
        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-medium border capitalize ${categoryColors[post.category] || 'bg-white/10 text-slate-400 border-white/10'}`}>
              {post.category.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1 text-slate-500 text-sm">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            {post.metaDesc}
          </p>
        </div>

        {/* Content */}
        <article className="glass rounded-2xl p-8 mb-8">
          <div className="prose-custom">
            {renderContent(post.content)}
          </div>
        </article>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400">
              <Tag className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>

        {/* Related - back to blog */}
        <div className="mt-12 glass rounded-2xl p-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-orange-400" />
          </div>
          <div>
            <p className="font-medium text-white mb-1">More Tech Articles</p>
            <p className="text-slate-400 text-sm">Explore our full collection of reviews and guides.</p>
          </div>
          <Link href="/blog" className="ml-auto px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0">
            View All
          </Link>
        </div>
      </div>
    </div>
  )
}
