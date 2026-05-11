"use client";

import { useState, Suspense } from "react";
import { RotateCcw, CheckCircle2, Star, ChevronRight, Crown } from "lucide-react";
import { earphones, earphoneSpecLabels, popularEarphoneComparisons, Earphone } from "@/data/earphones";

function getBrandColor(brand: string) {
  const map: Record<string, string> = { Apple: "#1d1d1f", Samsung: "#1428a0", Sony: "#000000", Nothing: "#101010", OnePlus: "#f5010c", boAt: "#E31E2D", Noise: "#6366f1" };
  return map[brand] ?? "#4f46e5";
}

function formatEarphoneValue(key: keyof Earphone, value: unknown): string {
  if (key === "price") return `₹${Number(value).toLocaleString("en-IN")}`;
  if (key === "anc") return value ? "Yes" : "No";
  return String(value);
}

const scoreKeys = ["sound", "anc", "battery", "comfort", "value"] as const;
const scoreLabels = { sound: "Sound Quality", anc: "ANC Quality", battery: "Battery", comfort: "Comfort", value: "Value" };
const COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

function EarphoneContent() {
  const [selected, setSelected] = useState<(string | null)[]>([null, null]);
  const [count, setCount] = useState(2);

  const brands = [...new Set(earphones.map((e) => e.brand))];
  const selectedEarphones = selected.slice(0, count).map((id) => id ? earphones.find((e) => e.id === id) ?? null : null);
  const anySelected = selectedEarphones.some(Boolean);
  const filled = selectedEarphones.filter(Boolean) as Earphone[];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">Earphones Comparison</h1>
      <p className="text-[var(--text-muted)] mb-8">Compare TWS earphones — ANC, sound quality, battery & value side by side</p>

      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">How many earphones?</h2>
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
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-5">Select earphones</h2>
        <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {Array.from({ length: count }).map((_, i) => {
            const activeBrand = earphones.find((e) => e.id === selected[i])?.brand ?? "";
            const models = activeBrand ? earphones.filter((e) => e.brand === activeBrand && (!selected.includes(e.id) || selected[i] === e.id)) : [];
            return (
              <div key={i} className="space-y-3">
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">Earphone {i + 1}</label>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Brand</p>
                  <select value={activeBrand}
                    onChange={(e) => { const next = [...selected]; next[i] = null; setSelected(next); }}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 cursor-pointer">
                    <option value="">— Select brand —</option>
                    {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Model</p>
                  <select value={selected[i] ?? ""} disabled={!activeBrand}
                    onChange={(e) => { const next = [...selected]; next[i] = e.target.value || null; setSelected(next); }}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
                    <option value="">— Select model —</option>
                    {models.map((e) => <option key={e.id} value={e.id}>{e.model} — ₹{e.price.toLocaleString("en-IN")}</option>)}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {anySelected && (
        <>
          {/* Cards */}
          <div className="flex gap-3 mb-6">
            {selectedEarphones.map((ep, i) => {
              const showVS = i < selectedEarphones.length - 1 && selectedEarphones[i + 1];
              if (!ep) return <div key={i} className="flex-1 rounded-2xl border-2 border-dashed border-[var(--border)] h-40 flex items-center justify-center text-[var(--text-muted)] text-sm">Not selected</div>;
              const bc = getBrandColor(ep.brand);
              const totalScore = Math.round(Object.values(ep.scores).reduce((a, b) => a + b, 0) / 5);
              return (
                <div key={i} className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs text-[var(--text-muted)]">{ep.brand}</p>
                        <p className="font-bold text-[var(--text)] text-sm">{ep.model}</p>
                        <p className="text-indigo-600 font-bold">₹{ep.price.toLocaleString("en-IN")}</p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                    </div>
                    <div className="flex gap-2 flex-wrap mt-2">
                      {ep.anc && <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 font-semibold">ANC: {ep.ancDb}</span>}
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-semibold">{ep.totalBattery}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] font-semibold">{ep.waterResistance}</span>
                    </div>
                  </div>
                  {showVS && <div className="text-xs font-black text-indigo-600 hidden sm:block animate-pulse">VS</div>}
                </div>
              );
            })}
          </div>

          {/* Score bars */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
            <h3 className="font-semibold text-[var(--text)] mb-5 flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" />Score Comparison</h3>
            <div className="space-y-4">
              {scoreKeys.map((key) => {
                const scores = selectedEarphones.map((e) => e?.scores[key] ?? 0);
                const max = Math.max(...scores.filter((s) => s > 0));
                return (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-[var(--text-muted)]">{scoreLabels[key]}</span>
                      <div className="flex gap-2">{scores.map((s, i) => <span key={i} className={`text-xs font-bold w-6 text-center ${s === max && s > 0 ? "text-indigo-600" : "text-[var(--text-muted)]"}`}>{s}</span>)}</div>
                    </div>
                    <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-[var(--bg-subtle)]">
                      {scores.map((s, i) => <div key={i} className="h-full rounded-full transition-all duration-700" style={{ width: `${s * 10}%`, backgroundColor: COLORS[i], opacity: s === max ? 1 : 0.4 }} />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Spec table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]"><h3 className="font-semibold text-[var(--text)]">Specifications</h3></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead className="sticky top-0 z-10 bg-[var(--bg-card)]">
                  <tr className="border-b border-[var(--border)]">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider w-36">Spec</th>
                    {selectedEarphones.map((e, i) => <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">{e ? e.model : "—"}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {earphoneSpecLabels.map(({ key, label }, rowIdx) => {
                    const priceVals = filled.map((e) => e.price);
                    const minPrice = priceVals.length > 1 ? Math.min(...priceVals) : null;
                    return (
                      <tr key={key} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                        <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)]">{label}</td>
                        {selectedEarphones.map((e, i) => {
                          if (!e) return <td key={i} className="px-5 py-3.5 text-center text-[var(--text-muted)]">—</td>;
                          const val = formatEarphoneValue(key, e[key]);
                          const isWinner = key === "price" && minPrice !== null && e.price === minPrice;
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
            <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]"><h3 className="font-semibold text-[var(--text)]">Key Features</h3></div>
            <div className={`grid divide-x divide-[var(--border)] ${filled.length <= 2 ? "grid-cols-2" : filled.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedEarphones.map((e, i) => (
                <div key={i} className="p-5">
                  {e ? <><p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{e.model}</p><ul className="space-y-2">{e.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]"><CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />{f}</li>)}</ul></>
                  : <p className="text-[var(--text-muted)] text-sm italic">Not selected</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center"><button onClick={() => setSelected(Array(count).fill(null))} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all text-sm font-medium"><RotateCcw className="w-4 h-4" />Start Over</button></div>
        </>
      )}

      <section className="mt-14">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6 flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" />Popular Comparisons</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {popularEarphoneComparisons.map(({ ids, label }) => (
            <button key={label} onClick={() => { setCount(ids.length); setSelected(ids); }}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 hover:shadow-md transition-all text-left">
              <p className="text-sm font-medium text-[var(--text)]">{label}</p>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function EarphoneCompareTool() {
  return <Suspense><EarphoneContent /></Suspense>;
}
