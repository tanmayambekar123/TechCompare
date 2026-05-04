import Link from 'next/link'
import { Zap, X, GitFork, Rss } from 'lucide-react'

const footerLinks = {
  Products: [
    { href: '/smartphones', label: 'Smartphones' },
    { href: '/laptops', label: 'Laptops' },
    { href: '/ai-tools', label: 'AI Tools' },
    { href: '/blog', label: 'Blog' },
  ],
  'Top Comparisons': [
    {
      href: '/compare/apple-iphone-16-pro-vs-samsung-galaxy-s25-ultra',
      label: 'iPhone 16 Pro vs S25 Ultra',
    },
    {
      href: '/compare/chatgpt-vs-claude',
      label: 'ChatGPT vs Claude',
    },
    {
      href: '/compare/apple-macbook-pro-14-m4-pro-vs-dell-xps-15-9530',
      label: 'MacBook Pro M4 vs XPS 15',
    },
    {
      href: '/compare/apple-iphone-16-pro-vs-google-pixel-9-pro',
      label: 'iPhone 16 Pro vs Pixel 9 Pro',
    },
  ],
  'Best Of': [
    { href: '/best-phone-under-50000', label: 'Best Phone Under $50K' },
    { href: '/best-phone-under-30000', label: 'Best Phone Under $30K' },
    { href: '/best-laptop-for-gaming', label: 'Best Gaming Laptop' },
    { href: '/best-laptop-for-students', label: 'Best Student Laptop' },
    { href: '/best-ai-tools-for-coding', label: 'Best AI for Coding' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060b17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl">
                <span className="text-white">Tech</span>
                <span className="gradient-text">Compare</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              AI-powered tech comparison platform. Compare smartphones, laptops,
              and AI tools with data-driven insights.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                <X className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <GitFork className="w-4 h-4" />
              </a>
              <a
                href="/blog"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="RSS Feed"
              >
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} TechCompare. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-slate-500 hover:text-white text-sm transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
