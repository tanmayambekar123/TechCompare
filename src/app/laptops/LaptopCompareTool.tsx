"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { RotateCcw, CheckCircle2, Star, ChevronRight, Share2, Clock, Trophy, Crown, ChevronDown, ChevronUp, Laptop as LaptopIcon } from "lucide-react";
import { motion } from "framer-motion";
import FallbackImage from "@/components/FallbackImage";
import AnimatedScoreBar from "@/components/AnimatedScoreBar";
import RadarChart from "@/components/RadarChart";
import VSBadge from "@/components/VSBadge";
import { laptops, laptopSpecGroups, popularLaptopComparisons, Laptop, getLaptopWinnerIndex } from "@/data/laptops";

function formatLaptopValue(key: keyof Laptop, value: unknown): string {
  if (key === "price") return `₹${Number(value).toLocaleString("en-IN")}`;
  return String(value);
}

function getBrandColor(brand: string): string {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c",
    HP: "#0096d6", Lenovo: "#e2231a", Microsoft: "#00a4ef",
    Acer: "#83b81a", LG: "#a50034",
  };
  return map[brand] ?? "#4f46e5";
}

const CHART_COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

const scoreKeys = ["display", "performance", "battery", "portability", "value"] as const;
const scoreLabels: Record<string, string> = {
  display: "Display", performance: "Performance", battery: "Battery",
  portability: "Portability", value: "Value",
};

const specKeyLabels: Record<string, string> = {
  price: "Price", display: "Display", cpu: "Processor", gpu: "Graphics",
  ram: "RAM", storage: "Storage", battery: "Battery", weight: "Weight",
  os: "Operating System", ports: "Ports",
};

function LaptopComparisonContent() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<(string | null)[]>([null, null]);
  const [count, setCount] = useState(2);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Overview: true, Display: true, Performance: true, Battery: true, Connectivity: false,
  });
  const [recentComparisons, setRecentComparisons] = useState<{ ids: string[]; label: string }[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const compareParam = searchParams.get("compare");
    if (compareParam) {
      const ids = compareParam.split(",").filter(Boolean);
      if (ids.length >= 2) {
        setCount(ids.length);
        setSelected(ids.map((id) => id || null));
      }
    }
    const stored = localStorage.getItem("recentLaptopComparisons");
    if (stored) setRecentComparisons(JSON.parse(stored));
  }, [searchParams]);

  function handleCountSelect(n: number) {
    setCount(n);
    setSelected(Array(n).fill(null));
    setSelectedBrands(Array(n).fill(null));
  }

  function handleSelect(index: number, id: string | null) {
    const next = [...selected];
    while (next.length < count) next.push(null);
    next[index] = id;
    setSelected(next.slice(0, count));
  }

  const selectedLaptops = selected.slice(0, count).map((id) =>
    id ? laptops.find((l) => l.id === id) ?? null : null
  );
  const anySelected = selectedLaptops.some(Boolean);
  const filledLaptops = selectedLaptops.filter(Boolean) as Laptop[];

  useEffect(() => {
    if (filledLaptops.length >= 2) {
      const ids = filledLaptops.map((l) => l.id);
      const label = filledLaptops.map((l) => l.model).join(" vs ");
      const entry = { ids, label };
      const prev = JSON.parse(localStorage.getItem("recentLaptopComparisons") ?? "[]") as typeof recentComparisons;
      const deduped = [entry, ...prev.filter((r) => r.label !== label)].slice(0, 5);
      localStorage.setItem("recentLaptopComparisons", JSON.stringify(deduped));
      setRecentComparisons(deduped);
    }
  }, [filledLaptops.map((l) => l.id).join(",")]);

  function handleShare() {
    const ids = selectedLaptops.filter(Boolean).map((l) => l!.id).join(",");
    const url = `${window.location.origin}/laptops?compare=${ids}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function toggleGroup(label: string) {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  // Brand → model two-step selection state
  const [selectedBrands, setSelectedBrands] = useState<(string | null)[]>([null, null, null, null]);

  const brands = Array.from(new Set(laptops.map((l) => l.brand))).sort();

  function handleBrandChange(index: number, brand: string | null) {
    const nextBrands = [...selectedBrands];
    nextBrands[index] = brand;
    setSelectedBrands(nextBrands);
    // Clear model selection when brand changes
    handleSelect(index, null);
  }

  const [budgetFilter, setBudgetFilter] = useState<number | null>(null);

  const budgetOptions = [
    { label: "Under ₹50K",  max: 50000 },
    { label: "Under ₹70K",  max: 70000 },
    { label: "Under ₹1L",   max: 100000 },
    { label: "Under ₹1.5L", max: 150000 },
    { label: "Under ₹2L",   max: 200000 },
  ];

  const budgetLaptops = budgetFilter
    ? [...laptops]
        .filter((l) => l.price <= budgetFilter)
        .sort((a, b) => {
          const sa = Object.values(a.scores).reduce((x, y) => x + y, 0);
          const sb = Object.values(b.scores).reduce((x, y) => x + y, 0);
          return sb - sa;
        })
    : [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <div className="mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">Laptop Comparison</h1>
            <p className="text-[var(--text-muted)]">Compare specs, scores & features side by side</p>
          </div>
        </div>

        {/* Budget filter bar */}
        <div className="flex gap-2 flex-wrap">
          {budgetOptions.map(({ label, max }) => (
            <button
              key={max}
              onClick={() => setBudgetFilter(budgetFilter === max ? null : max)}
              className={`text-xs px-3 py-2 rounded-lg border transition-all ${
                budgetFilter === max
                  ? "bg-indigo-600 border-indigo-600 text-white font-semibold"
                  : "border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Inline budget laptop list */}
        {budgetFilter && budgetLaptops.length > 0 && (
          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--text)]">
                Best laptops under ₹{budgetFilter.toLocaleString("en-IN")}
                <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">({budgetLaptops.length} laptops)</span>
              </p>
              <button onClick={() => setBudgetFilter(null)} className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">✕ Close</button>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {budgetLaptops.map((laptop, idx) => {
                const bc = getBrandColor(laptop.brand);
                const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
                return (
                  <div key={laptop.id} className="flex items-center gap-4 px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                    {/* Rank */}
                    <span className="text-sm font-black w-6 shrink-0 text-center"
                      style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                      {idx + 1}
                    </span>

                    {/* Image */}
                    <div className="w-16 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                      <FallbackImage
                        src={laptop.image}
                        fallbackSrc={`https://placehold.co/64x40/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(laptop.brand[0])}`}
                        alt={laptop.model} width={64} height={40}
                        className="object-contain h-8 w-auto"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">{laptop.brand}</p>
                      <p className="text-sm font-semibold text-[var(--text)] truncate">{laptop.model}</p>
                      <p className="text-xs text-[var(--text-muted)]">{laptop.cpu.split("(")[0].trim()} · {laptop.weight}</p>
                    </div>

                    {/* Price + Score */}
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-indigo-600">₹{laptop.price.toLocaleString("en-IN")}</p>
                      <div className="text-xs text-[var(--text-muted)]">Score <span className="font-bold text-[var(--text)]">{totalScore}/10</span></div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 shrink-0">
                      <Link href={`/laptops/${laptop.id}`}
                        className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all">
                        Specs
                      </Link>
                      <button
                        onClick={() => {
                          if (!selected.includes(laptop.id)) {
                            const emptyIdx = selected.findIndex((s) => !s);
                            if (emptyIdx >= 0) handleSelect(emptyIdx, laptop.id);
                          }
                        }}
                        disabled={selected.includes(laptop.id)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {selected.includes(laptop.id) ? "Added" : "Compare"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {budgetFilter && budgetLaptops.length === 0 && (
          <div className="mt-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] text-center text-sm text-[var(--text-muted)]">
            No laptops found under ₹{budgetFilter.toLocaleString("en-IN")} in our database.
          </div>
        )}
      </div>

      {/* Count selector */}
      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">How many devices?</h2>
        <div className="flex gap-3">
          {[2, 3, 4].map((n) => (
            <button key={n} onClick={() => handleCountSelect(n)}
              className={`w-14 h-14 rounded-xl text-xl font-bold border-2 transition-all ${count === n ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105" : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)]"}`}>
              {n}
            </button>
          ))}
        </div>
      </section>

      {/* Device selectors */}
      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">Select laptops</h2>
        <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {Array.from({ length: count }).map((_, i) => {
            const brandModels = selectedBrands[i]
              ? laptops
                  .filter((l) => l.brand === selectedBrands[i] && (!selected.includes(l.id) || selected[i] === l.id))
                  .sort((a, b) => b.launchDate.localeCompare(a.launchDate))
              : [];
            return (
              <div key={i} className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider flex items-center gap-1.5">
                  <LaptopIcon className="w-3.5 h-3.5" /> Laptop {i + 1}
                </label>

                {/* Brand selector */}
                <div className="relative">
                  <select
                    value={selectedBrands[i] ?? ""}
                    onChange={(e) => handleBrandChange(i, e.target.value || null)}
                    className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] px-4 py-3 pr-10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer"
                  >
                    <option value="">Select brand…</option>
                    {brands.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* Model selector — shown only after brand is picked */}
                {selectedBrands[i] && (
                  <div className="relative">
                    <select
                      value={selected[i] ?? ""}
                      onChange={(e) => handleSelect(i, e.target.value || null)}
                      className="w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer"
                    >
                      <option value="">Select model…</option>
                      {brandModels.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.model} ({l.launchDate}) — ₹{l.price.toLocaleString("en-IN")}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[var(--text-muted)] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                )}

                {/* Selected chip */}
                {selected[i] && (() => {
                  const laptop = laptops.find((l) => l.id === selected[i]);
                  return laptop ? (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/50">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                      <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 truncate">{laptop.model}</p>
                      <button
                        onClick={() => { handleBrandChange(i, null); }}
                        className="ml-auto text-indigo-400 hover:text-indigo-600 shrink-0"
                      >✕</button>
                    </div>
                  ) : null;
                })()}
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison */}
      {anySelected && (
        <>
          {/* Image cards with VS badges */}
          <div className="flex gap-3 mb-6">
            {selectedLaptops.map((laptop, i) => {
              const showVS = i < selectedLaptops.length - 1 && selectedLaptops[i + 1];
              if (!laptop) return (
                <div key={i} className="flex-1 rounded-2xl border-2 border-dashed border-[var(--border)] h-44 flex items-center justify-center text-[var(--text-muted)] text-sm">Not selected</div>
              );
              const bc = getBrandColor(laptop.brand);
              const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
              return (
                <div key={i} className="flex items-center gap-3 flex-1 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 22 }}
                  className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
                  <div className="relative h-40 flex items-center justify-center p-4" style={{ backgroundColor: bc + "15" }}>
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                    <FallbackImage
                      src={laptop.image}
                      fallbackSrc={`https://placehold.co/220x130/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(laptop.model.slice(0, 12))}`}
                      alt={`${laptop.brand} ${laptop.model}`}
                      width={220}
                      height={130}
                      className="object-contain h-28 w-auto drop-shadow-lg"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[var(--text-muted)] mb-0.5">{laptop.brand}</p>
                    <p className="font-bold text-[var(--text)] text-sm">{laptop.model}</p>
                    <p className="text-indigo-600 font-semibold">₹{laptop.price.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1">
                      <Trophy className="w-3 h-3 text-amber-500" /> {laptop.bestFor}
                    </p>
                    <Link href={`/laptops/${laptop.id}`} className="text-xs text-indigo-600 hover:underline mt-1 block">View full specs →</Link>
                  </div>
                </motion.div>
                {showVS && <VSBadge />}
                </div>
              );
            })}
          </div>

          {/* Score comparison — bars + radar chart */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
            <h3 className="font-semibold text-[var(--text)] mb-5 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" /> Score Comparison
            </h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-3">
                {scoreKeys.map((key) => {
                  const scores = selectedLaptops.map((l) => l?.scores[key] ?? 0);
                  const max = Math.max(...scores.filter((s) => s > 0));
                  const isWinner = scores.map((s) => s > 0 && s === max);
                  return <AnimatedScoreBar key={key} label={scoreLabels[key]} scores={scores} colors={CHART_COLORS} isWinner={isWinner} />;
                })}
                <div className="flex gap-4 mt-2 flex-wrap">
                  {selectedLaptops.map((l, i) => l && (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[i] }} />
                      <span className="text-xs text-[var(--text-muted)]">{l.model}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-center">
                <RadarChart
                  axes={["Display", "Perf", "Battery", "Portability", "Value"]}
                  datasets={selectedLaptops
                    .map((l, i) => l ? {
                      label: l.model,
                      scores: [l.scores.display, l.scores.performance, l.scores.battery, l.scores.portability, l.scores.value],
                      color: CHART_COLORS[i],
                    } : null)
                    .filter(Boolean) as { label: string; scores: number[]; color: string }[]
                  }
                  size={220}
                />
              </div>
            </div>
          </div>

          {/* Spec table with collapsible groups */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between">
              <h3 className="font-semibold text-[var(--text)]">Specifications</h3>
              <button onClick={handleShare} className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
                <Share2 className="w-3.5 h-3.5" />
                {copied ? "Copied!" : "Share"}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead className="sticky top-0 z-10 bg-[var(--bg-card)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-36">Spec</th>
                    {selectedLaptops.map((l, i) => (
                      <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">
                        {l ? `${l.brand} ${l.model}` : <span className="text-[var(--text-muted)] font-normal italic">Not selected</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {laptopSpecGroups.map((group) => (
                    <>
                      <tr key={group.label} className="bg-[var(--bg-subtle)] cursor-pointer" onClick={() => toggleGroup(group.label)}>
                        <td colSpan={1 + count} className="px-5 py-2.5">
                          <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
                            {openGroups[group.label] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            {group.label}
                          </div>
                        </td>
                      </tr>
                      {openGroups[group.label] && group.keys.map((key, rowIdx) => {
                        const winnerIdx = getLaptopWinnerIndex(key, selectedLaptops);
                        return (
                          <tr key={String(key)} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                            <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap">
                              {specKeyLabels[String(key)] ?? String(key)}
                            </td>
                            {selectedLaptops.map((laptop, i) => {
                              if (!laptop) return <td key={i} className="px-5 py-3.5 text-center text-[var(--text-muted)]">—</td>;
                              const val = formatLaptopValue(key, laptop[key]);
                              const isWinner = winnerIdx === i;
                              return (
                                <td key={i} className={`px-5 py-3.5 text-center text-sm ${isWinner ? "text-[var(--green)] font-semibold" : "text-[var(--text)]"}`}>
                                  <div className="flex items-center justify-center gap-1">
                                    {isWinner && <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                                    {val}
                                  </div>
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h3 className="font-semibold text-[var(--text)] flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" /> Key Features</h3>
            </div>
            <div className={`grid divide-x divide-[var(--border)] ${filledLaptops.length === 2 ? "grid-cols-2" : filledLaptops.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedLaptops.map((laptop, i) => (
                <div key={i} className="p-5">
                  {laptop ? (
                    <>
                      <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{laptop.brand} {laptop.model}</p>
                      <ul className="space-y-2">
                        {laptop.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : <p className="text-[var(--text-muted)] text-sm italic">No device selected</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button onClick={() => { setSelected(Array(count).fill(null)); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all text-sm font-medium">
              <RotateCcw className="w-4 h-4" /> Start Over
            </button>
          </div>

          <div className="mt-8 px-4 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center gap-1.5">
            <span className="font-semibold text-[var(--text)]">Last updated: May 2025</span>
            <span className="hidden sm:inline">·</span>
            <span>Prices shown are approximate MRP. Actual prices may vary by retailer or offer. Always verify before buying.</span>
          </div>
        </>
      )}

      {/* Recently compared */}
      {recentComparisons.length > 0 && !anySelected && (
        <section className="mt-10 mb-10">
          <h2 className="text-lg font-bold text-[var(--text)] mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[var(--text-muted)]" /> Recently Compared
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentComparisons.map((r) => (
              <button key={r.label} onClick={() => { setCount(r.ids.length); setSelected(r.ids); }}
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 transition-all text-left">
                <p className="text-sm font-medium text-[var(--text)]">{r.label}</p>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Popular */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" /> Popular Laptop Comparisons
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {popularLaptopComparisons.map(({ slug, label, ids }) => (
            <button key={slug} onClick={() => { setCount(ids.length); setSelected(ids); }}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all text-left">
              <p className="text-sm font-medium text-[var(--text)]">{label}</p>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Browse all laptops CTA */}
      <section className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-[var(--text)] mb-1">Browse All Laptops</p>
          <p className="text-sm text-[var(--text-muted)]">Explore {laptops.length}+ laptops — filter by brand, see launch dates & full specs</p>
        </div>
        <Link href="/laptops/all" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          View All Laptops <ChevronRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}

export default function LaptopCompareTool() {
  return <Suspense><LaptopComparisonContent /></Suspense>;
}
