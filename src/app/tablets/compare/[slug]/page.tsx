import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft, Trophy } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { tablets } from "@/data/tablets";

export const revalidate = 86400;
export const dynamicParams = true;

const popularTabletPairs: [string, string][] = [
  ["ipad-pro-m4", "samsung-galaxy-tab-s10-ultra"],
  ["ipad-pro-m4", "ipad-air-m2"],
  ["ipad-pro-m5", "ipad-pro-m4"],
  ["ipad-air-m2", "samsung-galaxy-tab-s10-plus"],
  ["samsung-galaxy-tab-s10-ultra", "samsung-galaxy-tab-s10-plus"],
  ["samsung-galaxy-tab-s10-ultra", "oneplus-pad-2"],
  ["samsung-galaxy-tab-s9-plus", "samsung-galaxy-tab-s10-plus"],
  ["oneplus-pad-2", "xiaomi-pad-7-pro"],
  ["oneplus-pad-2", "samsung-galaxy-tab-s10-plus"],
  ["xiaomi-pad-7-pro", "samsung-galaxy-tab-s10-plus"],
  ["xiaomi-pad-7", "xiaomi-pad-7-pro"],
  ["ipad-mini-7", "samsung-galaxy-tab-s9-plus"],
  ["samsung-galaxy-tab-s10-fe", "samsung-galaxy-tab-a9-plus"],
  ["samsung-galaxy-tab-a9-plus", "samsung-galaxy-tab-a9"],
  ["lenovo-tab-p12", "samsung-galaxy-tab-a9-plus"],
  ["lenovo-tab-p11-pro-gen2", "lenovo-tab-p12"],
  ["realme-pad-2", "realme-pad-2-pro"],
  ["samsung-galaxy-z-fold-6", "oneplus-open"],
  ["samsung-galaxy-tab-s10-fe", "oneplus-pad-go"],
  ["iqoo-pad-2", "oneplus-pad-2"],
  ["vivo-pad-3-pro", "iqoo-pad-2"],
  ["amazon-fire-hd-10-2023", "samsung-galaxy-tab-a9"],
  ["oppo-pad-3", "xiaomi-pad-7-pro"],
  ["ipad-pro-m4", "microsoft-surface-pro-11"],
];

function parseSlug(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx === -1) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  return popularTabletPairs.map(([a, b]) => ({ slug: `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) return { title: "Tablet Comparison" };
  const [t1, t2] = ids.map((id) => tablets.find((t) => t.id === id));
  if (!t1 || !t2) return { title: "Tablet Comparison" };
  const title = `${t1.brand} ${t1.model} vs ${t2.brand} ${t2.model} — Tablet Comparison India 2025`;
  const description = `Compare ${t1.brand} ${t1.model} vs ${t2.brand} ${t2.model}: display, performance, battery and price in India 2025.`;
  return {
    title, description,
    alternates: { canonical: `https://techcompare.in/tablets/compare/${slug}` },
  };
}

function ScoreBar({ label, a, b }: { label: string; a: number; b: number }) {
  return (
    <div className="grid grid-cols-[1fr_90px_1fr] items-center gap-2 py-1.5">
      <div className="flex items-center gap-2 justify-end">
        <span className={`text-sm font-bold ${a > b ? "text-indigo-600" : "text-[var(--text)]"}`}>{a}/10</span>
        <div className="w-20 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden flex justify-end">
          <div className="h-full rounded-full bg-indigo-500" style={{ width: `${a * 10}%` }} />
        </div>
      </div>
      <p className="text-xs text-center text-[var(--text-muted)] font-medium">{label}</p>
      <div className="flex items-center gap-2">
        <div className="w-20 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div className="h-full rounded-full bg-cyan-500" style={{ width: `${b * 10}%` }} />
        </div>
        <span className={`text-sm font-bold ${b > a ? "text-cyan-600" : "text-[var(--text)]"}`}>{b}/10</span>
      </div>
    </div>
  );
}

export default async function TabletComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) notFound();
  const [tab1, tab2] = ids.map((id) => tablets.find((t) => t.id === id));
  if (!tab1 || !tab2) notFound();

  const totalA = Math.round(Object.values(tab1.scores).reduce((a, b) => a + b, 0) / 5);
  const totalB = Math.round(Object.values(tab2.scores).reduce((a, b) => a + b, 0) / 5);
  const winner = totalA > totalB ? tab1 : totalB > totalA ? tab2 : null;

  const scoreKeys = ["display", "performance", "battery", "value", "portability"] as const;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "name": `${tab1.brand} ${tab1.model} vs ${tab2.brand} ${tab2.model}` }} />
      <Breadcrumbs crumbs={[{ label: "Tablets", href: "/tablets" }, { label: `${tab1.model} vs ${tab2.model}` }]} />

      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-black text-[var(--text)] mb-2">
          {tab1.brand} {tab1.model} <span className="text-indigo-500">vs</span> {tab2.brand} {tab2.model}
        </h1>
        <p className="text-[var(--text-muted)] text-sm">Tablet Comparison — India 2025</p>
        {winner && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold">
            <Trophy className="w-4 h-4" /> Winner: {winner.brand} {winner.model}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[tab1, tab2].map((tab, i) => {
          const total = Math.round(Object.values(tab.scores).reduce((a, b) => a + b, 0) / 5);
          const color = i === 0 ? "#4f46e5" : "#06b6d4";
          return (
            <div key={tab.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="relative h-40 flex items-center justify-center p-4" style={{ backgroundColor: color + "12" }}>
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: color }}>{total}</div>
                {winner?.id === tab.id && <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">Winner</div>}
                <FallbackImage src={tab.image}
                  fallbackSrc={`https://placehold.co/160x120/${color.replace("#","")}/ffffff?text=${encodeURIComponent(tab.model.slice(0,10))}`}
                  alt={`${tab.brand} ${tab.model}`} width={160} height={120} className="object-contain h-28 w-auto drop-shadow-lg" />
              </div>
              <div className="p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] font-semibold">{tab.brand}</p>
                <p className="font-bold text-[var(--text)] text-sm mb-1">{tab.model}</p>
                <p className="font-bold" style={{ color }}>₹{tab.price.toLocaleString("en-IN")}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{tab.launchDate}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
        <div className="flex justify-between text-xs text-[var(--text-muted)] mb-4">
          <span className="font-semibold text-indigo-600">{tab1.model}</span>
          <span className="font-semibold text-cyan-600">{tab2.model}</span>
        </div>
        {scoreKeys.filter((k) => k in tab1.scores).map((k) => (
          <ScoreBar key={k} label={k.charAt(0).toUpperCase() + k.slice(1)} a={(tab1.scores as Record<string, number>)[k] ?? 0} b={(tab2.scores as Record<string, number>)[k] ?? 0} />
        ))}
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <ScoreBar label="Overall" a={totalA} b={totalB} />
        </div>
      </div>

      {/* Quick spec compare */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)]">Key Specs</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs text-[var(--text-muted)] uppercase w-28">Spec</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-indigo-600">{tab1.model}</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-cyan-600">{tab2.model}</th>
            </tr>
          </thead>
          <tbody>
            {(["price", "display", "chipset", "ram", "storage", "battery", "weight", "os"] as const).map((k, ri) => (
              <tr key={k} className={`border-b border-[var(--border)] ${ri % 2 ? "bg-[var(--bg-subtle)]/40" : ""}`}>
                <td className="px-5 py-3 text-xs font-medium text-[var(--text-muted)] capitalize">{k}</td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">
                  {k === "price" ? `₹${tab1.price.toLocaleString("en-IN")}` : String(tab1[k])}
                </td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">
                  {k === "price" ? `₹${tab2.price.toLocaleString("en-IN")}` : String(tab2[k])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[tab1, tab2].map((tab, i) => (
          <div key={tab.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{tab.model} — Features</p>
            <ul className="space-y-2">
              {tab.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${i === 0 ? "text-indigo-500" : "text-cyan-500"}`} />{f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Link href="/tablets" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Compare more tablets
      </Link>
    </div>
  );
}
