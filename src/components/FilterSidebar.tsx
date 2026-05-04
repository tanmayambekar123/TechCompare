'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react'

interface FilterGroup {
  id: string
  label: string
  type: 'checkbox' | 'range'
  options?: { value: string; label: string; count?: number }[]
  min?: number
  max?: number
  step?: number
  unit?: string
}

interface FilterSidebarProps {
  filters: FilterGroup[]
  activeFilters: Record<string, string[] | [number, number]>
  onChange: (filterId: string, value: string[] | [number, number]) => void
  onReset: () => void
}

function FilterSection({
  filter,
  value,
  onChange,
}: {
  filter: FilterGroup
  value: string[] | [number, number] | undefined
  onChange: (value: string[] | [number, number]) => void
}) {
  const [open, setOpen] = useState(true)

  return (
    <div className="border-b border-white/5 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3 text-left group"
      >
        <span className="text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
          {filter.label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {filter.type === 'checkbox' && filter.options && (
              <div className="space-y-2 pb-2">
                {filter.options.map((opt) => {
                  const checked = Array.isArray(value) && (value as string[]).includes(opt.value)
                  return (
                    <label
                      key={opt.value}
                      className="flex items-center gap-3 cursor-pointer group/item"
                    >
                      <div
                        className={`w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                          checked
                            ? 'bg-blue-500 border-blue-500'
                            : 'border-white/20 group-hover/item:border-blue-400'
                        }`}
                        onClick={() => {
                          const current = (value as string[]) || []
                          if (checked) {
                            onChange(current.filter((v) => v !== opt.value))
                          } else {
                            onChange([...current, opt.value])
                          }
                        }}
                      >
                        {checked && (
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 12 12">
                            <path d="M10 3L5 8.5 2 5.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-slate-400 group-hover/item:text-white transition-colors flex-1">
                        {opt.label}
                      </span>
                      {opt.count !== undefined && (
                        <span className="text-xs text-slate-600">{opt.count}</span>
                      )}
                    </label>
                  )
                })}
              </div>
            )}

            {filter.type === 'range' && (
              <div className="pb-2 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{filter.min}{filter.unit}</span>
                  <span>{filter.max}{filter.unit}</span>
                </div>
                <input
                  type="range"
                  min={filter.min}
                  max={filter.max}
                  step={filter.step || 1}
                  value={Array.isArray(value) ? (value as [number, number])[1] : filter.max}
                  onChange={(e) =>
                    onChange([filter.min || 0, Number(e.target.value)])
                  }
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <div className="text-center text-sm text-blue-400 font-medium">
                  Up to {Array.isArray(value) ? (value as [number, number])[1] : filter.max}{filter.unit}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FilterSidebar({ filters, activeFilters, onChange, onReset }: FilterSidebarProps) {
  const activeCount = Object.values(activeFilters).filter((v) =>
    Array.isArray(v) ? v.length > 0 : true
  ).length

  return (
    <div className="glass rounded-2xl p-5 sticky top-20">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-blue-400" />
          <span className="font-medium text-white">Filters</span>
          {activeCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            onClick={onReset}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-white transition-colors"
          >
            <X className="w-3 h-3" />
            Reset all
          </button>
        )}
      </div>

      <div className="space-y-1">
        {filters.map((filter) => (
          <FilterSection
            key={filter.id}
            filter={filter}
            value={activeFilters[filter.id]}
            onChange={(value) => onChange(filter.id, value)}
          />
        ))}
      </div>
    </div>
  )
}
