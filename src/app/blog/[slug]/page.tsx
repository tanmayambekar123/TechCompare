import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { blogPosts } from "@/data/blog";

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Blog | TechCompare" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt },
  };
}

const categoryStyle: Record<string, string> = {
  Smartphones: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  Laptops: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  "AI Tools": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  Comparison: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("## ")) {
      elements.push(<h2 key={i} className="text-2xl font-bold text-[var(--text)] mt-8 mb-4">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i} className="text-lg font-bold text-[var(--text)] mt-6 mb-3">{line.slice(4)}</h3>);
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="space-y-1.5 mb-4 ml-4">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-[var(--text-muted)] text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
              <span dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, "<strong class='text-[var(--text)] font-semibold'>$1</strong>") }} />
            </li>
          ))}
        </ul>
      );
      continue;
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
    } else {
      elements.push(
        <p key={i} className="text-[var(--text-muted)] leading-relaxed mb-3"
          dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, "<strong class='text-[var(--text)] font-semibold'>$1</strong>") }}
        />
      );
    }
    i++;
  }
  return elements;
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Article not found</h1>
        <Link href="/blog" className="text-indigo-600 hover:underline">← Back to Blog</Link>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== slug && p.category === post.category).slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title.slice(0, 40) + "…" }]} />

      {/* Hero image */}
      <div className="rounded-2xl overflow-hidden border border-[var(--border)] mb-8 h-72">
        <FallbackImage
          src={post.image}
          fallbackSrc={`https://placehold.co/800x400/4f46e5/ffffff?text=${encodeURIComponent(post.title.slice(0, 20))}`}
          alt={post.title}
          width={800}
          height={400}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryStyle[post.category]}`}>
          {post.category}
        </span>
        <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5" /> {post.date}
        </span>
        <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> {post.readTime}
        </span>
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-4 leading-tight">{post.title}</h1>
      <p className="text-lg text-[var(--text-muted)] mb-10 leading-relaxed border-l-4 border-indigo-500 pl-4">{post.excerpt}</p>

      {/* Content */}
      <article className="prose-sm max-w-none">
        {renderMarkdown(post.content)}
      </article>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-14 pt-8 border-t border-[var(--border)]">
          <h3 className="font-bold text-[var(--text)] text-lg mb-5">Related Articles</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 hover:shadow-md transition-all">
                <div className="w-16 h-14 rounded-lg overflow-hidden shrink-0">
                  <FallbackImage
                    src={p.image}
                    fallbackSrc={`https://placehold.co/64x56/4f46e5/ffffff?text=Blog`}
                    alt={p.title}
                    width={64}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text)] group-hover:text-indigo-600 transition-colors leading-snug">{p.title}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">{p.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    </div>
  );
}
