'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, Minus, TrendingUp, TrendingDown } from 'lucide-react'

interface SpecRow {
  label: string
  valueA: string | number | boolean | null
  valueB: string | number | boolean | null
  type?: 'text' | 'number' | 'boolean' | 'score' | 'bar'
  higherIsBetter?: boolean
  maxValue?: number
  unit?: string
}

interface ComparisonTableProps {
  nameA: string
  nameB: string
  rows: SpecRow[]
  priceA?: number
  priceB?: number
}

function CellValue({
  value,
  type,
  isWinner,
  isLoser,
  maxValue,
  unit,
}: {
  value: string | number | boolean | null
  type?: string
  isWinner: boolean
  isLoser: boolean
  maxValue?: number
  unit?: string
}) {
  if (value === null || value === undefined) {
    return <span className="text-slate-600">—</span>
  }

  if (type === 'boolean') {
    return value ? (
      <CheckCircle2 className="w-5 h-5 text-green-400 mx-auto" />
    ) : (
      <XCircle className="w-5 h-5 text-red-400 mx-auto" />
    )
  }

  if (type === 'bar' && typeof value === 'number' && maxValue) {
    const pct = Math.min((value / maxValue) * 100, 100)
    return (
      <div className="space-y-1">
        <span className={`text-sm font-medium ${isWinner ? 'text-green-400' : isLoser ? 'text-red-400' : 'text-white'}`}>
          {value.toLocaleString()}{unit ? ` ${unit}` : ''}
        </span>
        <div className="progress-bar w-24 mx-auto">
          <motion.div
            className="progress-fill"
            style={{ background: isWinner ? '#22c55e' : isLoser ? '#ef4444' : '#3b82f6' }}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
      </div>
    )
  }

  if (type === 'score' && typeof value === 'number') {
    return (
      <div className="flex items-center justify-center gap-1.5">
        {isWinner && <TrendingUp className="w-4 h-4 text-green-400" />}
        {isLoser && <TrendingDown className="w-4 h-4 text-red-400" />}
        <span className={`font-bold text-lg ${isWinner ? 'text-green-400' : isLoser ? 'text-red-400' : 'text-white'}`}>
          {value.toLocaleString()}{unit ? ` ${unit}` : ''}
        </span>
      </div>
    )
  }

  return (
    <span className={`text-sm ${isWinner ? 'text-green-400 font-medium' : isLoser ? 'text-red-400' : 'text-white'}`}>
      {typeof value === 'number' ? `${value.toLocaleString()}${unit ? ` ${unit}` : ''}` : String(value)}
    </span>
  )
}

export default function ComparisonTable({ nameA, nameB, rows, priceA, priceB }: ComparisonTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="comparison-table">
          <tr>
            <th className="text-left px-6 py-4 text-slate-500 text-sm font-medium w-1/3">
              Specification
            </th>
            <th className="text-center px-6 py-4 w-1/3">
              <div className="text-white font-semibold text-base">{nameA}</div>
              {priceA && (
                <div className="text-blue-400 text-sm font-medium mt-1">
                  ${priceA.toLocaleString()}
                </div>
              )}
            </th>
            <th className="text-center px-6 py-4 w-1/3">
              <div className="text-white font-semibold text-base">{nameB}</div>
              {priceB && (
                <div className="text-purple-400 text-sm font-medium mt-1">
                  ${priceB.toLocaleString()}
                </div>
              )}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => {
            const numA = typeof row.valueA === 'number' ? row.valueA : null
            const numB = typeof row.valueB === 'number' ? row.valueB : null
            let winnerA = false
            let winnerB = false
            let loserA = false
            let loserB = false

            if (numA !== null && numB !== null) {
              const higher = row.higherIsBetter !== false
              if (numA > numB) {
                winnerA = higher
                loserA = !higher
                winnerB = !higher
                loserB = higher
              } else if (numB > numA) {
                winnerB = higher
                loserB = !higher
                winnerA = !higher
                loserA = higher
              }
            }

            return (
              <motion.tr
                key={row.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`border-b border-white/5 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''} hover:bg-white/[0.04] transition-colors`}
              >
                <td className="px-6 py-4 text-slate-400 text-sm font-medium">
                  {row.label}
                </td>
                <td className="px-6 py-4 text-center">
                  <div className={`rounded-lg py-1 ${winnerA ? 'bg-green-500/5' : loserA ? 'bg-red-500/5' : ''}`}>
                    <CellValue
                      value={row.valueA}
                      type={row.type}
                      isWinner={winnerA}
                      isLoser={loserA}
                      maxValue={row.maxValue}
                      unit={row.unit}
                    />
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <div className={`rounded-lg py-1 ${winnerB ? 'bg-green-500/5' : loserB ? 'bg-red-500/5' : ''}`}>
                    <CellValue
                      value={row.valueB}
                      type={row.type}
                      isWinner={winnerB}
                      isLoser={loserB}
                      maxValue={row.maxValue}
                      unit={row.unit}
                    />
                  </div>
                </td>
              </motion.tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
