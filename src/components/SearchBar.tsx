'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Loader2, Smartphone, Laptop, Bot } from 'lucide-react'
import { debounce } from '@/lib/utils'
import Link from 'next/link'

interface SearchResult {
  id: string
  name: string
  slug: string
  category: string
  price?: number
  brand?: string
}

const categoryIcons = {
  smartphones: Smartphone,
  laptops: Laptop,
  'ai-tools': Bot,
}

const categoryColors = {
  smartphones: 'text-blue-400',
  laptops: 'text-green-400',
  'ai-tools': 'text-purple-400',
}

export default function SearchBar({ placeholder = 'Search phones, laptops, AI tools...' }: { placeholder?: string }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [focused, setFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const fetchResults = useCallback(
    debounce(async (q: string) => {
      if (!q.trim() || q.length < 2) {
        setResults([])
        setLoading(false)
        return
      }
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
        const data = await res.json()
        setResults(data.results || [])
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300) as (q: string) => void,
    []
  )

  useEffect(() => {
    if (query.length >= 2) {
      setLoading(true)
      fetchResults(query)
    } else {
      setResults([])
    }
  }, [query, fetchResults])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((i) => Math.max(i - 1, -1))
    } else if (e.key === 'Enter') {
      if (selectedIndex >= 0 && results[selectedIndex]) {
        const r = results[selectedIndex]
        router.push(`/${r.category}/${r.slug}`)
        setFocused(false)
        setQuery('')
      } else if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query)}`)
        setFocused(false)
      }
    } else if (e.key === 'Escape') {
      setFocused(false)
      inputRef.current?.blur()
    }
  }

  const showDropdown = focused && (loading || results.length > 0 || query.length >= 2)

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <motion.div
        animate={{ width: focused ? '100%' : '100%' }}
        className={`relative flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300 ${
          focused
            ? 'bg-white/8 border-blue-500/50 shadow-lg shadow-blue-500/10'
            : 'bg-white/5 border-white/10 hover:border-white/20'
        }`}
      >
        <Search className={`w-5 h-5 flex-shrink-0 transition-colors ${focused ? 'text-blue-400' : 'text-slate-500'}`} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-base"
        />
        {loading && <Loader2 className="w-4 h-4 text-slate-500 animate-spin flex-shrink-0" />}
        {query && !loading && (
          <button
            onClick={() => { setQuery(''); setResults([]); inputRef.current?.focus() }}
            className="text-slate-500 hover:text-white transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </motion.div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl shadow-2xl shadow-black/40 overflow-hidden z-50"
          >
            {loading && (
              <div className="px-5 py-6 text-center">
                <Loader2 className="w-5 h-5 text-blue-400 animate-spin mx-auto mb-2" />
                <p className="text-slate-500 text-sm">Searching...</p>
              </div>
            )}

            {!loading && results.length === 0 && query.length >= 2 && (
              <div className="px-5 py-6 text-center">
                <p className="text-slate-400 text-sm">No results for &quot;{query}&quot;</p>
                <p className="text-slate-600 text-xs mt-1">Try a different search term</p>
              </div>
            )}

            {!loading && results.length > 0 && (
              <div className="py-2">
                {results.map((result, i) => {
                  const Icon = categoryIcons[result.category as keyof typeof categoryIcons] || Search
                  const colorClass = categoryColors[result.category as keyof typeof categoryColors] || 'text-slate-400'
                  return (
                    <Link
                      key={result.id}
                      href={`/${result.category}/${result.slug}`}
                      onClick={() => { setFocused(false); setQuery('') }}
                      className={`flex items-center gap-4 px-5 py-3 hover:bg-white/5 transition-colors ${
                        selectedIndex === i ? 'bg-white/5' : ''
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm font-medium truncate">
                          {result.brand ? `${result.brand} ` : ''}{result.name}
                        </p>
                        <p className={`text-xs capitalize ${colorClass}`}>{result.category.replace('-', ' ')}</p>
                      </div>
                      {result.price && (
                        <span className="text-slate-400 text-sm flex-shrink-0">
                          ${result.price.toLocaleString()}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            )}

            {/* Quick suggestions */}
            {!loading && query.length < 2 && (
              <div className="p-4">
                <p className="text-xs text-slate-600 uppercase tracking-wider mb-3">Trending Comparisons</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'iPhone 16 Pro vs S25 Ultra',
                    'ChatGPT vs Claude',
                    'MacBook Pro M4',
                    'Best gaming laptop',
                  ].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
