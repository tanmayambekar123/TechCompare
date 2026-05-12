import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft, Trophy } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { earphones } from "@/data/earphones";

export const revalidate = 86400;
export const dynamicParams = true;

const popularEarphonePairs: [string, string][] = [
  ["airpods-pro-2", "sony-wf-1000xm5"],
  ["airpods-pro-2", "samsung-galaxy-buds-3-pro"],
  ["airpods-pro-2", "nothing-ear-2"],
  ["airpods-4", "airpods-pro-2"],
  ["sony-wf-1000xm5", "sony-wf-1000xm6"],
  ["sony-wf-1000xm5", "samsung-galaxy-buds-3-pro"],
  ["sony-wf-1000xm6", "airpods-pro-2"],
  ["samsung-galaxy-buds-3-pro", "nothing-ear-2"],
  ["samsung-galaxy-buds-3-pro", "oneplus-buds-3-pro"],
  ["samsung-galaxy-buds-3", "samsung-galaxy-buds-3-pro"],
  ["nothing-ear-3", "nothing-ear-2"],
  ["nothing-ear-2", "nothing-ear-a"],
  ["nothing-ear-3", "oneplus-buds-3-pro"],
  ["oneplus-buds-3-pro", "oneplus-buds-pro-3"],
  ["oneplus-buds-pro-3", "nothing-ear-3"],
  ["jbl-tour-pro-2", "sony-wf-1000xm5"],
  ["bose-qc-earbuds-2", "sony-wf-1000xm5"],
  ["bose-qc-earbuds-2", "airpods-pro-2"],
  ["jabra-elite-10", "sony-wf-1000xm5"],
  ["sennheiser-mtw4", "sony-wf-1000xm5"],
  ["oppo-enco-x3", "oneplus-buds-3-pro"],
  ["realme-buds-air-5-pro", "nothing-ear-a"],
  ["samsung-galaxy-buds-fe", "samsung-galaxy-buds-3"],
  ["sony-linkbuds-s", "airpods-pro-2"],
  ["boat-airdopes-621-anc", "realme-buds-air-5-pro"],
  ["oneplus-buds-2r", "boat-airdopes-621-anc"],
  ["realme-buds-t300", "oneplus-buds-2r"],
  ["noise-buds-vs404", "boat-airdopes-141"],
  ["soundcore-liberty-4-nc", "nothing-ear-a"],
  ["boat-airdopes-311v2", "ptron-bassbuds-pro-v2"],
];

function parseSlug(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx === -1) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  return popularEarphonePairs.map(([a, b]) => ({ slug: `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) return { title: "Earphone Comparison" };
  const [e1, e2] = ids.map((id) => earphones.find((e) => e.id === id));
  if (!e1 || !e2) return { title: "Earphone Comparison" };
  const title = `${e1.brand} ${e1.model} vs ${e2.brand} ${e2.model} — TWS Comparison India 2025`;
  const description = `Compare ${e1.brand} ${e1.model} vs ${e2.brand} ${e2.model}: ANC, sound quality, battery life and price in India 2025.`;
  return {
    title, description,
    alternates: { canonical: `https://techcompare.in/earphones/compare/${slug}` },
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

export default async function EarphoneComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) notFound();
  const [ear1, ear2] = ids.map((id) => earphones.find((e) => e.id === id));
  if (!ear1 || !ear2) notFound();

  const totalA = Math.round(Object.values(ear1.scores).reduce((a, b) => a + b, 0) / 5);
  const totalB = Math.round(Object.values(ear2.scores).reduce((a, b) => a + b, 0) / 5);
  const winner = totalA > totalB ? ear1 : totalB > totalA ? ear2 : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "name": `${ear1.brand} ${ear1.model} vs ${ear2.brand} ${ear2.model}` }} />
      <Breadcrumbs crumbs={[{ label: "Earphones", href: "/earphones" }, { label: `${ear1.model} vs ${ear2.model}` }]} />

      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-black text-[var(--text)] mb-2">
          {ear1.brand} {ear1.model} <span className="text-indigo-500">vs</span> {ear2.brand} {ear2.model}
        </h1>
        <p className="text-[var(--text-muted)] text-sm">TWS Earphone Comparison — India 2025</p>
        {winner && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold">
            <Trophy className="w-4 h-4" /> Winner: {winner.brand} {winner.model}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[ear1, ear2].map((ear, i) => {
          const total = Math.round(Object.values(ear.scores).reduce((a, b) => a + b, 0) / 5);
          const color = i === 0 ? "#4f46e5" : "#06b6d4";
          return (
            <div key={ear.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="relative h-36 flex items-center justify-center p-4" style={{ backgroundColor: color + "12" }}>
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: color }}>{total}</div>
                {winner?.id === ear.id && <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">Winner</div>}
                <FallbackImage src={ear.image}
                  fallbackSrc={`https://placehold.co/120x120/${color.replace("#","")}/ffffff?text=${encodeURIComponent(ear.model.slice(0,8))}`}
                  alt={`${ear.brand} ${ear.model}`} width={120} height={120} className="object-contain h-24 w-auto drop-shadow-lg" />
              </div>
              <div className="p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] font-semibold">{ear.brand}</p>
                <p className="font-bold text-[var(--text)] text-sm mb-1">{ear.model}</p>
                <p className="font-bold" style={{ color }}>₹{ear.price.toLocaleString("en-IN")}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{ear.type} · {ear.launchDate}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
        <div className="flex justify-between text-xs text-[var(--text-muted)] mb-4">
          <span className="font-semibold text-indigo-600">{ear1.model}</span>
          <span className="font-semibold text-cyan-600">{ear2.model}</span>
        </div>
        {(["sound", "anc", "battery", "comfort", "value"] as const).map((k) => (
          <ScoreBar key={k} label={k === "anc" ? "ANC" : k.charAt(0).toUpperCase() + k.slice(1)} a={ear1.scores[k]} b={ear2.scores[k]} />
        ))}
        <div className="mt-3 pt-3 border-t border-[var(--border)]">
          <ScoreBar label="Overall" a={totalA} b={totalB} />
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-8">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)]">Key Specs</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border)]">
              <th className="text-left px-5 py-3 text-xs text-[var(--text-muted)] uppercase w-28">Spec</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-indigo-600">{ear1.model}</th>
              <th className="px-5 py-3 text-center text-sm font-bold text-cyan-600">{ear2.model}</th>
            </tr>
          </thead>
          <tbody>
            {([
              ["Price", `₹${ear1.price.toLocaleString("en-IN")}`, `₹${ear2.price.toLocaleString("en-IN")}`],
              ["Type", ear1.type, ear2.type],
              ["ANC", ear1.anc ? `Yes (${ear1.ancDb} dB)` : "No", ear2.anc ? `Yes (${ear2.ancDb} dB)` : "No"],
              ["Bud Battery", ear1.batteryBud, ear2.batteryBud],
              ["Total Battery", ear1.totalBattery, ear2.totalBattery],
              ["Connectivity", ear1.connectivity, ear2.connectivity],
              ["Latency", ear1.latency, ear2.latency],
              ["Water Resistance", ear1.waterResistance, ear2.waterResistance],
              ["Best For", ear1.bestFor, ear2.bestFor],
            ] as [string, string, string][]).map(([label, v1, v2], ri) => (
              <tr key={label} className={`border-b border-[var(--border)] ${ri % 2 ? "bg-[var(--bg-subtle)]/40" : ""}`}>
                <td className="px-5 py-3 text-xs font-medium text-[var(--text-muted)]">{label}</td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">{v1}</td>
                <td className="px-5 py-3 text-center text-sm text-[var(--text)]">{v2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[ear1, ear2].map((ear, i) => (
          <div key={ear.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{ear.model} — Features</p>
            <ul className="space-y-2">
              {ear.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${i === 0 ? "text-indigo-500" : "text-cyan-500"}`} />{f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Link href="/earphones" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Compare more earphones
      </Link>
    </div>
  );
}
