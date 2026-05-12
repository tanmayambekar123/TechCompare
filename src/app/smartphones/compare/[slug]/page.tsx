import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle, ArrowLeft, Trophy, Star } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { phones, getWinnerIndex, specGroups } from "@/data/phones";

export const revalidate = 86400;
export const dynamicParams = true;

// ── Popular pairs to pre-render statically ──────────────────────────────────
const popularPhonePairs: [string, string][] = [
  // Flagship head-to-heads
  ["iphone-16-pro", "samsung-galaxy-s25-ultra"],
  ["iphone-16-pro", "google-pixel-9-pro"],
  ["iphone-16-pro", "oneplus-13"],
  ["iphone-16", "samsung-galaxy-s25"],
  ["iphone-16", "google-pixel-9"],
  ["iphone-16", "oneplus-13"],
  ["samsung-galaxy-s25-ultra", "google-pixel-9-pro"],
  ["samsung-galaxy-s25-ultra", "oneplus-13"],
  ["samsung-galaxy-s25", "google-pixel-9"],
  ["samsung-galaxy-s25", "xiaomi-15-pro"],
  ["google-pixel-9-pro", "xiaomi-15-pro"],
  ["oneplus-13", "xiaomi-15-pro"],
  // 2025 Gen
  ["iphone-17-pro", "samsung-galaxy-s26-ultra"],
  ["iphone-17-pro", "google-pixel-10-pro"],
  ["iphone-17", "samsung-galaxy-s25-edge"],
  ["oneplus-14", "xiaomi-15-ultra"],
  ["samsung-galaxy-s26-ultra", "google-pixel-10-pro"],
  // 2024 Gen
  ["iphone-15-pro-max", "samsung-galaxy-s24-ultra"],
  ["iphone-15-pro", "samsung-galaxy-s24-ultra"],
  ["iphone-15-pro-max", "google-pixel-9-pro"],
  ["samsung-galaxy-s24-ultra", "google-pixel-9-pro"],
  ["samsung-galaxy-s24-ultra", "oneplus-12"],
  ["google-pixel-8-pro", "samsung-galaxy-s24-ultra"],
  ["iphone-15", "samsung-galaxy-s24"],
  ["iphone-15", "google-pixel-8-pro"],
  // 2023 Gen
  ["iphone-15-pro-max", "samsung-galaxy-s23-ultra"],
  ["samsung-galaxy-s23-ultra", "google-pixel-8-pro"],
  ["samsung-galaxy-s23-ultra", "oneplus-11r"],
  ["iphone-15", "samsung-galaxy-s23"],
  // 2022 Gen
  ["iphone-14-pro-max", "samsung-galaxy-s22-ultra"],
  ["iphone-14-pro", "samsung-galaxy-s22-ultra"],
  ["iphone-14-pro-max", "google-pixel-7-pro"],
  ["samsung-galaxy-s22-ultra", "google-pixel-7-pro"],
  ["iphone-14", "samsung-galaxy-s22"],
  ["nothing-phone-2", "nothing-phone-1"],
  // 2021 Gen
  ["iphone-13-pro-max", "samsung-galaxy-s21-ultra"],
  ["iphone-13-pro", "samsung-galaxy-s21-ultra"],
  ["iphone-13", "samsung-galaxy-s21"],
  ["samsung-galaxy-s21-ultra", "google-pixel-6-pro"],
  ["oneplus-9-pro", "samsung-galaxy-s21-ultra"],
  // Mid-range battles
  ["samsung-galaxy-a55", "google-pixel-8a"],
  ["samsung-galaxy-a55", "nothing-phone-2a"],
  ["samsung-galaxy-a55", "realme-13-pro-plus"],
  ["samsung-galaxy-a35", "poco-x6-pro"],
  ["nothing-phone-2a", "poco-x6-pro"],
  ["nothing-phone-2a", "oneplus-nord-4"],
  ["oneplus-nord-4", "poco-x6-pro"],
  ["oneplus-nord-4", "samsung-galaxy-a55"],
  ["google-pixel-8a", "nothing-phone-2a"],
  ["google-pixel-8a", "samsung-galaxy-a55"],
  ["realme-13-pro-plus", "poco-x6-pro"],
  ["redmi-note-13-pro-plus", "poco-x6-pro"],
  ["redmi-note-13-pro-plus", "samsung-galaxy-a35"],
  // Budget phones
  ["redmi-13-5g", "poco-m6-pro"],
  ["redmi-13-5g", "samsung-galaxy-m35-5g"],
  ["poco-m6-pro", "samsung-galaxy-m35-5g"],
  ["realme-c65-5g", "redmi-13-5g"],
  ["motorola-moto-g64-5g", "redmi-13-5g"],
  ["oneplus-nord-ce4-lite", "poco-m6-pro"],
  // OnePlus lineups
  ["oneplus-13", "oneplus-12"],
  ["oneplus-12", "oneplus-11r"],
  ["oneplus-11r", "oneplus-nord-4"],
  ["oneplus-nord-4", "oneplus-nord-3"],
  ["oneplus-nord-3", "oneplus-nord-ce-3-lite"],
  // Xiaomi vs Redmi
  ["xiaomi-15-pro", "xiaomi-14"],
  ["xiaomi-14", "xiaomi-12-pro"],
  ["redmi-note-13-pro-plus", "redmi-note-13-5g"],
  ["redmi-note-10-pro-max", "redmi-note-10-pro"],
  // iQOO battles
  ["iqoo-13", "iqoo-12"],
  ["iqoo-neo-9-pro", "iqoo-z9-pro"],
  ["iqoo-z9-pro", "iqoo-z9x"],
  // Realme vs Poco
  ["realme-gt-7-pro", "poco-f6-pro"],
  ["poco-f6-pro", "poco-f6"],
  ["poco-f5-pro", "poco-f5"],
  ["realme-gt-5-pro", "poco-f5-pro"],
  // Foldables
  ["samsung-galaxy-z-fold-5", "samsung-galaxy-z-flip-5"],
  ["samsung-galaxy-z-fold-5", "oneplus-open"],
  ["samsung-galaxy-z-flip-6", "motorola-razr-50-ultra"],
  ["samsung-galaxy-z-fold-4", "samsung-galaxy-z-fold-3"],
  // Google Pixel series
  ["google-pixel-9-pro", "google-pixel-9"],
  ["google-pixel-9", "google-pixel-8-pro"],
  ["google-pixel-8-pro", "google-pixel-7-pro"],
  ["google-pixel-7-pro", "google-pixel-6-pro"],
  ["google-pixel-7a", "google-pixel-8a"],
  // iPhone generations
  ["iphone-16-pro", "iphone-15-pro"],
  ["iphone-15-pro", "iphone-14-pro"],
  ["iphone-14-pro", "iphone-13-pro"],
  ["iphone-16", "iphone-15"],
  ["iphone-15", "iphone-14"],
  ["iphone-14", "iphone-13"],
  // Vivo & Oppo
  ["vivo-x200-pro", "oppo-find-x8-pro"],
  ["vivo-v40-pro", "oppo-reno-13-pro"],
  ["vivo-v40", "oppo-reno-13"],
  ["vivo-v40-pro", "realme-13-pro-plus"],
  // Nothing series
  ["nothing-phone-3", "nothing-phone-2"],
  ["nothing-phone-3a-pro", "nothing-phone-3a"],
  ["nothing-phone-3a", "nothing-phone-2a"],
  // Motorola
  ["motorola-edge-60-pro", "motorola-edge-50-pro"],
  ["motorola-edge-50-pro", "motorola-edge-50-fusion"],
  // Samsung A series
  ["samsung-galaxy-a56", "samsung-galaxy-a55"],
  ["samsung-galaxy-a55", "samsung-galaxy-a53-5g"],
  ["samsung-galaxy-a53-5g", "samsung-galaxy-a52s-5g"],
];

function parseSlug(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx === -1) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  return popularPhonePairs.map(([a, b]) => ({ slug: `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) return { title: "Phone Comparison" };
  const [p1, p2] = ids.map((id) => phones.find((p) => p.id === id));
  if (!p1 || !p2) return { title: "Phone Comparison" };
  const title = `${p1.brand} ${p1.model} vs ${p2.brand} ${p2.model} — Full Comparison India 2025`;
  const description = `Compare ${p1.brand} ${p1.model} vs ${p2.brand} ${p2.model}: specs, camera, battery, price & performance. Which is better in India 2025?`;
  return {
    title,
    description,
    alternates: { canonical: `https://techcompare.in/smartphones/compare/${slug}` },
    openGraph: { title, description, type: "website" },
  };
}

const scoreKeys = ["display", "camera", "battery", "performance", "value"] as const;
const scoreLabels: Record<string, string> = {
  display: "Display", camera: "Camera", battery: "Battery", performance: "Performance", value: "Value for Money",
};

function ScoreBar({ label, a, b }: { label: string; a: number; b: number }) {
  const aWin = a > b, bWin = b > a;
  return (
    <div className="grid grid-cols-[1fr_80px_1fr] items-center gap-2 py-1.5">
      <div className="flex items-center gap-2 justify-end">
        <span className={`text-sm font-bold ${aWin ? "text-indigo-600" : "text-[var(--text)]"}`}>{a}/10</span>
        <div className="w-20 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden flex justify-end">
          <div className="h-full rounded-full bg-indigo-500" style={{ width: `${a * 10}%` }} />
        </div>
      </div>
      <p className="text-xs text-center text-[var(--text-muted)] font-medium">{label}</p>
      <div className="flex items-center gap-2">
        <div className="w-20 h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
          <div className="h-full rounded-full bg-cyan-500" style={{ width: `${b * 10}%` }} />
        </div>
        <span className={`text-sm font-bold ${bWin ? "text-cyan-600" : "text-[var(--text)]"}`}>{b}/10</span>
      </div>
    </div>
  );
}

export default async function PhoneComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) notFound();
  const [phone1, phone2] = ids.map((id) => phones.find((p) => p.id === id));
  if (!phone1 || !phone2) notFound();

  const totalA = Math.round(Object.values(phone1.scores).reduce((a, b) => a + b, 0) / 5);
  const totalB = Math.round(Object.values(phone2.scores).reduce((a, b) => a + b, 0) / 5);
  const winner = totalA > totalB ? phone1 : totalB > totalA ? phone2 : null;

  const relatedPairs = popularPhonePairs
    .filter(([a, b]) => (a === phone1.id || b === phone1.id || a === phone2.id || b === phone2.id) && `${a}-vs-${b}` !== slug)
    .slice(0, 6);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${phone1.brand} ${phone1.model} vs ${phone2.brand} ${phone2.model}`,
        "url": `https://techcompare.in/smartphones/compare/${slug}`,
        "description": `Full comparison of ${phone1.brand} ${phone1.model} vs ${phone2.brand} ${phone2.model} in India 2025`,
      }} />

      <Breadcrumbs crumbs={[
        { label: "Smartphones", href: "/smartphones" },
        { label: `${phone1.model} vs ${phone2.model}` },
      ]} />

      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-black text-[var(--text)] mb-2">
          {phone1.brand} {phone1.model} <span className="text-indigo-500">vs</span> {phone2.brand} {phone2.model}
        </h1>
        <p className="text-[var(--text-muted)] text-sm">Full Comparison — India 2025</p>
        {winner && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold">
            <Trophy className="w-4 h-4" /> Overall Winner: {winner.brand} {winner.model}
          </div>
        )}
      </div>

      {/* Device cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[phone1, phone2].map((phone, i) => {
          const total = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
          const color = i === 0 ? "#4f46e5" : "#06b6d4";
          return (
            <div key={phone.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="relative h-44 flex items-center justify-center p-6" style={{ backgroundColor: color + "12" }}>
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: color }}>{total}</div>
                {total === (i === 0 ? totalA : totalB) && winner?.id === phone.id && (
                  <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">Winner</div>
                )}
                <FallbackImage
                  src={phone.image}
                  fallbackSrc={`https://placehold.co/100x140/${color.replace("#","")}/ffffff?text=${encodeURIComponent(phone.model.split(" ").slice(-1)[0])}`}
                  alt={`${phone.brand} ${phone.model}`} width={100} height={140}
                  className="object-contain h-36 w-auto drop-shadow-xl"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] font-semibold">{phone.brand}</p>
                <p className="font-bold text-[var(--text)] text-base mb-1">{phone.model}</p>
                <p className="font-bold text-lg" style={{ color }}> ₹{phone.price.toLocaleString("en-IN")}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{phone.launchDate}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 flex items-center justify-center gap-1">
                  <Trophy className="w-3 h-3 text-amber-500" />{phone.bestFor}
                </p>
                <Link href={`/smartphones/${phone.id}`} className="text-xs text-indigo-600 hover:underline mt-2 block">View full specs →</Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Score comparison */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
        <h2 className="font-bold text-[var(--text)] mb-1 flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" /> Score Comparison</h2>
        <div className="flex justify-between text-xs text-[var(--text-muted)] mb-4">
          <span className="font-semibold text-indigo-600">{phone1.model}</span>
          <span className="font-semibold text-cyan-600">{phone2.model}</span>
        </div>
        <div className="space-y-1">
          {scoreKeys.map((k) => (
            <ScoreBar key={k} label={scoreLabels[k]} a={phone1.scores[k]} b={phone2.scores[k]} />
          ))}
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <ScoreBar label="Overall" a={totalA} b={totalB} />
          </div>
        </div>
      </div>

      {/* Spec table */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
        <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
          <h2 className="font-bold text-[var(--text)]">Specifications</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-card)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase w-32">Spec</th>
                <th className="px-5 py-3 text-center text-sm font-bold text-indigo-600">{phone1.brand} {phone1.model}</th>
                <th className="px-5 py-3 text-center text-sm font-bold text-cyan-600">{phone2.brand} {phone2.model}</th>
              </tr>
            </thead>
            <tbody>
              {specGroups.flatMap((g) =>
                g.keys.map((key, ri) => {
                  const winnerIdx = getWinnerIndex(key as never, [phone1, phone2]);
                  const v1 = key === "price" ? `₹${Number(phone1[key as keyof typeof phone1]).toLocaleString("en-IN")}` : String(phone1[key as keyof typeof phone1]);
                  const v2 = key === "price" ? `₹${Number(phone2[key as keyof typeof phone2]).toLocaleString("en-IN")}` : String(phone2[key as keyof typeof phone2]);
                  return (
                    <tr key={String(key)} className={`border-b border-[var(--border)] ${ri % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                      <td className="px-5 py-3 text-xs font-medium text-[var(--text-muted)] whitespace-nowrap capitalize">{String(key).replace(/([A-Z])/g, " $1")}</td>
                      <td className={`px-5 py-3 text-center text-sm ${winnerIdx === 0 ? "font-semibold text-indigo-600" : "text-[var(--text)]"}`}>{v1}</td>
                      <td className={`px-5 py-3 text-center text-sm ${winnerIdx === 1 ? "font-semibold text-cyan-600" : "text-[var(--text)]"}`}>{v2}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {[phone1, phone2].map((phone, i) => (
          <div key={phone.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{phone.model} — Key Features</p>
            <ul className="space-y-2">
              {phone.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${i === 0 ? "text-indigo-500" : "text-cyan-500"}`} />{f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Buy links */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        {[phone1, phone2].map((phone, i) => (
          <div key={phone.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">Buy {phone.model}</p>
            <div className="flex flex-col gap-2">
              {phone.buyLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-lg border border-[var(--border)] hover:border-indigo-400 hover:text-indigo-600 text-[var(--text-muted)] transition-all text-center">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Related comparisons */}
      {relatedPairs.length > 0 && (
        <div className="mb-8">
          <h3 className="font-bold text-[var(--text)] mb-4">Related Comparisons</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedPairs.map(([a, b]) => {
              const pa = phones.find((p) => p.id === a);
              const pb = phones.find((p) => p.id === b);
              if (!pa || !pb) return null;
              return (
                <Link key={`${a}-vs-${b}`} href={`/smartphones/compare/${a}-vs-${b}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 transition-all text-sm">
                  <span className="text-[var(--text)] font-medium">{pa.model} vs {pb.model}</span>
                  <span className="text-indigo-500 shrink-0">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <Link href="/smartphones" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Compare more phones
        </Link>
        <Link href={`/smartphones/${phone1.id}`} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
          Full specs: {phone1.model} →
        </Link>
        <Link href={`/smartphones/${phone2.id}`} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)] transition-colors">
          Full specs: {phone2.model} →
        </Link>
      </div>
    </div>
  );
}
