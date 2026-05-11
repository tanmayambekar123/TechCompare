import type { Metadata } from "next";
import AILoader from "./AILoader";

export const metadata: Metadata = {
  title: "AI Tools Comparison — ChatGPT vs Claude vs Gemini",
  description: "Compare ChatGPT, Claude, Gemini, Copilot, Grok & more side by side. Features, pricing, context window, coding ability — 2025.",
  alternates: { canonical: "https://techcompare.in/ai-tools" },
};

export default function AIToolsPage() {
  return <AILoader />;
}
