import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowLeft, Trophy, Star } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { laptops, getLaptopWinnerIndex, laptopSpecGroups } from "@/data/laptops";

export const revalidate = 86400;
export const dynamicParams = true;

const popularLaptopPairs: [string, string][] = [
  // MacBook vs Windows
  ["macbook-air-m4", "dell-xps-13-2025"],
  ["macbook-air-m4", "lenovo-yoga-slim-7x"],
  ["macbook-air-m4", "asus-zenbook-14-oled"],
  ["macbook-air-m4", "hp-spectre-x360"],
  ["macbook-air-m3", "macbook-air-m4"],
  ["macbook-air-m3", "dell-xps-15"],
  ["macbook-pro-14-m4", "macbook-air-m4"],
  ["macbook-pro-14-m4", "dell-xps-15"],
  ["macbook-pro-14-m4", "asus-rog-zephyrus-g14"],
  ["macbook-pro-16-m4-pro", "macbook-pro-14-m4"],
  ["macbook-pro-16-m4-pro", "asus-rog-zephyrus-g16-2025"],
  // M1 vs M2 vs M3 vs M4
  ["macbook-air-m1", "macbook-air-m2"],
  ["macbook-air-m2", "macbook-air-m3"],
  ["macbook-air-m3", "macbook-air-m4"],
  ["macbook-pro-14-m1-pro", "macbook-pro-14-m3-pro"],
  ["macbook-pro-16-m1-pro", "macbook-pro-16-m4-pro"],
  // Gaming laptops
  ["asus-rog-zephyrus-g16-2025", "lenovo-legion-5-gen9"],
  ["asus-rog-zephyrus-g14", "lenovo-legion-5-gen9"],
  ["asus-rog-zephyrus-g14", "asus-rog-strix-g15-2021"],
  ["lenovo-legion-5-gen9", "dell-g15-gaming"],
  ["lenovo-legion-5-gen9", "hp-victus-15"],
  ["asus-tuf-gaming-f15", "hp-victus-15"],
  ["asus-tuf-gaming-f15", "acer-nitro-v-15"],
  ["hp-victus-15", "acer-nitro-v-15"],
  ["lenovo-legion-5-pro-2021", "asus-rog-strix-g15-2021"],
  ["hp-omen-15-2021", "lenovo-legion-5-pro-2021"],
  ["msi-raider-ge76", "asus-rog-zephyrus-g14-2022"],
  // Business / Ultrabooks
  ["lenovo-thinkpad-x1-carbon", "hp-elitebook-ultra-g1i"],
  ["lenovo-thinkpad-x1-carbon", "hp-dragonfly-g4"],
  ["lenovo-thinkpad-x1-carbon", "dell-xps-13-2025"],
  ["lenovo-thinkpad-x1-carbon-gen10", "lenovo-thinkpad-x1-carbon"],
  ["hp-spectre-x360", "lenovo-thinkpad-x1-carbon"],
  ["hp-spectre-x360", "asus-zenbook-14-oled"],
  ["hp-spectre-x360-14-2022", "hp-spectre-x360"],
  ["lenovo-yoga-9i-2022", "hp-spectre-x360"],
  ["lenovo-yoga-slim-7x", "lenovo-yoga-9i-2022"],
  ["microsoft-surface-laptop-6", "lenovo-yoga-slim-7x"],
  ["microsoft-surface-pro-11", "microsoft-surface-laptop-6"],
  ["microsoft-surface-pro-11", "hp-spectre-x360"],
  ["samsung-galaxy-book4-pro", "lg-gram-16"],
  ["samsung-galaxy-book4-pro", "lenovo-thinkpad-x1-carbon"],
  ["samsung-galaxy-book2-pro-360", "samsung-galaxy-book4-pro"],
  ["samsung-galaxy-book-pro-360", "samsung-galaxy-book2-pro-360"],
  ["hp-dragonfly-g4", "lg-gram-16"],
  ["lenovo-thinkpad-z16-gen2", "dell-xps-15"],
  // Dell lineups
  ["dell-xps-13-9310", "dell-xps-13-plus"],
  ["dell-xps-13-plus", "dell-xps-13-2025"],
  ["dell-xps-15", "dell-xps-13-2025"],
  ["dell-xps-15-9510", "dell-xps-15"],
  ["dell-inspiron-15-3530", "dell-g15-gaming"],
  // Budget laptops
  ["lenovo-ideapad-slim-3", "asus-vivobook-15"],
  ["lenovo-ideapad-slim-3", "acer-aspire-5"],
  ["lenovo-ideapad-slim-3", "hp-laptop-15"],
  ["asus-vivobook-15", "acer-aspire-5"],
  ["acer-aspire-5", "hp-laptop-15"],
  ["hp-laptop-15", "dell-inspiron-15-3530"],
  ["msi-modern-15", "asus-vivobook-15"],
  ["lenovo-ideapad-slim-5", "asus-vivobook-s15"],
  ["acer-swift-3-2021", "lenovo-ideapad-slim-3"],
  // OLED display laptops
  ["asus-vivobook-s15", "samsung-galaxy-book4-pro"],
  ["asus-zenbook-14-oled", "lenovo-yoga-slim-7x"],
  ["dell-xps-13-2025", "asus-zenbook-14-oled"],
  // HP vs Dell vs Lenovo
  ["hp-envy-x360", "lenovo-yoga-9i-2022"],
  ["hp-envy-14-2021", "dell-xps-13-9310"],
  ["hp-envy-x360", "asus-vivobook-s15"],
  // Acer lineup
  ["acer-swift-14-ai", "acer-swift-5-2022"],
  ["acer-swift-3-2021", "acer-aspire-5"],
];

function parseSlug(slug: string): [string, string] | null {
  const idx = slug.indexOf("-vs-");
  if (idx === -1) return null;
  return [slug.slice(0, idx), slug.slice(idx + 4)];
}

export async function generateStaticParams() {
  return popularLaptopPairs.map(([a, b]) => ({ slug: `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) return { title: "Laptop Comparison" };
  const [l1, l2] = ids.map((id) => laptops.find((l) => l.id === id));
  if (!l1 || !l2) return { title: "Laptop Comparison" };
  const title = `${l1.brand} ${l1.model} vs ${l2.brand} ${l2.model} — Full Comparison India 2025`;
  const description = `Compare ${l1.brand} ${l1.model} vs ${l2.brand} ${l2.model}: specs, performance, battery, price in India 2025. Which laptop should you buy?`;
  return {
    title,
    description,
    alternates: { canonical: `https://techcompare.in/laptops/compare/${slug}` },
    openGraph: { title, description, type: "website" },
  };
}

const scoreKeys = ["display", "performance", "battery", "portability", "value"] as const;
const scoreLabels: Record<string, string> = {
  display: "Display", performance: "Performance", battery: "Battery", portability: "Portability", value: "Value",
};

function ScoreBar({ label, a, b }: { label: string; a: number; b: number }) {
  const aWin = a > b, bWin = b > a;
  return (
    <div className="grid grid-cols-[1fr_90px_1fr] items-center gap-2 py-1.5">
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

export default async function LaptopComparePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ids = parseSlug(slug);
  if (!ids) notFound();
  const [laptop1, laptop2] = ids.map((id) => laptops.find((l) => l.id === id));
  if (!laptop1 || !laptop2) notFound();

  const totalA = Math.round(Object.values(laptop1.scores).reduce((a, b) => a + b, 0) / 5);
  const totalB = Math.round(Object.values(laptop2.scores).reduce((a, b) => a + b, 0) / 5);
  const winner = totalA > totalB ? laptop1 : totalB > totalA ? laptop2 : null;

  const related = popularLaptopPairs
    .filter(([a, b]) => (a === laptop1.id || b === laptop1.id || a === laptop2.id || b === laptop2.id) && `${a}-vs-${b}` !== slug)
    .slice(0, 6);

  const brandColors: Record<string, string> = {
    Apple: "#1d1d1f", Dell: "#0076ce", ASUS: "#00539c", HP: "#0096d6",
    Lenovo: "#e2231a", Microsoft: "#00a4ef", Acer: "#83b81a", LG: "#a50034",
    Samsung: "#1428a0", MSI: "#cc0000",
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${laptop1.brand} ${laptop1.model} vs ${laptop2.brand} ${laptop2.model}`,
        "url": `https://techcompare.in/laptops/compare/${slug}`,
      }} />

      <Breadcrumbs crumbs={[
        { label: "Laptops", href: "/laptops" },
        { label: `${laptop1.model} vs ${laptop2.model}` },
      ]} />

      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-black text-[var(--text)] mb-2">
          {laptop1.brand} {laptop1.model} <span className="text-indigo-500">vs</span> {laptop2.brand} {laptop2.model}
        </h1>
        <p className="text-[var(--text-muted)] text-sm">Full Comparison — India 2025</p>
        {winner && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-amber-700 dark:text-amber-400 text-sm font-semibold">
            <Trophy className="w-4 h-4" /> Overall Winner: {winner.brand} {winner.model}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[laptop1, laptop2].map((laptop, i) => {
          const total = Math.round(Object.values(laptop.scores).reduce((a, b) => a + b, 0) / 5);
          const color = i === 0 ? "#4f46e5" : "#06b6d4";
          const bc = brandColors[laptop.brand] ?? "#4f46e5";
          return (
            <div key={laptop.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden">
              <div className="relative h-40 flex items-center justify-center p-6" style={{ backgroundColor: bc + "12" }}>
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: color }}>{total}</div>
                {winner?.id === laptop.id && (
                  <div className="absolute top-3 left-3 text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white">Winner</div>
                )}
                <FallbackImage
                  src={laptop.image}
                  fallbackSrc={`https://placehold.co/220x130/${bc.replace("#","")}/ffffff?text=${encodeURIComponent(laptop.model.slice(0,12))}`}
                  alt={`${laptop.brand} ${laptop.model}`} width={220} height={130}
                  className="object-contain h-28 w-auto drop-shadow-lg"
                />
              </div>
              <div className="p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] font-semibold">{laptop.brand}</p>
                <p className="font-bold text-[var(--text)] text-base mb-1">{laptop.model}</p>
                <p className="font-bold text-lg" style={{ color }}>₹{laptop.price.toLocaleString("en-IN")}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{laptop.launchDate}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 flex items-center justify-center gap-1">
                  <Trophy className="w-3 h-3 text-amber-500" />{laptop.bestFor}
                </p>
                <Link href={`/laptops/${laptop.id}`} className="text-xs text-indigo-600 hover:underline mt-2 block">View full specs →</Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Scores */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 mb-6">
        <h2 className="font-bold text-[var(--text)] mb-1 flex items-center gap-2"><Star className="w-4 h-4 text-amber-500" /> Score Comparison</h2>
        <div className="flex justify-between text-xs text-[var(--text-muted)] mb-4">
          <span className="font-semibold text-indigo-600">{laptop1.model}</span>
          <span className="font-semibold text-cyan-600">{laptop2.model}</span>
        </div>
        <div className="space-y-1">
          {scoreKeys.map((k) => (
            <ScoreBar key={k} label={scoreLabels[k]} a={laptop1.scores[k]} b={laptop2.scores[k]} />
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
              <tr className="border-b border-[var(--border)]">
                <th className="text-left px-5 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase w-32">Spec</th>
                <th className="px-5 py-3 text-center text-sm font-bold text-indigo-600">{laptop1.brand} {laptop1.model}</th>
                <th className="px-5 py-3 text-center text-sm font-bold text-cyan-600">{laptop2.brand} {laptop2.model}</th>
              </tr>
            </thead>
            <tbody>
              {laptopSpecGroups.flatMap((g) =>
                g.keys.map((key, ri) => {
                  const winnerIdx = getLaptopWinnerIndex(key, [laptop1, laptop2]);
                  const fmt = (l: typeof laptop1) => key === "price" ? `₹${Number(l[key]).toLocaleString("en-IN")}` : String(l[key]);
                  return (
                    <tr key={String(key)} className={`border-b border-[var(--border)] ${ri % 2 === 0 ? "" : "bg-[var(--bg-subtle)]/40"}`}>
                      <td className="px-5 py-3 text-xs font-medium text-[var(--text-muted)] whitespace-nowrap capitalize">{String(key).replace(/([A-Z])/g, " $1")}</td>
                      <td className={`px-5 py-3 text-center text-sm ${winnerIdx === 0 ? "font-semibold text-indigo-600" : "text-[var(--text)]"}`}>{fmt(laptop1)}</td>
                      <td className={`px-5 py-3 text-center text-sm ${winnerIdx === 1 ? "font-semibold text-cyan-600" : "text-[var(--text)]"}`}>{fmt(laptop2)}</td>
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
        {[laptop1, laptop2].map((laptop, i) => (
          <div key={laptop.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">{laptop.model} — Key Features</p>
            <ul className="space-y-2">
              {laptop.features.map((f) => (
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
        {[laptop1, laptop2].map((laptop, i) => (
          <div key={laptop.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">Buy {laptop.model}</p>
            <div className="flex flex-col gap-2">
              {laptop.buyLinks.map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="text-sm px-4 py-2 rounded-lg border border-[var(--border)] hover:border-indigo-400 hover:text-indigo-600 text-[var(--text-muted)] transition-all text-center">
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {related.length > 0 && (
        <div className="mb-8">
          <h3 className="font-bold text-[var(--text)] mb-4">Related Comparisons</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map(([a, b]) => {
              const la = laptops.find((l) => l.id === a);
              const lb = laptops.find((l) => l.id === b);
              if (!la || !lb) return null;
              return (
                <Link key={`${a}-vs-${b}`} href={`/laptops/compare/${a}-vs-${b}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 transition-all text-sm">
                  <span className="text-[var(--text)] font-medium">{la.model} vs {lb.model}</span>
                  <span className="text-indigo-500 shrink-0">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between flex-wrap gap-4">
        <Link href="/laptops" className="inline-flex items-center gap-2 text-sm text-indigo-600 hover:underline">
          <ArrowLeft className="w-4 h-4" /> Compare more laptops
        </Link>
        <Link href={`/laptops/${laptop1.id}`} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">Full specs: {laptop1.model} →</Link>
        <Link href={`/laptops/${laptop2.id}`} className="text-sm text-[var(--text-muted)] hover:text-[var(--text)]">Full specs: {laptop2.model} →</Link>
      </div>
    </div>
  );
}
