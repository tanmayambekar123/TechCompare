"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import SearchableSelect from "@/components/SearchableSelect";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { RotateCcw, CheckCircle2, XCircle, Star, ChevronRight, Minus } from "lucide-react";
import { aitools, aiToolSpecLabels, popularAIComparisons, AITool } from "@/data/aitools";

function formatAIValue(key: keyof AITool, value: unknown): string | React.ReactElement {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex items-center justify-center gap-1 text-[var(--green)]">
        <CheckCircle2 className="w-4 h-4" /> Yes
      </span>
    ) : (
      <span className="inline-flex items-center justify-center gap-1 text-[var(--red)]">
        <XCircle className="w-4 h-4" /> No
      </span>
    );
  }
  if (key === "codeGeneration") {
    const colorMap: Record<string, string> = {
      Excellent: "text-emerald-600 dark:text-emerald-400 font-semibold",
      "Very Good": "text-indigo-600 dark:text-indigo-400 font-semibold",
      Good: "text-amber-600 dark:text-amber-400",
      Fair: "text-slate-500",
    };
    return <span className={colorMap[String(value)] ?? ""}>{String(value)}</span>;
  }
  return String(value);
}

function AIComparisonContent() {
  const searchParams = useSearchParams();
  const [count, setCount] = useState<number | null>(null);
  const [selected, setSelected] = useState<(string | null)[]>([]);
  const [selectedModels, setSelectedModels] = useState<(string | null)[]>([]);

  useEffect(() => {
    const compareParam = searchParams.get("compare");
    if (compareParam) {
      const ids = compareParam.split(",").filter(Boolean);
      if (ids.length >= 2) {
        setCount(ids.length);
        setSelected(ids);
        setSelectedModels(ids.map((id) => {
          const tool = aitools.find((t) => t.id === id);
          return tool?.modelOptions[0] ?? null;
        }));
      }
    }
  }, [searchParams]);

  function handleCountSelect(n: number) {
    setCount(n);
    setSelected(Array(n).fill(null));
    setSelectedModels(Array(n).fill(null));
  }

  function handleSelect(index: number, id: string) {
    const next = [...selected];
    next[index] = id || null;
    setSelected(next);
    // auto-select first model when tool changes
    const tool = aitools.find((t) => t.id === id);
    const nextModels = [...selectedModels];
    nextModels[index] = tool?.modelOptions[0] ?? null;
    setSelectedModels(nextModels);
  }

  function handleModelSelect(index: number, model: string) {
    const nextModels = [...selectedModels];
    nextModels[index] = model || null;
    setSelectedModels(nextModels);
  }

  const selectedTools = selected.map((id) =>
    id ? aitools.find((t) => t.id === id) ?? null : null
  );
  const anySelected = selectedTools.some(Boolean);
  const filledTools = selectedTools.filter(Boolean) as AITool[];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">AI Tools Comparison</h1>
        <p className="text-[var(--text-muted)]">Compare ChatGPT, Claude, Gemini & more side by side</p>
      </div>

      {/* Step 1 */}
      <section className="mb-8 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">How many tools?</h2>
        <div className="flex gap-3">
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => handleCountSelect(n)}
              className={`w-14 h-14 rounded-xl text-xl font-bold border-2 transition-all ${
                count === n
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105"
                  : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </section>

      {/* Step 2 */}
      {count && (
        <section className="mb-8 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
          <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Select AI tools</h2>
          <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
            {Array.from({ length: count }).map((_, i) => {
              const activeTool = aitools.find((t) => t.id === selected[i]);
              const toolOptions = aitools
                .filter((t) => !selected.includes(t.id) || selected[i] === t.id)
                .map((t) => ({
                  id: t.id,
                  label: t.name,
                  subLabel: t.company,
                  group: t.pricing.split("/")[0].trim(),
                }));
              return (
                <div key={i} className="space-y-3">
                  {/* Label */}
                  <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                    Tool {i + 1}
                  </label>

                  {/* Company / Tool — SearchableSelect */}
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1.5 font-medium">Company &amp; Tool</p>
                    <SearchableSelect
                      options={toolOptions}
                      value={selected[i] ?? null}
                      onChange={(id) => handleSelect(i, id ?? "")}
                      placeholder="Search AI tool…"
                    />
                  </div>

                  {/* Model — button grid */}
                  <div>
                    <p className="text-xs text-[var(--text-muted)] mb-1.5 font-medium">
                      Model {!activeTool && <span className="opacity-50">(select a tool first)</span>}
                    </p>
                    {activeTool ? (
                      <div className="flex flex-col gap-1.5">
                        {activeTool.modelOptions.map((m) => (
                          <button
                            key={m}
                            onClick={() => handleModelSelect(i, m)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                              selectedModels[i] === m
                                ? "bg-indigo-600 border-indigo-600 text-white"
                                : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)]"
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-[var(--border)] p-4 text-center text-xs text-[var(--text-muted)]">
                        Select a tool above to see models
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Comparison */}
      {anySelected && (
        <>
          {/* Logo cards */}
          <div className={`grid gap-4 mb-6 ${filledTools.length === 2 ? "sm:grid-cols-2" : filledTools.length === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
            {selectedTools.map((tool, i) => {
              if (!tool) return (
                <div key={i} className="rounded-2xl border-2 border-dashed border-[var(--border)] h-40 flex items-center justify-center text-[var(--text-muted)] text-sm">Not selected</div>
              );
              return (
                <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
                  <div className="h-32 flex items-center justify-center p-6" style={{ backgroundColor: tool.logoColor + "18" }}>
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={72}
                      height={72}
                      className="object-contain w-16 h-16"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/72x72/${tool.logoColor.replace("#", "")}/ffffff?text=${encodeURIComponent(tool.name[0])}`;
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-bold text-[var(--text)] text-base">{tool.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">{tool.company}</p>
                    {selectedModels[i] && (
                      <p className="text-xs font-semibold text-indigo-600 mt-1.5 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-full inline-block">
                        {selectedModels[i]}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Specs table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)]">Capabilities</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead>
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-44">Feature</th>
                    {selectedTools.map((tool, i) => (
                      <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">
                        {tool ? tool.name : <span className="text-[var(--text-muted)] font-normal italic">Not selected</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {aiToolSpecLabels.map(({ key, label }, rowIdx) => (
                    <tr key={key} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                      <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap">{label}</td>
                      {selectedTools.map((tool, i) => {
                        if (!tool) return <td key={i} className="px-5 py-3.5 text-center"><Minus className="w-4 h-4 text-[var(--text-muted)] mx-auto" /></td>;
                        return (
                          <td key={i} className="px-5 py-3.5 text-center text-sm text-[var(--text)]">
                            {formatAIValue(key, tool[key])}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)] flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" /> Standout Features
              </h3>
            </div>
            <div className={`grid divide-x divide-[var(--border)] ${filledTools.length === 2 ? "grid-cols-2" : filledTools.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedTools.map((tool, i) => (
                <div key={i} className="p-5">
                  {tool ? (
                    <>
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-5 h-5 rounded" style={{ backgroundColor: tool.logoColor }}></div>
                        <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{tool.name}</p>
                      </div>
                      <ul className="space-y-2">
                        {tool.features.map((f, fi) => (
                          <li key={fi} className="flex items-start gap-2 text-sm text-[var(--text)]">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : <p className="text-[var(--text-muted)] text-sm italic">No tool selected</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => { setCount(null); setSelected([]); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all text-sm font-medium"
            >
              <RotateCcw className="w-4 h-4" /> Start Over
            </button>
          </div>
        </>
      )}

      {/* Popular */}
      <section className="mt-16">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" /> Popular AI Tool Comparisons
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularAIComparisons.map(({ slug, label, ids }) => (
            <button
              key={slug}
              onClick={() => { setCount(ids.length); setSelected(ids); }}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all text-left"
            >
              <p className="text-sm font-medium text-[var(--text)]">{label}</p>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Browse all AI tools CTA */}
      <section className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-[var(--text)] mb-1">Browse All AI Tools</p>
          <p className="text-sm text-[var(--text-muted)]">See all AI assistants by company — launch dates, capabilities & access links</p>
        </div>
        <Link href="/ai-tools/all" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          View All AI Tools <ChevronRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}

export default function AICompareTool() {
  return (
    <Suspense>
      <AIComparisonContent />
    </Suspense>
  );
}
