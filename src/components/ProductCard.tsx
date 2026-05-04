'use client'

import { useRef, useState, MouseEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { GitCompare, Star, TrendingUp } from 'lucide-react'
import { formatPrice, getScoreBadge } from '@/lib/utils'

interface ProductCardProps {
  id: string
  slug: string
  name: string
  brand?: string
  imageUrl: string
  price: number
  benchmarkScore?: number
  specs: { label: string; value: string }[]
  category: 'smartphones' | 'laptops' | 'ai-tools'
  isFeatured?: boolean
  index?: number
}

export default function ProductCard({
  slug,
  name,
  brand,
  imageUrl,
  price,
  benchmarkScore,
  specs,
  category,
  isFeatured,
  index = 0,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setRotation({ x: y * -12, y: x * 12 })
  }

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const scoreBadge = benchmarkScore ? getScoreBadge(benchmarkScore) : null
  const href = `/${category}/${slug}`
  const compareHref = `/compare?a=${slug}&category=${category}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: isHovered ? 'transform 0.05s ease-out' : 'transform 0.3s ease-out',
        }}
        className="glass-card h-full flex flex-col group cursor-pointer"
      >
        {/* Image */}
        <Link href={href} className="block relative overflow-hidden rounded-t-2xl">
          <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 group-hover:scale-105 transition-transform"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] via-transparent to-transparent opacity-60" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              {isFeatured && (
                <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-medium backdrop-blur-sm">
                  <Star className="w-3 h-3" />
                  Featured
                </span>
              )}
              {scoreBadge && (
                <span className={`px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-medium ${scoreBadge.color}`}>
                  {scoreBadge.label}
                </span>
              )}
            </div>

            {/* Score pill */}
            {benchmarkScore && (
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                <TrendingUp className="w-3 h-3 text-blue-400" />
                <span className="text-xs font-bold text-white">{benchmarkScore.toLocaleString()}</span>
              </div>
            )}
          </div>
        </Link>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          <Link href={href} className="block mb-3">
            {brand && (
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">{brand}</p>
            )}
            <h3 className="font-semibold text-white text-lg leading-tight group-hover:text-blue-400 transition-colors line-clamp-2">
              {name}
            </h3>
          </Link>

          {/* Specs */}
          <div className="flex-1 space-y-2 mb-4">
            {specs.slice(0, 3).map((spec) => (
              <div key={spec.label} className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{spec.label}</span>
                <span className="text-xs font-medium text-slate-300">{spec.value}</span>
              </div>
            ))}
          </div>

          {/* Price + Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div>
              <p className="text-xs text-slate-500">Starting from</p>
              <p className="text-xl font-bold gradient-text">{formatPrice(price)}</p>
            </div>
            <Link
              href={compareHref}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium hover:bg-blue-500/20 transition-colors"
            >
              <GitCompare className="w-3.5 h-3.5" />
              Compare
            </Link>
          </div>
        </div>

        {/* Bottom glow on hover */}
        <div
          className={`absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 100%, rgba(59,130,246,0.08) 0%, transparent 70%)',
          }}
        />
      </div>
    </motion.div>
  )
}
