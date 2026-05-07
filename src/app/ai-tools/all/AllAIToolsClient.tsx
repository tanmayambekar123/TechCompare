"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import { AITool } from "@/data/aitools";

export default function AllAIToolsClient({ tools, companies }: { tools: AITool[]; companies: string[] }) {
  const [selectedCompany, setSelectedCompany] = useState("All");

  const filtered = selectedCompany === "All" ? tools : tools.filter((t) => t.company === selectedCompany);

  const grouped: Record<string, AITool[]> = {};
  filtered.forEach((t) => {
    if (!grouped[t.launchDate]) grouped[t.launchDate] = [];
    grouped[t.launchDate].push(t);
  });

  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const sortedGroups = Object.entries(grouped).sort(([a], [b]) => {
    const [aM, aY] = a.split(" ");
    const [bM, bY] = b.split(" ");
    if (bY !== aY) return Number(bY) - Number(aY);
    return months.indexOf(bM) - months.indexOf(aM);
  });

  return (
    <div>
      {/* Company filter */}
      <div className="flex items-center gap-3 mb-8">
        <span className="text-sm font-medium text-[var(--text-muted)]">Filter by company:</span>
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text)] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer min-w-[180px]"
        >
          {companies.map((c) => (
            <option key={c} value={c}>{c === "All" ? `All Companies (${tools.length})` : c}</option>
          ))}
        </select>
        {selectedCompany !== "All" && (
          <button onClick={() => setSelectedCompany("All")} className="text-xs text-indigo-600 hover:underline">Clear</button>
        )}
      </div>

      <div className="space-y-10">
        {sortedGroups.map(([date, groupTools]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2 bg-[var(--bg-subtle)] border border-[var(--border)] px-4 py-1.5 rounded-full">
                <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-bold text-[var(--text)] uppercase tracking-wide">Launched {date}</span>
              </div>
              <div className="flex-1 h-px bg-[var(--border)]" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {groupTools.map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] overflow-hidden hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="relative h-32 flex items-center justify-center p-6" style={{ backgroundColor: tool.logoColor + "15" }}>
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={64}
                      height={64}
                      className="w-14 h-14 object-contain"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/56x56/${tool.logoColor.replace("#","")}/ffffff?text=${tool.name[0]}`;
                      }}
                    />
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <p className="font-bold text-[var(--text)] text-base">{tool.name}</p>
                        <p className="text-xs text-[var(--text-muted)]">{tool.company}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tool.freeTier ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"}`}>
                        {tool.freeTier ? "Free tier" : "Paid"}
                      </span>
                    </div>

                    <p className="text-xs text-indigo-600 font-medium mb-3">{tool.pricing.split("/")[0].trim()}</p>

                    {/* Capability pills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {[
                        { label: "Web Search", val: tool.webSearch },
                        { label: "Image Gen", val: tool.imageGeneration },
                        { label: "Voice", val: tool.voiceMode },
                        { label: "API", val: tool.apiAvailable },
                      ].map(({ label, val }) => (
                        <span key={label} className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border ${val ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400" : "border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]"}`}>
                          {val ? <CheckCircle2 className="w-2.5 h-2.5" /> : <XCircle className="w-2.5 h-2.5" />}
                          {label}
                        </span>
                      ))}
                    </div>

                    {/* Access links */}
                    <div className="space-y-1.5">
                      {tool.accessLinks.slice(0, 2).map((link) => (
                        <a
                          key={link.name}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group text-xs"
                        >
                          <span className="font-medium text-[var(--text)]">{link.name}</span>
                          <ExternalLink className="w-3 h-3 text-[var(--text-muted)] group-hover:text-indigo-600" />
                        </a>
                      ))}
                    </div>

                    <Link
                      href={`/ai-tools?compare=${tool.id}`}
                      className="mt-3 block text-center text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      Compare this tool →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
