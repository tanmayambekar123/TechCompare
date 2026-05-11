import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";

const BASE = "https://techcompare.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "TechCompare — Best Smartphones, Laptops & AI Tools Comparison India 2025",
    template: "%s | TechCompare",
  },
  description:
    "Compare best smartphones, laptops & AI tools in India 2025. Side-by-side specs, prices & features. Find the best phone under ₹20K, ₹30K, ₹50K or the best laptop for students, gaming & more.",
  keywords: [
    "best smartphones 2025 india", "smartphone comparison india", "best phone under 30000",
    "best phone under 20000", "best 5g phone india", "best camera phone 2025",
    "laptop comparison india", "best laptop for students india", "best gaming laptop india",
    "chatgpt vs claude", "best ai tools 2025", "iphone vs samsung comparison",
    "compare smartphones side by side", "phone specs comparison", "tech compare india",
  ],
  openGraph: {
    siteName: "TechCompare",
    type: "website",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "TechCompare" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: BASE },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased bg-[var(--bg)] text-[var(--text)]">
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "TechCompare",
          "url": BASE,
          "description": "Compare smartphones, laptops & AI tools side by side",
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${BASE}/smartphones?compare={search_term}`,
            "query-input": "required name=search_term"
          }
        }} />
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="border-t border-[var(--border)] mt-20">
            <div className="max-w-7xl mx-auto px-4 py-10">
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <p className="font-bold text-[var(--text)] mb-3">TechCompare</p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">Side-by-side tech comparisons for smarter buying decisions. Smartphones, laptops & AI tools.</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--text)] text-sm mb-3">Compare</p>
                  <div className="space-y-2">
                    {[["Smartphones", "/smartphones"], ["Laptops", "/laptops"], ["AI Tools", "/ai-tools"]].map(([label, href]) => (
                      <a key={href} href={href} className="block text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">{label}</a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-[var(--text)] text-sm mb-3">Best Of</p>
                  <div className="space-y-2">
                    {[
                      ["Phones Under ₹15K", "/best-phones-under-15000"],
                      ["Phones Under ₹20K", "/best-phones-under-20000"],
                      ["Phones Under ₹25K", "/best-phones-under-25000"],
                      ["Phones Under ₹30K", "/best-phones-under-30000"],
                      ["Phones Under ₹50K", "/best-phones-under-50000"],
                      ["Phones Under ₹1L", "/best-phones-under-100000"],
                      ["Best Camera Phones", "/best-phones-for-camera"],
                      ["Best Battery Phones", "/best-phones-for-battery-life"],
                      ["Best Gaming Phones", "/best-phones-for-gaming"],
                      ["Laptops Under ₹50K", "/best-laptops-under-50000"],
                      ["Laptops Under ₹70K", "/best-laptops-under-70000"],
                      ["Laptops for Students", "/best-laptops-for-students"],
                      ["Gaming Laptops", "/best-laptops-for-gaming"],
                    ].map(([label, href]) => (
                      <a key={href} href={href} className="block text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">{label}</a>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-[var(--text)] text-sm mb-3">Read</p>
                  <div className="space-y-2">
                    {[["Blog", "/blog"], ["iPhone 17 Pro Leaks", "/blog/iphone-17-pro-everything-we-know"], ["ChatGPT vs Claude", "/blog/chatgpt-vs-claude-vs-gemini-2025"]].map(([label, href]) => (
                      <a key={href} href={href} className="block text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors">{label}</a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="border-t border-[var(--border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                <p>© 2025 TechCompare. All specs for reference only.</p>
                <p>Built with Next.js · Updated May 2025</p>
              </div>
            </div>
          </footer>
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
