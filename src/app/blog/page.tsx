import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight, BookOpen } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog — Smartphone, Laptop & AI News",
  description: "Latest smartphone reviews, laptop comparisons, AI tool guides, and upcoming device leaks. Stay ahead with TechCompare.",
};

const categoryStyle: Record<string, string> = {
  Smartphones: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  Laptops: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  "AI Tools": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  Comparison: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2 flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-indigo-600" /> Blog
        </h1>
        <p className="text-[var(--text-muted)]">Reviews, comparisons, leaks & guides — updated regularly</p>
      </div>

      {/* Featured post */}
      <Link href={`/blog/${featured.slug}`} className="group block rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-xl hover:border-indigo-300 dark:hover:border-indigo-700 transition-all mb-10">
        <div className="grid md:grid-cols-2">
          <div className="relative h-56 md:h-auto">
            <FallbackImage
              src={featured.image}
              fallbackSrc={`https://placehold.co/800x400/4f46e5/ffffff?text=${encodeURIComponent(featured.title.slice(0, 20))}`}
              alt={featured.title}
              width={800}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryStyle[featured.category]}`}>
                {featured.category}
              </span>
              <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                <Clock className="w-3 h-3" /> {featured.readTime}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-[var(--text)] mb-3 group-hover:text-indigo-600 transition-colors">
              {featured.title}
            </h2>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-4">{featured.excerpt}</p>
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
              Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>

      {/* Rest of posts */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {rest.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="h-44 overflow-hidden">
              <FallbackImage
                src={post.image}
                fallbackSrc={`https://placehold.co/400x220/4f46e5/ffffff?text=${encodeURIComponent(post.title.slice(0, 15))}`}
                alt={post.title}
                width={400}
                height={220}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${categoryStyle[post.category]}`}>
                  {post.category}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{post.date}</span>
              </div>
              <h3 className="font-bold text-[var(--text)] text-sm leading-snug mb-2 group-hover:text-indigo-600 transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">{post.excerpt}</p>
              <p className="text-xs font-medium text-indigo-600 mt-3 flex items-center gap-1">
                <Clock className="w-3 h-3" /> {post.readTime}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
