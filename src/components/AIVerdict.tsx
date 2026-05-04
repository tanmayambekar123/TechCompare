'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, RefreshCw, CheckCircle } from 'lucide-react'

interface AIVerdictProps {
  productA: Record<string, unknown>
  productB: Record<string, unknown>
  nameA: string
  nameB: string
  category: string
}

const USE_CASE_BADGES = {
  smartphones: ['Gaming', 'Photography', 'Battery Life', 'Value', 'Compact'],
  laptops: ['Gaming', 'Creative Work', 'Business', 'Students', 'Portability'],
  'ai-tools': ['Coding', 'Writing', 'Research', 'Creative', 'Productivity'],
}

function SkeletonLine({ width = 'w-full', delay = 0 }: { width?: string; delay?: number }) {
  return (
    <div
      className={`${width} h-4 rounded animate-shimmer bg-white/5`}
      style={{ animationDelay: `${delay}s` }}
    />
  )
}

export default function AIVerdict({
  productA,
  productB,
  nameA,
  nameB,
  category,
}: AIVerdictProps) {
  const [verdict, setVerdict] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [hasStarted, setHasStarted] = useState(false)
  const textRef = useRef<HTMLDivElement>(null)
  const badges = USE_CASE_BADGES[category as keyof typeof USE_CASE_BADGES] || USE_CASE_BADGES.smartphones

  const fetchVerdict = async () => {
    setLoading(true)
    setVerdict('')
    setDone(false)
    setError('')
    setHasStarted(true)

    try {
      const response = await fetch('/api/ai-verdict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productA, productB, category }),
      })

      if (!response.ok) {
        throw new Error('Failed to get AI verdict')
      }

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()

      if (!reader) throw new Error('No response body')

      setLoading(false)

      while (true) {
        const { done: streamDone, value } = await reader.read()
        if (streamDone) {
          setDone(true)
          break
        }
        const text = decoder.decode(value, { stream: true })
        setVerdict((prev) => prev + text)

        // Auto scroll
        if (textRef.current) {
          textRef.current.scrollTop = textRef.current.scrollHeight
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      setLoading(false)
    }
  }

  // Format verdict text with markdown-like rendering
  const formatVerdict = (text: string) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('## ') || line.startsWith('# ')) {
          return (
            <h3 key={i} className="text-white font-bold text-lg mt-4 mb-2">
              {line.replace(/^#+\s/, '')}
            </h3>
          )
        }
        if (line.startsWith('**') && line.endsWith('**')) {
          return (
            <p key={i} className="text-blue-300 font-semibold mt-3 mb-1">
              {line.replace(/\*\*/g, '')}
            </p>
          )
        }
        if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
          return (
            <li key={i} className="text-slate-300 ml-4 my-1 list-disc">
              {line.trim().replace(/^[-*]\s/, '')}
            </li>
          )
        }
        if (line.trim() === '') return <br key={i} />
        return (
          <p key={i} className="text-slate-300 leading-relaxed my-1">
            {line}
          </p>
        )
      })
  }

  return (
    <div className="glass rounded-2xl p-6 relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">AI Expert Verdict</h3>
            <p className="text-xs text-slate-500">Powered by Claude AI</p>
          </div>
        </div>

        {(hasStarted || done) && (
          <button
            onClick={fetchVerdict}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors text-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Regenerate
          </button>
        )}
      </div>

      {/* Use case badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {badges.map((badge) => (
          <span
            key={badge}
            className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400"
          >
            {badge}
          </span>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-8"
          >
            <p className="text-slate-400 mb-4">
              Get an AI-powered comparison of{' '}
              <span className="text-blue-400">{nameA}</span> vs{' '}
              <span className="text-purple-400">{nameB}</span>
            </p>
            <button
              onClick={fetchVerdict}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-blue-500/25 flex items-center gap-2 mx-auto"
            >
              <Sparkles className="w-4 h-4" />
              Generate AI Verdict
            </button>
          </motion.div>
        )}

        {loading && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <SkeletonLine width="w-3/4" />
            <SkeletonLine delay={0.1} />
            <SkeletonLine width="w-5/6" delay={0.2} />
            <SkeletonLine delay={0.3} />
            <SkeletonLine width="w-4/5" delay={0.4} />
            <div className="flex items-center gap-2 mt-4">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="text-slate-500 text-sm ml-2">Analyzing specs and generating verdict...</span>
            </div>
          </motion.div>
        )}

        {error && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <p className="text-red-400 mb-4">{error}</p>
            <button
              onClick={fetchVerdict}
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white transition-colors text-sm"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {!loading && verdict && (
          <motion.div
            key="verdict"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div ref={textRef} className="prose prose-invert max-w-none">
              {formatVerdict(verdict)}
              {!done && (
                <span className="inline-block w-0.5 h-4 bg-blue-400 ml-0.5 animate-pulse" />
              )}
            </div>

            {done && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 mt-6 pt-4 border-t border-white/10"
              >
                <CheckCircle className="w-4 h-4 text-green-400" />
                <p className="text-xs text-slate-500">
                  Analysis complete — always verify with official specs before purchasing
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
    </div>
  )
}
