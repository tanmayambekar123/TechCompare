import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Star, ArrowLeft, Trophy, Calendar, ShoppingCart, ExternalLink } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PriceCounter from "@/components/PriceCounter";
import { phones, specLabels } from "@/data/phones";

const BASE = "https://techcompare.in";

export async function generateStaticParams() {
  return phones.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const phone = phones.find((p) => p.id === id);
  if (!phone) return { title: "Phone | TechCompare" };
  const title = `${phone.brand} ${phone.model} Full Specs, Price & Review`;
  const description = `${phone.brand} ${phone.model} full specs: ${phone.display}, ${phone.chipset}, ${phone.ram} RAM, ${phone.battery} battery. Price ₹${phone.price.toLocaleString("en-IN")} in India. Launched ${phone.launchDate}.`;
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/smartphones/${phone.id}` },
    openGraph: {
      title,
      description,
      images: [{ url: phone.image, width: 400, height: 600, alt: `${phone.brand} ${phone.model}` }],
    },
  };
}

const scoreLabels: { key: keyof typeof phones[0]["scores"]; label: string }[] = [
  { key: "display", label: "Display" },
  { key: "camera", label: "Camera" },
  { key: "battery", label: "Battery" },
  { key: "performance", label: "Performance" },
  { key: "value", label: "Value" },
];

function getBrandColor(brand: string) {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

export default async function PhoneDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const phone = phones.find((p) => p.id === id);

  if (!phone) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[var(--text)] mb-4">Phone not found</h1>
        <Link href="/smartphones" className="text-indigo-600 hover:underline">← Back to Smartphones</Link>
      </div>
    );
  }

  const bc = getBrandColor(phone.brand);
  const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);
  const similarPhones = phones.filter((p) => p.id !== phone.id && p.brand === phone.brand).slice(0, 2);
  const compareLink = `/smartphones?compare=${phone.id},${phones.filter((p) => p.id !== phone.id)[0]?.id ?? ""}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${phone.brand} ${phone.model}`,
        "image": phone.image,
        "description": `${phone.brand} ${phone.model}: ${phone.display}, ${phone.chipset}, ${phone.battery}`,
        "brand": { "@type": "Brand", "name": phone.brand },
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": phone.price,
          "availability": "https://schema.org/InStock",
          "url": `${BASE}/smartphones/${phone.id}`
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5 * 10) / 10,
          "bestRating": 10,
          "ratingCount": 1
        }
      }} />
      <Breadcrumbs crumbs={[{ label: "Smartphones", href: "/smartphones" }, { label: `${phone.brand} ${phone.model}` }]} />

      <div className="grid lg:grid-cols-[340px_1fr] gap-10 mb-12">
        {/* Image + score */}
        <div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-4">
            <div className="h-80 flex items-center justify-center p-8" style={{ backgroundColor: bc + "12" }}>
              <FallbackImage
                src={phone.image}
                fallbackSrc={`https://placehold.co/200x280/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.model.split(" ").slice(-1)[0])}`}
                alt={`${phone.brand} ${phone.model}`}
                width={200}
                height={280}
                className="object-contain h-64 w-auto drop-shadow-2xl"
              priority
              />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">{phone.brand}</p>
              <p className="text-xl font-bold text-[var(--text)] mb-2">{phone.model}</p>
              <PriceCounter value={phone.price} className="text-3xl font-black text-indigo-600" />
            </div>
          </div>

          {/* Score card */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-[var(--text)]">TechCompare Score</h3>
              <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-lg">
                {totalScore}
              </div>
            </div>
            <div className="space-y-3">
              {scoreLabels.map(({ key, label }) => (
                <div key={key}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[var(--text-muted)]">{label}</span>
                    <span className="font-semibold text-[var(--text)]">{phone.scores[key]}/10</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all"
                      style={{ width: `${phone.scores[key] * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-center text-[var(--text-muted)] mb-4">
            <Trophy className="w-3.5 h-3.5 inline mr-1 text-amber-500" />
            Best for: <span className="font-semibold text-[var(--text)]">{phone.bestFor}</span>
          </p>

          <Link
            href={compareLink}
            className="block w-full text-center px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all"
          >
            Compare with Another Phone
          </Link>
        </div>

        {/* Specs + Features */}
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)] mb-1">{phone.brand} {phone.model}</h1>
          <p className="text-[var(--text-muted)] mb-8">{phone.os} · {phone.network} · {phone.waterResistance}</p>

          {/* Specs table */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden mb-6">
            <div className="px-5 py-4 border-b border-[var(--border)] bg-[var(--bg-subtle)]">
              <h2 className="font-semibold text-[var(--text)]">Full Specifications</h2>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {specLabels.map(({ key, label }) => (
                <div key={key} className="flex px-5 py-3 hover:bg-[var(--bg-subtle)] transition-colors">
                  <span className="text-sm text-[var(--text-muted)] w-40 shrink-0">{label}</span>
                  <span className="text-sm font-medium text-[var(--text)]">
                    {key === "price"
                      ? `₹${phone.price.toLocaleString("en-IN")}`
                      : key === "nfc"
                      ? phone.nfc ? "Yes" : "No"
                      : String(phone[key])}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <h2 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-amber-500" /> Key Features
            </h2>
            <ul className="grid sm:grid-cols-2 gap-2">
              {phone.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--text)]">
                  <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Similar phones */}
      {similarPhones.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-[var(--text)] mb-5">More from {phone.brand}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {similarPhones.map((p) => (
              <Link key={p.id} href={`/smartphones/${p.id}`} className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] hover:border-indigo-300 hover:shadow-md transition-all">
                <FallbackImage
                  src={p.image}
                  fallbackSrc={`https://placehold.co/60x80/${getBrandColor(p.brand).replace("#", "")}/ffffff?text=${encodeURIComponent(p.model.split(" ").slice(-1)[0])}`}
                  alt={p.model}
                  width={60}
                  height={80}
                  className="object-contain h-16 w-auto"
                />
                <div>
                  <p className="font-semibold text-[var(--text)]">{p.model}</p>
                  <p className="text-indigo-600 font-bold">₹{p.price.toLocaleString("en-IN")}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Launch date + Where to Buy */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <h3 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-indigo-500" /> Launch Date
          </h3>
          <p className="text-2xl font-bold text-[var(--text)]">{phone.launchDate}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">Official India launch</p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
          <h3 className="font-semibold text-[var(--text)] flex items-center gap-2 mb-4">
            <ShoppingCart className="w-4 h-4 text-indigo-500" /> Where to Buy
          </h3>
          <div className="flex flex-col gap-2">
            {phone.buyLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group"
              >
                <span className="text-sm font-medium text-[var(--text)]">{link.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-indigo-600 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex gap-4 flex-wrap">
        <Link href="/smartphones" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Compare Smartphones
        </Link>
        <Link href="/smartphones/all" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-indigo-600 transition-colors">
          <ArrowLeft className="w-4 h-4" /> All Smartphones
        </Link>
      </div>
    </div>
  );
}
