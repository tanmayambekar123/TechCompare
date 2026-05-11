import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Cpu } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { processors, processorSpecLabels } from "@/data/processors";

export async function generateStaticParams() {
  return processors.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const proc = processors.find((p) => p.id === id);
  if (!proc) return { title: "Processor | TechCompare" };
  return {
    title: `${proc.name} Specs, Benchmarks & Review (${proc.year})`,
    description: `${proc.name}: ${proc.cpuConfig}, ${proc.process}, ${proc.gpuName}. Used in: ${proc.usedIn.join(", ")}. Benchmark scores and full specifications.`,
    alternates: { canonical: `https://techcompare.in/processors/${proc.id}` },
  };
}

export default async function ProcessorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const proc = processors.find((p) => p.id === id);

  if (!proc) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Processor not found</h1>
        <Link href="/processors" className="text-indigo-600 hover:underline">← Back to Processors</Link>
      </div>
    );
  }

  const similarChips = processors.filter((p) => p.id !== proc.id && p.brand === proc.brand && p.category === proc.category).slice(0, 3);
  const compareLink = `/processors/${proc.category}?compare=${proc.id}`;

  const benchmarks = [
    { label: "Single-Core", score: proc.benchmarks.singleCore },
    { label: "Multi-Core", score: proc.benchmarks.multiCore },
    { label: "GPU Score", score: proc.benchmarks.gpu },
    ...(proc.benchmarks.aiOps ? [{ label: `AI Engine (${proc.benchmarks.aiOps} TOPS)`, score: Math.min(proc.benchmarks.aiOps, 100) }] : []),
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "name": proc.name,
        "description": `${proc.name}: ${proc.cpuConfig}, ${proc.process}`,
        "brand": { "@type": "Brand", "name": proc.brand },
      }} />

      <Breadcrumbs crumbs={[
        { label: "Processors", href: "/processors" },
        { label: proc.category === "mobile" ? "Mobile" : "Laptop", href: proc.category === "mobile" ? "/processors/mobile" : "/processors/laptop" },
        { label: proc.name },
      ]} />

      <div className="grid lg:grid-cols-[300px_1fr] gap-10 mb-12">
        {/* Left — score card */}
        <div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: proc.color }}>
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">{proc.brand} · {proc.generation}</p>
            <h1 className="text-2xl font-black text-[var(--text)] mb-1">{proc.name}</h1>
            <p className="text-sm text-[var(--text-muted)] mb-4">{proc.process} · {proc.year}</p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-xl"
                style={{ backgroundColor: proc.color }}>
                {proc.overallScore}
              </div>
              <div>
                <p className="text-xs text-[var(--text-muted)]">TechCompare Score</p>
                <p className="text-sm font-semibold text-[var(--text)]">out of 100</p>
              </div>
            </div>
            <Link href={compareLink} className="block w-full text-center px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all">
              Compare with Another Chip
            </Link>
          </div>

          {/* Benchmarks */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h3 className="font-semibold text-[var(--text)] mb-4">Benchmark Scores</h3>
            <div className="space-y-3">
              {benchmarks.map(({ label, score }) => (
                <div key={label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--text-muted)]">{label}</span>
                    <span className="font-bold text-[var(--text)]">{score}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, backgroundColor: proc.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — specs + features */}
        <div>
          <h2 className="text-2xl font-bold text-[var(--text)] mb-1">{proc.name}</h2>
          <p className="text-[var(--text-muted)] mb-6">{proc.category === "mobile" ? "Mobile SoC" : "Laptop Processor"} · {proc.generation}</p>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)]">Full Specifications</h3>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {processorSpecLabels.map(({ key, label }) => (
                <div key={key} className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                  <span className="text-sm text-[var(--text-muted)] w-40 shrink-0">{label}</span>
                  <span className="text-sm font-medium text-[var(--text)]">{String((proc as unknown as Record<string, unknown>)[key] ?? "—")}</span>
                </div>
              ))}
              <div className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                <span className="text-sm text-[var(--text-muted)] w-40 shrink-0">Transistors</span>
                <span className="text-sm font-medium text-[var(--text)]">{proc.transistors ?? "Not disclosed"}</span>
              </div>
              <div className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                <span className="text-sm text-[var(--text-muted)] w-40 shrink-0">Used In</span>
                <span className="text-sm font-medium text-[var(--text)]">{proc.usedIn.join(", ")}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h3 className="font-semibold text-[var(--text)] mb-4">Key Features</h3>
            <ul className="grid sm:grid-cols-2 gap-2">
              {proc.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {similarChips.length > 0 && (
        <div>
          <h3 className="font-bold text-[var(--text)] text-lg mb-4">Other {proc.brand} Chips</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {similarChips.map((c) => (
              <Link key={c.id} href={`/processors/${c.id}`}
                className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xs shrink-0" style={{ backgroundColor: c.color }}>{c.overallScore}</div>
                <div>
                  <p className="font-semibold text-[var(--text)] text-sm">{c.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{c.year} · {c.process}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-10">
        <Link href="/processors" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> All Processors
        </Link>
      </div>
    </div>
  );
}
