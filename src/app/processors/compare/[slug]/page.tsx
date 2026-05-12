import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trophy, Cpu } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { processors } from "@/data/processors";

export const revalidate = 86400;
export const dynamicParams = true;

const popularProcessorPairs: [string, string][] = [
  // Apple vs Apple
  ["apple-a18-pro", "apple-a18"],
  ["apple-a18-pro", "apple-a17-pro"],
  ["apple-a17-pro", "apple-a18-pro"],
  ["apple-a19-pro", "apple-a18-pro"],
  ["apple-a19", "apple-a18"],
  // Apple vs Snapdragon
  ["apple-a18-pro", "snapdragon-8-elite"],
  ["apple-a18-pro", "snapdragon-8-gen-3"],
  ["apple-a17-pro", "snapdragon-8-gen-3"],
  ["apple-a19-pro", "snapdragon-8-elite-gen2"],
  // Snapdragon lineup
  ["snapdragon-8-elite", "snapdragon-8-gen-3"],
  ["snapdragon-8-gen-3", "snapdragon-8-gen-2"],
  ["snapdragon-8-elite-gen2", "snapdragon-8-elite"],
  ["snapdragon-8-elite", "dimensity-9400"],
  ["snapdragon-8-gen-3", "dimensity-9400"],
  // Dimensity
  ["dimensity-9400", "snapdragon-8-elite"],
  ["dimensity-8300-ultra", "snapdragon-7s-gen2"],
  // Google Tensor
  ["google-tensor-g4", "snapdragon-8-gen-3"],
  ["google-tensor-g5", "snapdragon-8-elite"],
  ["google-tensor-g5", "apple-a18-pro"],
  ["google-tensor-g4", "google-tensor-g3"],
  // Mid-range
  ["snapdragon-7s-gen2", "snapdragon-4-gen2"],
  ["dimensity-8300-ultra", "snapdragon-8-gen-2"],
  // Laptop chips
  ["apple-m4", "apple-m3"],
  ["apple-m5", "apple-m4"],
  ["apple-m4", "intel-core-ultra-7-165h"],
  ["apple-m4", "intel-core-ultra-7-268v"],
  ["apple-m4", "amd-ryzen-9-8945hs"],
  ["apple-m3", "intel-core-ultra-7-165h"],
  ["intel-core-ultra-7-268v", "intel-core-ultra-7-165h"],
  ["intel-core-ultra-7-165h", "amd-ryzen-9-8945hs"],
  ["amd-ryzen-9-8945hs", "amd-ryzen-7-7745hx"],
  ["amd-ryzen-ai-9-hx-370", "amd-ryzen-9-8945hs"],
  ["snapdragon-x-elite", "intel-core-ultra-7-165h"],
  ["snapdragon-x-elite", "apple-m3"],
  ["intel-core-i5-1335u", "intel-core-ultra-5-125h"],
  ["intel-core-ultra-5-125h", "intel-core-ultra-7-165h"],
];

function parseSlug(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx === -1) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  return popularProcessorPairs.map(([a, b]) => ({ slug: `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) return { title: "Processor Comparison" };
  const [p1, p2] = ids.map((id) => processors.find((p) => p.id === id));
  if (!p1 || !p2) return { title: "Processor Comparison" };
  const title = `${p1.name} vs ${p2.name} — Processor Benchmark Comparison 2025`;
  const description = `Compare ${p1.name} vs ${p2.name}: single-core, multi-core, GPU scores, AI ops and real-world performance benchmarks.`;
  return {
    title, description,
    alternates: { canonical: `https://techcompare.in/processors/compare/${slug}` },
  };
}

function BenchBar({ label, a, b, unit = "" }: { label: string; a: number; b: number; unit?: string }) {
  const maxVal = Math.max(a, b, 1);
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold text-[var(--text-muted)] uppercase mb-2">{label}</p>
      <div className="space-y-2">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-indigo-600 font-medium">Device 1</span>
            <span className={`font-bold ${a > b ? "text-indigo-600" : "text-[var(--text)]"}`}>{a.toLocaleString()}{unit}</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${(a / maxVal) * 100}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-cyan-600 font-medium">Device 2</span>
            <span className={`font-bold ${b > a ? "text-cyan-600" : "text-[var(--text)]"}`}>{b.toLocaleString()}{unit}</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
            <div className="h-full rounded-full bg-cyan-500 transition-all" style={{ width: `${(b / maxVal) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ProcessorComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) notFound();
  const [proc1, proc2] = ids.map((id) => processors.find((p) => p.id === id));
  if (!proc1 || !proc2) notFound();

  const winner = proc1.overallScore > proc2.overallScore ? proc1 : proc2.overallScore > proc1.overallScore ? proc2 : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "name": `${proc1.name} vs ${proc2.name}` }} />
      <Breadcrumbs crumbs={[{ label: "Processors", href: "/processors/mobile" }, { label: `${proc1.name} vs ${proc2.name}` }]} />

      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Cpu className="w-6 h-6 text-indigo-500" />
          <h1 className="text-2xl md:text-3xl font-black text-[var(--text)]">
            {proc1.name} <span className="text-indigo-500">vs</span> {proc2.name}
          </h1>
        </div>
        <p className="text-[var(--text-muted)] text-sm">Benchmark Comparison 2025</p>
        {winner && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold">
            <Trophy className="w-4 h-4" /> Faster: {winner.name}
          </div>
        )}
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[proc1, proc2].map((proc, i) => {
          const color = i === 0 ? "#4f46e5" : "#06b6d4";
          return (
            <div key={proc.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-xs text-[var(--text-muted)] font-semibold">{proc.brand}</p>
                  <p className="font-bold text-[var(--text)]">{proc.name}</p>
                </div>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: color }}>
                  {proc.overallScore}
                </div>
              </div>
              <div className="space-y-1 text-xs text-[var(--text-muted)]">
                <p><span className="font-medium">Process:</span> {proc.process}</p>
                <p><span className="font-medium">CPU Config:</span> {proc.cpuConfig}</p>
                <p><span className="font-medium">Category:</span> {proc.category}</p>
                <p><span className="font-medium">Year:</span> {proc.year}</p>
                {winner?.id === proc.id && <p className="text-amber-600 font-bold mt-2">🏆 Higher overall score</p>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Benchmarks */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
        <h2 className="font-bold text-[var(--text)] mb-2">Benchmark Scores</h2>
        <div className="flex gap-6 text-xs text-[var(--text-muted)] mb-6">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" />{proc1.name}</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-cyan-500 inline-block" />{proc2.name}</span>
        </div>
        <BenchBar label="Single-Core" a={proc1.benchmarks.singleCore} b={proc2.benchmarks.singleCore} />
        <BenchBar label="Multi-Core" a={proc1.benchmarks.multiCore} b={proc2.benchmarks.multiCore} />
        <BenchBar label="GPU Score" a={proc1.benchmarks.gpu} b={proc2.benchmarks.gpu} />
        <BenchBar label="AI / NPU" a={proc1.benchmarks.aiOps ?? 0} b={proc2.benchmarks.aiOps ?? 0} unit=" TOPS" />
      </div>

      {/* Spec table */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)]">Specifications</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs text-[var(--text-muted)] uppercase w-28">Spec</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-indigo-600">{proc1.name}</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-cyan-600">{proc2.name}</th>
            </tr>
          </thead>
          <tbody>
            {([
              ["Brand", proc1.brand, proc2.brand],
              ["Process Node", proc1.process, proc2.process],
              ["CPU Config", proc1.cpuConfig, proc2.cpuConfig],
              ["Category", proc1.category, proc2.category],
              ["Year", String(proc1.year), String(proc2.year)],
              ["Overall Score", String(proc1.overallScore), String(proc2.overallScore)],
            ] as [string, string, string][]).map(([label, v1, v2], ri) => (
              <tr key={label} className={`border-b border-[var(--border)] ${ri % 2 ? "bg-[var(--bg-subtle)]/40" : ""}`}>
                <td className="px-5 py-3 text-xs font-medium text-[var(--text-muted)]">{label}</td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">{v1}</td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">{v2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Used In */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[proc1, proc2].map((proc, i) => (
          <div key={proc.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{proc.name} — Used In</p>
            <ul className="space-y-1">
              {proc.usedIn.map((device) => (
                <li key={device} className="text-sm text-[var(--text)] flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${i === 0 ? "bg-indigo-500" : "bg-cyan-500"}`} />{device}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Related */}
      <div className="mb-8">
        <h3 className="font-bold text-[var(--text)] mb-4">Related Processor Comparisons</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {popularProcessorPairs
            .filter(([a, b]) => (a === proc1.id || b === proc1.id || a === proc2.id || b === proc2.id) && `${a}-vs-${b}` !== slug)
            .slice(0, 6)
            .map(([a, b]) => {
              const pa = processors.find((p) => p.id === a);
              const pb = processors.find((p) => p.id === b);
              if (!pa || !pb) return null;
              return (
                <Link key={`${a}-vs-${b}`} href={`/processors/compare/${a}-vs-${b}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 transition-all text-sm">
                  <span className="text-[var(--text)] font-medium">{pa.name} vs {pb.name}</span>
                  <span className="text-indigo-500 shrink-0">→</span>
                </Link>
              );
            })}
        </div>
      </div>

      <Link href="/processors/mobile" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Compare more processors
      </Link>
    </div>
  );
}
