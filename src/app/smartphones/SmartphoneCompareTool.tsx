"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { RotateCcw, CheckCircle2, XCircle, Star, ChevronRight, Share2, Clock, Trophy, Crown, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";
import FallbackImage from "@/components/FallbackImage";
import AnimatedScoreBar from "@/components/AnimatedScoreBar";
import RadarChart from "@/components/RadarChart";
import VSBadge from "@/components/VSBadge";
import { phones, specGroups, popularComparisons, Phone, getWinnerIndex } from "@/data/phones";

function formatValue(key: keyof Phone, value: unknown): string {
  if (key === "price") return `₹${Number(value).toLocaleString("en-IN")}`;
  if (key === "nfc") return value ? "Yes" : "No";
  return String(value);
}

function getBrandColor(brand: string): string {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

const CHART_COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

const specKeyLabels: Record<string, string> = {
  price: "Price", display: "Display", chipset: "Chipset", ram: "RAM",
  storage: "Storage", battery: "Battery", mainCamera: "Main Camera",
  frontCamera: "Front Camera", os: "OS", weight: "Weight",
  charging: "Charging", network: "Network", bluetooth: "Bluetooth",
  nfc: "NFC", waterResistance: "Water Resistance",
};

const scoreKeys = ["display", "camera", "battery", "performance", "value"] as const;
const scoreLabels: Record<string, string> = {
  display: "Display", camera: "Camera", battery: "Battery",
  performance: "Performance", value: "Value",
};

function ComparisonContent() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<(string | null)[]>([null, null]);
  const [selectedBrands, setSelectedBrands] = useState<(string | null)[]>([null, null]);
  const [count, setCount] = useState(2);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    Overview: true, Display: true, Performance: true,
    Camera: true, "Battery & Charging": true, Connectivity: false,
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
        setSelectedBrands(ids.map((id) => phones.find((p) => p.id === id)?.brand ?? null));
      }
    }
    const stored = localStorage.getItem("recentPhoneComparisons");
    if (stored) setRecentComparisons(JSON.parse(stored));
  }, [searchParams]);

  function handleCountSelect(n: number) {
    setCount(n);
    setSelected(Array(n).fill(null));
    setSelectedBrands(Array(n).fill(null));
  }

  function handleBrandSelect(index: number, brand: string) {
    const nextBrands = [...selectedBrands];
    nextBrands[index] = brand || null;
    setSelectedBrands(nextBrands);
    // clear model when brand changes
    const nextSelected = [...selected];
    nextSelected[index] = null;
    setSelected(nextSelected);
  }

  function handleSelect(index: number, id: string | null) {
    const next = [...selected];
    while (next.length < count) next.push(null);
    next[index] = id;
    setSelected(next.slice(0, count));
  }

  const selectedPhones = selected.slice(0, count).map((id) =>
    id ? phones.find((p) => p.id === id) ?? null : null
  );
  const anySelected = selectedPhones.some(Boolean);
  const filledPhones = selectedPhones.filter(Boolean) as Phone[];

  useEffect(() => {
    if (filledPhones.length >= 2) {
      const ids = filledPhones.map((p) => p.id);
      const label = filledPhones.map((p) => p.model).join(" vs ");
      const entry = { ids, label };
      const prev = JSON.parse(localStorage.getItem("recentPhoneComparisons") ?? "[]") as typeof recentComparisons;
      const deduped = [entry, ...prev.filter((r) => r.label !== label)].slice(0, 5);
      localStorage.setItem("recentPhoneComparisons", JSON.stringify(deduped));
      setRecentComparisons(deduped);
    }
  }, [filledPhones.map((p) => p.id).join(",")]);

  function handleShare() {
    const ids = selectedPhones.filter(Boolean).map((p) => p!.id).join(",");
    const url = `${window.location.origin}/smartphones?compare=${ids}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function toggleGroup(label: string) {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  const brands = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Nothing", "Motorola", "Realme", "iQOO", "Vivo", "Oppo", "Infinix", "Tecno", "Nokia"];
  const [budgetFilter, setBudgetFilter] = useState<number | null>(null);

  const budgetOptions = [
    { label: "Under ₹15K", max: 15000 },
    { label: "Under ₹20K", max: 20000 },
    { label: "Under ₹30K", max: 30000 },
    { label: "Under ₹50K", max: 50000 },
    { label: "Under ₹70K", max: 70000 },
    { label: "Under ₹1L",  max: 100000 },
  ];

  const budgetPhones = budgetFilter
    ? [...phones]
        .filter((p) => p.price <= budgetFilter)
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
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2">Smartphone Comparison</h1>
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

        {/* Inline budget phone list */}
        {budgetFilter && budgetPhones.length > 0 && (
          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
            <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-between">
              <p className="text-sm font-semibold text-[var(--text)]">
                Best phones under ₹{budgetFilter.toLocaleString("en-IN")}
                <span className="ml-2 text-xs font-normal text-[var(--text-muted)]">({budgetPhones.length} phones)</span>
              </p>
              <button onClick={() => setBudgetFilter(null)} className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">✕ Close</button>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {budgetPhones.map((phone, idx) => {
                const bc = getBrandColor(phone.brand);
                const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
                return (
                  <div key={phone.id} className="flex items-center gap-4 px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors group">
                    {/* Rank */}
                    <span className="text-sm font-black w-6 shrink-0 text-center"
                      style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                      {idx + 1}
                    </span>

                    {/* Image */}
                    <div className="w-10 h-12 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                      <FallbackImage
                        src={phone.image}
                        fallbackSrc={`https://placehold.co/40x52/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                        alt={phone.model} width={40} height={52}
                        className="object-contain h-10 w-auto"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[var(--text-muted)]">{phone.brand}</p>
                      <p className="text-sm font-semibold text-[var(--text)] truncate">{phone.model}</p>
                      <p className="text-xs text-[var(--text-muted)]">{phone.chipset.split("(")[0].trim()} · {phone.battery}</p>
                    </div>

                    {/* Price + Score */}
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-indigo-600">₹{phone.price.toLocaleString("en-IN")}</p>
                      <div className="text-xs text-[var(--text-muted)]">Score <span className="font-bold text-[var(--text)]">{totalScore}/10</span></div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 shrink-0">
                      <Link href={`/smartphones/${phone.id}`}
                        className="text-xs px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)] transition-all">
                        Specs
                      </Link>
                      <button
                        onClick={() => {
                          if (!selected.includes(phone.id)) {
                            const emptyIdx = selected.findIndex((s) => !s);
                            if (emptyIdx >= 0) {
                              handleSelect(emptyIdx, phone.id);
                              handleBrandSelect(emptyIdx, phone.brand);
                            }
                          }
                        }}
                        disabled={selected.includes(phone.id)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {selected.includes(phone.id) ? "Added" : "Compare"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {budgetFilter && budgetPhones.length === 0 && (
          <div className="mt-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] text-center text-sm text-[var(--text-muted)]">
            No phones found under ₹{budgetFilter.toLocaleString("en-IN")} in our database.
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

      {/* Device selectors — brand + model */}
      <section className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <h2 className="text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-5">Select devices</h2>
        <div className={`grid gap-6 ${count === 2 ? "sm:grid-cols-2" : count === 3 ? "sm:grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
          {Array.from({ length: count }).map((_, i) => {
            const activeBrand = selectedBrands[i] ?? "";
            const modelsForBrand = activeBrand
              ? phones.filter((p) => p.brand === activeBrand && (!selected.includes(p.id) || selected[i] === p.id))
              : [];
            return (
              <div key={i} className="space-y-3">
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wide">
                  Device {i + 1}
                </label>

                {/* Company / Brand */}
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5 font-medium">Company</p>
                  <select
                    value={activeBrand}
                    onChange={(e) => handleBrandSelect(i, e.target.value)}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
                  >
                    <option value="">— Select brand —</option>
                    {brands.map((brand) => (
                      <option key={brand} value={brand}>{brand}</option>
                    ))}
                  </select>
                </div>

                {/* Model — dropdown */}
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5 font-medium">
                    Model {!activeBrand && <span className="opacity-50">(select brand first)</span>}
                  </p>
                  <select
                    value={selected[i] ?? ""}
                    onChange={(e) => handleSelect(i, e.target.value || null)}
                    disabled={!activeBrand}
                    className="w-full bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <option value="">— Select model —</option>
                    {modelsForBrand.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.model} — ₹{p.price.toLocaleString("en-IN")}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison */}
      {anySelected && (
        <>
          {/* Image cards with VS badges */}
          <div className={`flex gap-3 mb-6 ${filledPhones.length === 2 ? "sm:flex-row" : "flex-wrap"}`}>
            {selectedPhones.map((phone, i) => {
              const showVS = i < selectedPhones.length - 1 && selectedPhones[i + 1];
              if (!phone) return (
                <div key={i} className="flex-1 rounded-2xl border-2 border-dashed border-[var(--border)] h-56 flex items-center justify-center text-[var(--text-muted)] text-sm">Not selected</div>
              );
              const bc = getBrandColor(phone.brand);
              const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
              return (
                <div key={i} className="flex items-center gap-3 flex-1 min-w-0">
                  <motion.div
                    className="flex-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <div className="relative h-48 flex items-center justify-center p-4" style={{ backgroundColor: bc + "15" }}>
                      <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: bc }}>{phone.brand}</div>
                      <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                      <FallbackImage
                        src={phone.image}
                        fallbackSrc={`https://placehold.co/100x140/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.model.split(" ").slice(-1)[0])}`}
                        alt={`${phone.brand} ${phone.model}`}
                        width={100} height={140}
                        className="object-contain h-40 w-auto drop-shadow-xl"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-[var(--text)] text-sm">{phone.model}</p>
                      <p className="text-indigo-600 font-semibold">₹{phone.price.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1">
                        <Trophy className="w-3 h-3 text-amber-500" /> {phone.bestFor}
                      </p>
                      <Link href={`/smartphones/${phone.id}`} className="text-xs text-indigo-600 hover:underline mt-1 block">View full specs →</Link>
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
              {/* Animated score bars */}
              <div className="space-y-3">
                {scoreKeys.map((key) => {
                  const scores = selectedPhones.map((p) => p?.scores[key] ?? 0);
                  const max = Math.max(...scores.filter((s) => s > 0));
                  const isWinner = scores.map((s) => s > 0 && s === max);
                  return (
                    <AnimatedScoreBar
                      key={key}
                      label={scoreLabels[key]}
                      scores={scores}
                      colors={CHART_COLORS}
                      isWinner={isWinner}
                    />
                  );
                })}
                {/* Legend */}
                <div className="flex gap-4 mt-2 flex-wrap">
                  {selectedPhones.map((phone, i) => phone && (
                    <div key={i} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[i] }} />
                      <span className="text-xs text-[var(--text-muted)]">{phone.model}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radar chart */}
              <div className="flex items-center justify-center">
                <RadarChart
                  axes={["Display", "Camera", "Battery", "Perf", "Value"]}
                  datasets={selectedPhones
                    .map((p, i) => p ? {
                      label: p.model,
                      scores: [p.scores.display, p.scores.camera, p.scores.battery, p.scores.performance, p.scores.value],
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
                    {selectedPhones.map((phone, i) => (
                      <th key={i} className="px-5 py-3 text-center text-sm font-bold text-[var(--text)]">
                        {phone ? `${phone.brand} ${phone.model}` : <span className="text-[var(--text-muted)] font-normal italic">Not selected</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {specGroups.map((group) => (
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
                        const winnerIdx = getWinnerIndex(key, selectedPhones);
                        return (
                          <tr key={String(key)} className={`border-b border-[var(--border)] hover:bg-[var(--bg-subtle)] transition-colors ${rowIdx % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                            <td className="px-5 py-3.5 text-sm font-medium text-[var(--text-muted)] whitespace-nowrap">
                              {specKeyLabels[String(key)] ?? String(key)}
                            </td>
                            {selectedPhones.map((phone, i) => {
                              if (!phone) return <td key={i} className="px-5 py-3.5 text-center text-[var(--text-muted)]">—</td>;
                              const val = formatValue(key, phone[key]);
                              const isWinner = winnerIdx === i;
                              const isNFCyes = key === "nfc" && phone.nfc;
                              const isNFCno = key === "nfc" && !phone.nfc;
                              return (
                                <td key={i} className={`px-5 py-3.5 text-center text-sm ${isWinner ? "text-[var(--green)] font-semibold" : isNFCno ? "text-[var(--red)]" : "text-[var(--text)]"}`}>
                                  <div className="flex items-center justify-center gap-1">
                                    {isWinner && (
                                      <motion.span
                                        initial={{ scale: 0, rotate: -20 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 15 }}
                                      >
                                        <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                      </motion.span>
                                    )}
                                    {isNFCyes ? <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Yes</span>
                                      : isNFCno ? <span className="inline-flex items-center gap-1"><XCircle className="w-3.5 h-3.5" /> No</span>
                                      : val}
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
            <div className={`grid divide-x divide-[var(--border)] ${filledPhones.length === 2 ? "grid-cols-2" : filledPhones.length === 3 ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}>
              {selectedPhones.map((phone, i) => (
                <div key={i} className="p-5">
                  {phone ? (
                    <>
                      <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{phone.brand} {phone.model}</p>
                      <ul className="space-y-2">
                        {phone.features.map((f) => (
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

          {/* Last updated + disclaimer */}
          <div className="mt-8 px-4 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs text-[var(--text-muted)] flex flex-col sm:flex-row sm:items-center gap-1.5">
            <span className="font-semibold text-[var(--text)]">Last updated: May 2025</span>
            <span className="hidden sm:inline">·</span>
            <span>Prices shown are approximate MRP. Actual prices may vary by retailer, offer, or region. Always verify before buying.</span>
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
              <button key={r.label} onClick={() => { setCount(r.ids.length); setSelected(r.ids); setSelectedBrands(r.ids.map((id) => phones.find((p) => p.id === id)?.brand ?? null)); }}
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 transition-all text-left">
                <p className="text-sm font-medium text-[var(--text)]">{r.label}</p>
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Popular comparisons */}
      <section className="mt-10">
        <h2 className="text-xl font-bold text-[var(--text)] mb-6 flex items-center gap-2">
          <Star className="w-5 h-5 text-amber-500" /> Popular Smartphone Comparisons
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularComparisons.map(({ slug, label, ids }) => (
            <button key={slug} onClick={() => { setCount(ids.length); setSelected(ids); setSelectedBrands(ids.map((id) => phones.find((p) => p.id === id)?.brand ?? null)); }}
              className="group flex items-center justify-between gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all text-left">
              <p className="text-sm font-medium text-[var(--text)]">{label}</p>
              <ChevronRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </section>

      {/* Browse all phones CTA */}
      <section className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-bold text-[var(--text)] mb-1">Browse All Smartphones</p>
          <p className="text-sm text-[var(--text-muted)]">Explore {phones.length}+ phones — filter by brand, see launch dates & full specs</p>
        </div>
        <Link href="/smartphones/all" className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          View All Phones <ChevronRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}

export default function SmartphoneCompareTool() {
  return <Suspense><ComparisonContent /></Suspense>;
}
