import type { Metadata } from "next";
import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";
import { ArrowLeft, CheckCircle2, XCircle, ExternalLink, Star, Calendar } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { aitools } from "@/data/aitools";

export async function generateStaticParams() {
  return aitools.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const tool = aitools.find((t) => t.id === id);
  if (!tool) return { title: "AI Tool | TechCompare" };
  return {
    title: `${tool.name} Review — Features, Pricing & Models (2025)`,
    description: `${tool.name} by ${tool.company}: ${tool.pricing}. Context window: ${tool.contextWindow}. Best for: ${tool.bestFor}. Full review and comparison.`,
    alternates: { canonical: `https://techcompare.in/ai-tools/${tool.id}` },
  };
}

export default async function AIToolDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const tool = aitools.find((t) => t.id === id);

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">AI Tool not found</h1>
        <Link href="/ai-tools" className="text-indigo-600 hover:underline">← Back to AI Tools</Link>
      </div>
    );
  }

  const capabilities = [
    { label: "Web Search", val: tool.webSearch },
    { label: "Image Generation", val: tool.imageGeneration },
    { label: "Image Understanding", val: tool.imageUnderstanding },
    { label: "Voice Mode", val: tool.voiceMode },
    { label: "API Available", val: tool.apiAvailable },
    { label: "Multimodal", val: tool.multimodal },
    { label: "Free Tier", val: tool.freeTier },
  ];

  const others = aitools.filter((t) => t.id !== tool.id).slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": tool.name,
        "operatingSystem": "Web, iOS, Android",
        "applicationCategory": "AIApplication",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD", "description": tool.pricing },
        "description": `${tool.name} by ${tool.company}: ${tool.bestFor}`,
      }} />

      <Breadcrumbs crumbs={[{ label: "AI Tools", href: "/ai-tools" }, { label: tool.name }]} />

      <div className="grid lg:grid-cols-[280px_1fr] gap-10 mb-12">
        {/* Left */}
        <div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-4">
            <div className="h-40 flex items-center justify-center" style={{ backgroundColor: tool.logoColor + "18" }}>
              <FallbackImage src={tool.logo} alt={tool.name} width={80} height={80} className="w-20 h-20 object-contain"
                fallbackSrc={`https://placehold.co/80x80/${tool.logoColor.replace("#","")}/ffffff?text=${tool.name[0]}`} />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">{tool.company}</p>
              <p className="text-2xl font-black text-[var(--text)] mb-1">{tool.name}</p>
              <p className="text-sm text-[var(--text-muted)] mb-3">{tool.pricing}</p>
              {tool.freeTier && <span className="inline-block text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-semibold px-3 py-1 rounded-full mb-4">Free tier available</span>}
            </div>
          </div>

          {/* Launch date */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 mb-4">
            <h3 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-indigo-500" /> Launched
            </h3>
            <p className="text-xl font-bold text-[var(--text)]">{tool.launchDate}</p>
          </div>

          {/* Capability pills */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 mb-4">
            <h3 className="font-semibold text-[var(--text)] mb-3">Capabilities</h3>
            <div className="space-y-2">
              {capabilities.map(({ label, val }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-[var(--text-muted)]">{label}</span>
                  {val ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <XCircle className="w-4 h-4 text-[var(--text-muted)] opacity-40" />}
                </div>
              ))}
            </div>
          </div>

          {/* Access links */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h3 className="font-semibold text-[var(--text)] mb-3">Access Links</h3>
            <div className="space-y-2">
              {tool.accessLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group">
                  <span className="text-sm font-medium text-[var(--text)]">{link.name}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-indigo-600" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)] mb-1">{tool.name}</h1>
          <p className="text-[var(--text-muted)] mb-6">by {tool.company} · Best for: {tool.bestFor}</p>

          {/* Key specs */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]"><h2 className="font-semibold text-[var(--text)]">Specifications</h2></div>
            <div className="divide-y divide-[var(--border)]">
              {[
                { label: "Pricing", val: tool.pricing },
                { label: "Base Model", val: tool.model },
                { label: "Context Window", val: tool.contextWindow },
                { label: "Code Generation", val: tool.codeGeneration },
                { label: "Best For", val: tool.bestFor },
              ].map(({ label, val }) => (
                <div key={label} className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                  <span className="text-sm text-[var(--text-muted)] w-40 shrink-0">{label}</span>
                  <span className="text-sm font-medium text-[var(--text)]">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Available models */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 mb-6">
            <h2 className="font-semibold text-[var(--text)] mb-4">Available Models</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {tool.modelOptions.map((m) => (
                <div key={m} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)]">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: tool.logoColor }} />
                  <span className="text-sm text-[var(--text)]">{m}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h2 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-amber-500" /> Standout Features
            </h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {tool.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Compare with others */}
      <div className="pt-6 border-t border-[var(--border)] mb-8">
        <h3 className="font-semibold text-[var(--text)] mb-4">Compare {tool.name} with others</h3>
        <div className="flex flex-wrap gap-3">
          {others.map((t) => (
            <Link key={t.id} href={`/ai-tools?compare=${tool.id},${t.id}`}
              className="text-sm px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-indigo-300 hover:text-indigo-600 transition-all">
              {tool.name} vs {t.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <Link href="/ai-tools" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Compare AI Tools
        </Link>
        <Link href="/ai-tools/all" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> All AI Tools
        </Link>
      </div>
    </div>
  );
}
