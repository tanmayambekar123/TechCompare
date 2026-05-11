"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { RotateCcw, CheckCircle2, Star, ChevronRight, Crown } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import { tablets, tabletSpecLabels, popularTabletComparisons, Tablet } from "@/data/tablets";

function formatValue(key: keyof Tablet, value: unknown): string {
  if (key === "price") return `₹${Number(value).toLocaleString("en-IN")}`;
  return String(value);
}

function getBrandColor(brand: string) {
  const map: Record<string, string> = { Apple: "#1d1d1f", Samsung: "#1428a0", OnePlus: "#f5010c", Xiaomi: "#ff6900", Realme: "#f5c518" };
  return map[brand] ?? "#4f46e5";
}

const CHART_COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

function TabletContent() {
  const [selected, setSelected] = useState<(string | null)[]>([null, null]);
  const [count, setCount] = useState(2);

  const brands = [...new Set(tablets.map((t) => t.brand))];
  const selectedTablets = selected.slice(0, count).map((id) => id ? tablets.find((t) => t.id === id) ?? null : null);
  const anySelected = selectedTablets.some(Boolean);
  const filled = selectedTablets.filter(Boolean) as Tablet[];
  const minPrice = filled.length > 1 ? Math.min(...filled.map((t) => t.price)) : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">Tablet Comparison</h1>
      <p className="text-[var(--text-muted)] mb-8">Compare iPads, Samsung Tabs, OnePlus Pad & more side by side</p>

      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">How many tablets?</h2>
        <div className="flex gap-3">
          {[2, 3, 4].map((n) => (
            <button key={n} onClick={() => { setCount(n); setSelected(Array(n).fill(null)); }}
              className={`w-14 h-14 rounded-xl text-xl font-bold border-2 transition-all ${count === n ? "bg-indigo-600 border-indigo-600 text-white scale-105" : "bg-[var(--bg-subtle)] border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400"}`}>
              {n}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-8 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-5">Select tablets</h2>
        <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {Array.from({ length: count }).map((_, i) => {
            const activeBrand = tablets.find((t) => t.id === selected[i])?.brand ?? "";
            const models = activeBrand ? tablets.filter((t) => t.brand === activeBrand && (!selected.includes(t.id) || selected[i] === t.id)) : [];
            return (
              <div key={i} className="space-y-3">
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Tablet {i + 1}</label>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Brand</p>
                  <select value={activeBrand} onChange={(e) => { const next = [...selected]; next[i] = null; setSelected(next.map((s, idx) => idx === i ? null : s)); const el = document.querySelectorAll("select")[i * 2 + 1] as HTMLSelectElement; if (el) el.value = ""; }}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition-all cursor-pointer">
                    <option value="">— Select brand —</option>
                    {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Model {!activeBrand && <span className="opacity-50">(select brand first)</span>}</p>
                  <select value={selected[i] ?? ""} disabled={!activeBrand}
                    onChange={(e) => { const next = [...selected]; next[i] = e.target.value || null; setSelected(next); }}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                    <option value="">— Select model —</option>
                    {models.map((t) => <option key={t.id} value={t.id}>{t.model} — ₹{t.price.toLocaleString("en-IN")}</option>)}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {anySelected && (
        <>
          {/* Tablet cards */}
          <div className="flex gap-3 mb-6">
            {selectedTablets.map((tablet, i) => {
              const showVS = i < selectedTablets.length - 1 && selectedTablets[i + 1];
              if (!tablet) return <div key={i} className="flex-1 rounded-2xl border-2 border-dashed border-[var(--border)] h-44 flex items-center justify-center text-[var(--text-muted)] text-sm">Not selected</div>;
              const bc = getBrandColor(tablet.brand);
              const totalScore = Math.round(Object.values(tablet.scores).reduce((a, b) => a + b, 0) / 5);
              return (
                <div key={i} className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
                    <div className="relative h-40 flex items-center justify-center p-4" style={{ backgroundColor: bc + "15" }}>
                      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                      <FallbackImage src={tablet.image} fallbackSrc={`https://placehold.co/200x140/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(tablet.brand)}`}
                        alt={tablet.model} width={200} height={140} className="object-contain h-32 w-auto drop-shadow-lg" />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[var(--text-muted)]">{tablet.brand}</p>
                      <p className="font-bold text-[var(--text)] text-sm">{tablet.model}</p>
                      <p className="text-indigo-600 font-bold">₹{tablet.price.toLocaleString("en-IN")}</p>
                      {tablet.price === minPrice && <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full mt-1 inline-block">Best Price</span>}
                    </div>
                  </div>
                  {showVS && <div className="hidden sm:flex items-center justify-center"><div className="text-xs font-black text-indigo-600 animate-pulse">VS</div></div>}
                </div>
              );
            })}
          </div>

          {/* Spec table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]"><h3 className="font-semibold text-[var(--text)]">Specifications</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead className="sticky top-0 z-10 bg-[var(--bg-card)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-36">Spec</th>
                    {selectedTablets.map((t, i) => <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">{t ? `${t.brand} ${t.model}` : "—"}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {tabletSpecLabels.map(({ key, label }, rowIdx) => {
                    const vals = filled.map((t) => key === "price" ? t.price : 0);
                    const minVal = key === "price" && vals.length > 1 ? Math.min(...vals) : null;
                    return (
                      <tr key={key} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                        <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)]">{label}</td>
                        {selectedTablets.map((t, i) => {
                          if (!t) return <td key={i} className="px-5 py-3.5 text-center text-[var(--text-muted)]">—</td>;
                          const val = formatValue(key, t[key]);
                          const isWinner = key === "price" && minVal !== null && t.price === minVal;
                          return <td key={i} className={`px-5 py-3.5 text-center text-sm ${isWinner ? "text-[var(--green)] font-semibold" : "text-[var(--text)]"}`}>
                            <div className="flex items-center justify-center gap-1">{isWinner && <Crown className="w-3.5 h-3.5 text-amber-500" />}{val}</div>
                          </td>;
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]"><h3 className="font-semibold text-[var(--text)] flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" />Key Features</h3></div>
            <div className={`grid divide-x divide-[var(--border)] ${filled.length <= 2 ? "grid-cols-2" : filled.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedTablets.map((t, i) => (
                <div key={i} className="p-5">
                  {t ? <><p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{t.model}</p><ul className="space-y-2">{t.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}</li>)}</ul></>
                  : <p className="text-[var(--text-muted)] text-sm italic">Not selected</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button onClick={() => setSelected(Array(count).fill(null))} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all text-sm font-medium">
              <RotateCcw className="w-4 h-4" /> Start Over
            </button>
          </div>
        </>
      )}

      <section className="mt-14">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6 flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" />Popular Tablet Comparisons</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {popularTabletComparisons.map(({ ids, label }) => (
            <button key={label} onClick={() => { setCount(ids.length); setSelected(ids); }}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all text-left">
              <p className="text-sm font-medium text-[var(--text)]">{label}</p>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function TabletCompareTool() {
  return <Suspense><TabletContent /></Suspense>;
}
