import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2 } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { phones } from "@/data/phones";

const budgetConfig: Record<string, { max: number; label: string; desc: string }> = {
  "10000": { max: 10000, label: "₹10,000", desc: "Best smartphones under ₹10,000 in India (2025) — top entry-level picks" },
  "12000": { max: 12000, label: "₹12,000", desc: "Best smartphones under ₹12,000 in India (2025) — budget 5G phones" },
  "15000": { max: 15000, label: "₹15,000", desc: "Best smartphones under ₹15,000 in India (2025) — top budget picks" },
  "20000": { max: 20000, label: "₹20,000", desc: "Best smartphones under ₹20,000 in India (2025) — best value budget phones" },
  "25000": { max: 25000, label: "₹25,000", desc: "Best smartphones under ₹25,000 in India (2025) — budget flagship killers" },
  "30000": { max: 30000, label: "₹30,000", desc: "Best smartphones under ₹30,000 in India (2025) — top mid-range picks" },
  "35000": { max: 35000, label: "₹35,000", desc: "Best smartphones under ₹35,000 in India (2025) — premium mid-range" },
  "40000": { max: 40000, label: "₹40,000", desc: "Best smartphones under ₹40,000 in India (2025) — near-flagship value" },
  "45000": { max: 45000, label: "₹45,000", desc: "Best smartphones under ₹45,000 in India (2025) — flagship features" },
  "50000": { max: 50000, label: "₹50,000", desc: "Best smartphones under ₹50,000 in India (2025) — best under 50K" },
  "100000": { max: 100000, label: "₹1,00,000", desc: "Best flagship smartphones under ₹1,00,000 in India (2025) — near-flagship experience" },
};

export async function generateStaticParams() {
  return Object.keys(budgetConfig).map((price) => ({ price }));
}

export async function generateMetadata({ params }: { params: Promise<{ price: string }> }): Promise<Metadata> {
  const { price } = await params;
  const config = budgetConfig[price];
  if (!config) return { title: "Best Phones | TechCompare" };
  return {
    title: `Best Smartphones Under ${config.label} in India (2025)`,
    description: config.desc,
  };
}

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function BestPhonesPage({ params }: { params: Promise<{ price: string }> }) {
  const { price } = await params;
  const config = budgetConfig[price];

  if (!config) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Page not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">Browse all phones →</Link>
      </div>
    );
  }

  const filtered = phones
    .filter((p) => p.price <= config.max)
    .sort((a, b) => {
      const scoreA = Object.values(a.scores).reduce((x, y) => x + y, 0);
      const scoreB = Object.values(b.scores).reduce((x, y) => x + y, 0);
      return scoreB - scoreA;
    });

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: `Best Under ${config.label}` }]} />

      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-3">
          Best Smartphones Under {config.label}
        </h1>
        <p className="text-[var(--text-muted)]">
          Ranked by our TechCompare score — updated May 2025
        </p>
      </div>

      {/* Budget links */}
      <div className="flex gap-3 flex-wrap mb-10">
        {Object.entries(budgetConfig).map(([p, cfg]) => (
          <Link
            key={p}
            href={`/best-phones-under-${p}`}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
              p === price
                ? "bg-indigo-600 border-indigo-600 text-white"
                : "border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)]"
            }`}
          >
            Under {cfg.label}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((phone, idx) => {
          const bc = getBrandColor(phone.brand);
          const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          return (
            <div key={phone.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 flex gap-5 items-start hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
              <div className="text-2xl font-black w-8 shrink-0 text-center" style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                #{idx + 1}
              </div>

              <div className="w-20 h-24 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                <FallbackImage
                  src={phone.image}
                  fallbackSrc={`https://placehold.co/60x80/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                  alt={phone.model}
                  width={60}
                  height={80}
                  className="object-contain h-20 w-auto"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">{phone.brand}</p>
                    <h2 className="text-lg font-bold text-[var(--text)]">{phone.model}</h2>
                    <p className="text-indigo-600 font-bold text-lg">₹{phone.price.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                      {totalScore}
                    </div>
                    {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                  </div>
                </div>

                <p className="text-xs text-indigo-600 font-medium mt-1 mb-3">Best for: {phone.bestFor}</p>

                <ul className="flex flex-wrap gap-2">
                  {phone.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-center gap-1 text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] px-2 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-indigo-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <Link href={`/smartphones/${phone.id}`} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold text-center transition-all">
                  View Specs
                </Link>
                <Link href={`/smartphones?compare=${phone.id}`} className="px-4 py-2 rounded-xl border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-semibold text-center transition-all">
                  Compare
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 text-center">
        <h3 className="font-bold text-[var(--text)] mb-2">Want to compare these phones side by side?</h3>
        <p className="text-[var(--text-muted)] text-sm mb-4">Use our comparison tool to see specs, cameras, and features head to head.</p>
        <Link href="/smartphones" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all">
          Open Comparison Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
