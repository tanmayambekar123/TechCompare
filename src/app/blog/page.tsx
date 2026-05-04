import { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { BookOpen, Calendar, Tag } from 'lucide-react'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tech Blog - Reviews, Comparisons & Buying Guides',
  description: 'Expert tech reviews, comparison articles, and buying guides. Stay up to date with the latest in smartphones, laptops, and AI tools.',
}

async function getBlogPosts() {
  try {
    return await prisma.blogPost.findMany({
      orderBy: { publishedAt: 'desc' },
    })
  } catch {
    return []
  }
}

const categoryColors: Record<string, string> = {
  smartphones: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  laptops: 'bg-green-500/20 text-green-400 border-green-500/30',
  'ai-tools': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 px-4 border-b border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-orange-400" />
            </div>
            <h1 className="text-3xl font-bold text-white">Tech Blog</h1>
          </div>
          <p className="text-slate-400 max-w-xl">
            Expert reviews, comparison guides, and buying advice for the latest tech.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {posts.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg font-medium mb-2">No blog posts yet</p>
            <p className="text-slate-600 text-sm">Connect a database and run the seed script.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="glass-card p-6 flex flex-col gap-4 group">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border capitalize ${categoryColors[post.category] || 'bg-white/10 text-slate-400 border-white/10'}`}>
                    {post.category.replace('-', ' ')}
                  </span>
                  <div className="flex items-center gap-1 text-slate-600 text-xs">
                    <Calendar className="w-3 h-3" />
                    {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>

                <h2 className="font-bold text-white text-lg leading-snug group-hover:text-blue-400 transition-colors line-clamp-3">
                  {post.title}
                </h2>

                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                  {post.metaDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="flex items-center gap-1 text-xs text-slate-600">
                      <Tag className="w-2.5 h-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
