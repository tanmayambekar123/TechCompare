import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { phones } from "@/data/phones";

export const metadata: Metadata = {
  title: "Best 5G Phones in India 2025 — All Budgets",
  description: "Best 5G smartphones in India 2025 at every price — under ₹15K, ₹20K, ₹30K, ₹50K and flagship. Compare Snapdragon, Dimensity and Apple 5G phones.",
  alternates: { canonical: "https://techcompare.in/best-5g-phones-india" },
};

const BASE = "https://techcompare.in";

function getBrandColor(brand: string) {
  const map: Record<string, string> = { Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4", OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010", Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db" };
  return map[brand] ?? "#4f46e5";
}

export default function Best5GPhonePage() {
  const fiveGPhones = phones
    .filter((p) => p.network.includes("5G"))
    .sort((a, b) => {
      const sa = Object.values(a.scores).reduce((x, y) => x + y, 0);
      const sb = Object.values(b.scores).reduce((x, y) => x + y, 0);
      return sb - sa;
    });

  const priceRanges = [
    { label: "Under ₹15K", max: 15000, href: "/best-phones-under-15000" },
    { label: "Under ₹20K", max: 20000, href: "/best-phones-under-20000" },
    { label: "Under ₹30K", max: 30000, href: "/best-phones-under-30000" },
    { label: "Under ₹50K", max: 50000, href: "/best-phones-under-50000" },
    { label: "Flagship", max: 999999, href: "/best-phones-under-100000" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Best 5G Phones India 2025",
        "url": `${BASE}/best-5g-phones-india`,
        "numberOfItems": fiveGPhones.length,
        "itemListElement": fiveGPhones.slice(0, 10).map((p, i) => ({
          "@type": "ListItem", "position": i + 1,
          "name": `${p.brand} ${p.model}`, "url": `${BASE}/smartphones/${p.id}`,
        })),
      }} />

      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: "Best 5G Phones India" }]} />

      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)]">Best 5G Phones in India 2025</h1>
      </div>
      <p className="text-[var(--text-muted)] mb-8">All {fiveGPhones.length} 5G smartphones ranked by TechCompare score — every budget covered</p>

      {/* Price range quick links */}
      <div className="flex gap-3 flex-wrap mb-10">
        {priceRanges.map(({ label, href }) => (
          <Link key={href} href={href}
            className="px-4 py-2 rounded-xl text-sm font-medium border border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-[var(--text)] bg-[var(--bg-card)] transition-all">
            {label}
          </Link>
        ))}
      </div>

      <div className="space-y-4">
        {fiveGPhones.map((phone, idx) => {
          const bc = getBrandColor(phone.brand);
          const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          return (
            <Link key={phone.id} href={`/smartphones/${phone.id}`}
              className="flex gap-5 items-start p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800 transition-all">
              <div className="text-2xl font-black w-8 shrink-0 text-center"
                style={{ color: idx === 0 ? "#f59e0b" : idx === 1 ? "#94a3b8" : idx === 2 ? "#b45309" : "#cbd5e1" }}>
                #{idx + 1}
              </div>
              <div className="w-16 h-20 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bc + "15" }}>
                <FallbackImage src={phone.image}
                  fallbackSrc={`https://placehold.co/50x68/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                  alt={phone.model} width={50} height={68} className="object-contain h-16 w-auto" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-muted)]">{phone.brand}</p>
                    <h2 className="text-base font-bold text-[var(--text)]">{phone.model}</h2>
                    <p className="text-indigo-600 font-bold">₹{phone.price.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-sm">{totalScore}</div>
                    {idx === 0 && <Trophy className="w-5 h-5 text-amber-500" />}
                  </div>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-1 mb-2">{phone.chipset} · {phone.launchDate}</p>
                <ul className="flex flex-wrap gap-2">
                  {phone.features.slice(0, 3).map((f) => (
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

      <div className="mt-12 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800/40 bg-indigo-50 dark:bg-indigo-950/20 text-center">
        <h3 className="font-bold text-[var(--text)] mb-2">Want to compare these phones?</h3>
        <Link href="/smartphones" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all mt-3">
          Open Comparison Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
