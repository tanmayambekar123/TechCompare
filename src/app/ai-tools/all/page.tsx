import type { Metadata } from "next";
import Link from "next/link";
import { Bot, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { aitools } from "@/data/aitools";
import AllAIToolsClient from "./AllAIToolsClient";

export const metadata: Metadata = {
  title: "All AI Tools — Browse by Company & Launch Date",
  description: "Browse all AI assistants by company. Compare ChatGPT, Claude, Gemini, Copilot and more — see launch dates, capabilities and where to access.",
};

export default function AllAIToolsPage() {
  const companies = ["All", "OpenAI", "Anthropic", "Google", "Microsoft", "Perplexity AI", "xAI", "Meta", "Mistral AI"];
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20">
      <Breadcrumbs crumbs={[{ label: "AI Tools", href: "/ai-tools" }, { label: "All AI Tools" }]} />
      <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-2 flex items-center gap-3">
            <Bot className="w-8 h-8 text-indigo-600" /> All AI Tools
          </h1>
          <p className="text-[var(--text-muted)]">{aitools.length} AI assistants — click any tool to compare or see access links</p>
        </div>
        <Link href="/ai-tools" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-all">
          Compare Tool <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      <AllAIToolsClient tools={aitools} companies={companies} />
    </div>
  );
}
