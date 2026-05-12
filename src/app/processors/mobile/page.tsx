"use client";

import { useState } from "react";
import Link from "next/link";
import { Crown, CheckCircle2 } from "lucide-react";
import { mobileProcessors } from "@/data/processors/mobile";
import type { Processor } from "@/data/processors/types";
import { processorSpecLabels } from "@/data/processors/meta";

const CHART_COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

function getBenchmarkWinner(key: keyof Processor["benchmarks"], list: (Processor | null)[]): number | null {
  const filled = list.filter(Boolean) as Processor[];
  if (filled.length < 2) return null;
  const vals = filled.map((p) => p.benchmarks[key] ?? 0);
  const max = Math.max(...vals);
  const idx = list.findIndex((p) => p && (p.benchmarks[key] ?? 0) === max);
  return idx >= 0 ? idx : null;
}

export default function MobileProcessorsPage() {
  const [selected, setSelected] = useState<(string | null)[]>([null, null]);
  const [count, setCount] = useState(2);

  const sorted = [...mobileProcessors].sort((a, b) => b.overallScore - a.overallScore);
  const brands = [...new Set(sorted.map((p) => p.brand))];

  const selectedProcessors = selected.slice(0, count).map((id) =>
    id ? mobileProcessors.find((p) => p.id === id) ?? null : null
  );
  const anySelected = selectedProcessors.some(Boolean);

  const benchmarkKeys: { key: keyof Processor["benchmarks"]; label: string }[] = [
    { key: "singleCore", label: "Single-Core" },
    { key: "multiCore", label: "Multi-Core" },
    { key: "gpu", label: "GPU Score" },
    { key: "aiOps", label: "AI (TOPS)" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-8">
        <div className="text-xs text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
          <Link href="/processors" className="hover:text-indigo-600 transition-colors">Processors</Link>
          <span>/</span><span className="text-[var(--text)]">Mobile</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">Mobile Processor Comparison</h1>
        <p className="text-[var(--text-muted)]">Compare Snapdragon, Apple, Dimensity, Tensor & Exynos chips side by side</p>
      </div>

      {/* Count */}
      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">How many chips to compare?</h2>
        <div className="flex gap-3">
          {[2, 3, 4].map((n) => (
            <button key={n} onClick={() => { setCount(n); setSelected(Array(n).fill(null)); }}
              className={`w-14 h-14 rounded-xl text-xl font-bold border-2 transition-all ${count === n ? "bg-indigo-600 border-indigo-600 text-white scale-105" : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400"}`}>
              {n}
            </button>
          ))}
        </div>
      </section>

      {/* Selector */}
      <section className="mb-8 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Select processors</h2>
        <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="space-y-2">
              <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Chip {i + 1}</label>
              <select value={selected[i] ?? ""}
                onChange={(e) => { const next = [...selected]; next[i] = e.target.value || null; setSelected(next); }}
                className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition-all cursor-pointer">
                <option value="">— Select chip —</option>
                {brands.map((brand) => (
                  <optgroup key={brand} label={brand}>
                    {sorted.filter((p) => p.brand === brand && (!selected.includes(p.id) || selected[i] === p.id))
                      .map((p) => (
                        <option key={p.id} value={p.id}>{p.name} ({p.year})</option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison */}
      {anySelected && (
        <>
          {/* Benchmark bars */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
            <h3 className="font-semibold text-[var(--text)] mb-6">Benchmark Scores</h3>
            <div className="space-y-5">
              {benchmarkKeys.map(({ key, label }) => (
                <div key={key}>
                  <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide mb-2">{label}</p>
                  <div className="space-y-1.5">
                    {selectedProcessors.map((p, i) => {
                      if (!p) return null;
                      const score = p.benchmarks[key] ?? 0;
                      const allScores = selectedProcessors.filter(Boolean).map((sp) => sp!.benchmarks[key] ?? 0);
                      const max = Math.max(...allScores);
                      const isWinner = score === max && allScores.filter((s) => s === max).length === 1;
                      return (
                        <div key={i} className="flex items-center gap-3">
                          <span className="text-xs text-[var(--text-muted)] w-36 truncate shrink-0">{p.name}</span>
                          <div className="flex-1 h-3 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                            <div className="h-full rounded-full transition-all duration-700"
                              style={{ width: `${(score / 100) * 100}%`, backgroundColor: CHART_COLORS[i] }} />
                          </div>
                          <div className="flex items-center gap-1 w-16 shrink-0">
                            {isWinner && <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                            <span className={`text-xs font-bold ${isWinner ? "text-[var(--green)]" : "text-[var(--text-muted)]"}`}>{score}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Spec table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)]">Full Specifications</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead className="sticky top-0 z-10 bg-[var(--bg-card)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-40">Spec</th>
                    {selectedProcessors.map((p, i) => (
                      <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">
                        {p ? p.name : <span className="text-[var(--text-muted)] font-normal italic">Not selected</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {processorSpecLabels.map(({ key, label }, rowIdx) => (
                    <tr key={key} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                      <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)]">{label}</td>
                      {selectedProcessors.map((p, i) => (
                        <td key={i} className="px-5 py-3.5 text-center text-sm text-[var(--text)]">
                          {p ? String((p as unknown as Record<string, unknown>)[key] ?? "—") : "—"}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Used in row */}
                  <tr className="border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors">
                    <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)]">Used In</td>
                    {selectedProcessors.map((p, i) => (
                      <td key={i} className="px-5 py-3.5 text-center text-xs text-[var(--text-muted)]">
                        {p ? p.usedIn.join(", ") : "—"}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)]">Key Highlights</h3>
            </div>
            <div className={`grid divide-x divide-[var(--border)] ${selectedProcessors.filter(Boolean).length === 2 ? "grid-cols-2" : selectedProcessors.filter(Boolean).length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedProcessors.map((p, i) => (
                <div key={i} className="p-5">
                  {p ? (
                    <>
                      <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{p.name}</p>
                      <ul className="space-y-2">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : <p className="text-[var(--text-muted)] text-sm italic">Not selected</p>}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* All chips grid */}
      <section className="mt-16">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6">All Mobile Processors</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mobileProcessors.sort((a, b) => b.overallScore - a.overallScore).map((p) => (
            <Link key={p.id} href={`/processors/${p.id}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-0.5 transition-all">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">{p.brand}</span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-xs"
                  style={{ backgroundColor: p.color }}>{p.overallScore}</div>
              </div>
              <p className="font-bold text-[var(--text)] text-sm mb-1">{p.name}</p>
              <p className="text-xs text-[var(--text-muted)]">{p.process} · {p.year}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
