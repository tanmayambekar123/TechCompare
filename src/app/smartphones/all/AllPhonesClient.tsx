"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Trophy } from "lucide-react";
import FallbackImage from "@/components/FallbackImage";
import FlipCard from "@/components/FlipCard";
import { CheckCircle2 } from "lucide-react";
import { Phone } from "@/data/phones";

function getBrandColor(brand: string): string {
  const map: Record<string, string> = {
    Apple: "#1d1d1f", Samsung: "#1428a0", Google: "#4285f4",
    OnePlus: "#f5010c", Xiaomi: "#ff6900", Nothing: "#101010",
    Motorola: "#5c0fc7", Realme: "#f5c518", iQOO: "#1a56db",
  };
  return map[brand] ?? "#4f46e5";
}

export default function AllPhonesClient({ phones, brands }: { phones: Phone[]; brands: string[] }) {
  const [selectedBrand, setSelectedBrand] = useState("All");

  const filtered = selectedBrand === "All"
    ? phones
    : phones.filter((p) => p.brand === selectedBrand);

  // Group by launch year (desc) then month
  const grouped: Record<string, Phone[]> = {};
  filtered.forEach((p) => {
    const key = p.launchDate; // e.g. "September 2024"
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(p);
  });

  // Sort groups newest first
  const sortedGroups = Object.entries(grouped).sort(([a], [b]) => {
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const [aM, aY] = a.split(" ");
    const [bM, bY] = b.split(" ");
    if (bY !== aY) return Number(bY) - Number(aY);
    return months.indexOf(bM) - months.indexOf(aM);
  });

  return (
    <div>
      {/* Brand filter dropdown */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-sm font-medium text-[var(--text-muted)]">Filter by brand:</span>
        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer min-w-[160px]"
        >
          {brands.map((b) => (
            <option key={b} value={b}>{b === "All" ? `All Brands (${phones.length})` : b}</option>
          ))}
        </select>
        {selectedBrand !== "All" && (
          <button onClick={() => setSelectedBrand("All")} className="text-xs text-indigo-600 hover:underline">
            Clear
          </button>
        )}
      </div>

      {/* Grouped by launch date */}
      <div className="space-y-10">
        {sortedGroups.map(([date, groupPhones]) => (
          <div key={date}>
            {/* Date header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-bold text-[var(--text)] uppercase tracking-wide">{date}</span>
              </div>
              <div className="flex-1 h-px bg-[var(--border)]" />
              <span className="text-xs text-[var(--text-muted)]">{groupPhones.length} phone{groupPhones.length > 1 ? "s" : ""}</span>
            </div>

            {/* Phone cards — staggered + flip */}
            <motion.div
              className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            >
              {groupPhones.map((phone) => {
                const bc = getBrandColor(phone.brand);
                const totalScore = Math.round(Object.values(phone.scores).reduce((a, b) => a + b, 0) / 5);

                const front = (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden h-full hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300">
                    <div className="relative h-44 flex items-center justify-center p-5" style={{ backgroundColor: bc + "12" }}>
                      <div className="absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: bc }}>{phone.brand}</div>
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-xs">{totalScore}</div>
                      <FallbackImage
                        src={phone.image}
                        fallbackSrc={`https://placehold.co/80x110/${bc.replace("#", "")}/ffffff?text=${encodeURIComponent(phone.brand[0])}`}
                        alt={phone.model} width={80} height={110}
                        className="object-contain h-36 w-auto drop-shadow-xl"
                      />
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-[var(--text)] text-sm mb-1">{phone.model}</p>
                      <p className="text-indigo-600 font-bold text-base">₹{phone.price.toLocaleString("en-IN")}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1"><Trophy className="w-3 h-3 text-amber-500 inline mr-1" />{phone.bestFor}</p>
                      <div className="mt-3 space-y-1">
                        {(["camera", "battery", "performance"] as const).map((k) => (
                          <div key={k} className="flex items-center gap-2">
                            <span className="text-[10px] text-[var(--text-muted)] w-16 capitalize">{k}</span>
                            <div className="flex-1 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                              <div className="h-full rounded-full bg-indigo-500" style={{ width: `${phone.scores[k] * 10}%`, opacity: 0.8 }} />
                            </div>
                            <span className="text-[10px] text-[var(--text-muted)] w-4 text-right">{phone.scores[k]}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-3 text-xs font-semibold text-indigo-600">Hover to see specs →</p>
                    </div>
                  </div>
                );

                const back = (
                  <Link href={`/smartphones/${phone.id}`} className="block rounded-2xl border-2 border-indigo-500 bg-indigo-600 overflow-hidden h-full p-5 text-white">
                    <p className="text-xs font-bold opacity-70 mb-2 uppercase tracking-wide">{phone.brand}</p>
                    <p className="font-bold text-lg mb-3">{phone.model}</p>
                    <ul className="space-y-2 mb-4">
                      {phone.features.slice(0, 5).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs opacity-90">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 opacity-80" />{f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-2 border-t border-white/20 text-xs font-semibold opacity-80">
                      Click to view full specs →
                    </div>
                  </Link>
                );

                return (
                  <motion.div
                    key={phone.id}
                    variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 22 } } }}
                    style={{ height: 320 }}
                  >
                    <FlipCard front={front} back={back} className="h-full" />
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-[var(--text-muted)]">No phones found.</div>
      )}
    </div>
  );
}
