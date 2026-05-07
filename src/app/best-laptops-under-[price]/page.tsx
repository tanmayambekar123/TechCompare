import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { laptops, Laptop } from "@/data/laptops";

const BASE = "https://techcompare.in";

const budgetConfig: Record<string, { max: number; label: string; desc: string }> = {
  "50000": { max: 50000, label: "₹50,000", desc: "Best laptops under ₹50,000 in India (2025) — top budget picks for students & office" },
  "70000": { max: 70000, label: "₹70,000", desc: "Best laptops under ₹70,000 in India (2025) — value premium laptops" },
  "100000": { max: 100000, label: "₹1,00,000", desc: "Best laptops under ₹1,00,000 in India (2025) — premium thin & lights and creative laptops" },
};

export async function generateStaticParams() {
  return Object.keys(budgetConfig).map((price) => ({ price }));
}

export async function generateMetadata({ params }: { params: Promise<{ price: string }> }): Promise<Metadata> {
  const { price } = await params;
  const config = budgetConfig[price];
  if (!config) return { title: "Best Laptops | TechCompare" };
  return {
    title: `Best Laptops Under ${config.label} in India (2025)`,
    description: config.desc,
    alternates: { canonical: `${BASE}/best-laptops-under-${price}` },
  };
}

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c",
    HP: "#0096d6", Lenovo: "#e2231a", Microsoft: "#00a4ef",
    Acer: "#83b81a", LG: "#a50034",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function BestLaptopsUnderPage({ params }: { params: Promise<{ price: string }> }) {
  const { price } = await params;
  const config = budgetConfig[price];

  if (!config) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Page not found</h1>
        <Link href="/laptops" className="text-indigo-600 hover:underline">Browse all laptops →</Link>
      </div>
    );
  }

  const filtered = laptops
    .filter((l) => l.price <= config.max)
    .sort((a, b) => {
      const scoreA = Object.values(a.scores).reduce((x, y) => x + y, 0);
      const scoreB = Object.values(b.scores).reduce((x, y) => x + y, 0);
      return scoreB - scoreA;
    });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": `Best Laptops Under ${config.label}`,
        "description": config.desc,
        "url": `${BASE}/best-laptops-under-${price}`,
        "numberOfItems": filtered.length,
        "itemListElement": filtered.map((l, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": `${l.brand} ${l.model}`,
          "url": `${BASE}/laptops/${l.id}`,
        })),
      }} />

      <Breadcrumbs crumbs={[{ label: "Laptops", href: "/laptops" }, { label: `Best Under ${config.label}` }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
          Best Laptops Under {config.label}
        </h1>
        <p className="text-[var(--text-muted)]">Ranked by TechCompare score — updated May 2025</p>
      </div>

      {/* Price nav */}
      <div className="flex gap-3 flex-wrap mb-10">
        {Object.entries(budgetConfig).map(([p, cfg]) => (
          <Link key={p} href={`/best-laptops-under-${p}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${p === price ? "bg-indigo-600 border-indigo-600 text-white" : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)]"}`}>
            Under {cfg.label}
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-[var(--text-muted)]">
          <p className="text-lg font-medium mb-2">No laptops found under {config.label}</p>
          <p className="text-sm">Try a higher budget range above.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((laptop, idx) => {
            const bc = getBrandColor(laptop.brand);
            const totalScore = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
            return (
              <Link key={laptop.id} href={`/laptops/${laptop.id}`}
                className="flex gap-5 items-start p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
                <div className="text-2xl font-black w-8 shrink-0 text-center"
                  style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                  #{idx + 1}
                </div>
                <div className="w-24 h-16 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                  <FallbackImage src={laptop.image}
                    fallbackSrc={`https://placehold.co/80x50/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(laptop.brand)}`}
                    alt={laptop.model} width={80} height={50} className="object-contain h-12 w-auto" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-muted)]">{laptop.brand}</p>
                      <h2 className="text-lg font-bold text-[var(--text)]">{laptop.model}</h2>
                      <p className="text-indigo-600 font-bold">₹{laptop.price.toLocaleString("en-IN")}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                      {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                    </div>
                  </div>
                  <p className="text-xs text-indigo-600 font-medium mt-1 mb-2">Best for: {laptop.bestFor}</p>
                  <ul className="flex flex-wrap gap-2">
                    {laptop.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-1 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 text-center">
        <h3 className="font-bold text-[var(--text)] mb-2">Compare these laptops side by side</h3>
        <p className="text-sm text-[var(--text-muted)] mb-4">Full spec table, score bars and features</p>
        <Link href="/laptops" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          Open Comparison Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
