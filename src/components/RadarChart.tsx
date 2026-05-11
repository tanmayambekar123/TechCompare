"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface RadarChartProps {
  datasets: {
    label: string;
    scores: number[];
    color: string;
  }[];
  axes: string[];
  size?: number;
}

function polarToCartesian(cx: number, cy: number, r: number, angleIndex: number, total: number) {
  const angle = (2 * Math.PI / total) * angleIndex - Math.PI / 2;
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function getPolygonPoints(scores: number[], cx: number, cy: number, maxR: number, total: number) {
  return scores
    .map((s, i) => {
      const pt = polarToCartesian(cx, cy, (s / 10) * maxR, i, total);
      return `${pt.x},${pt.y}`;
    })
    .join(" ");
}

const CHART_COLORS = ["#4f46e5", "#06b6d4", "#f59e0b", "#10b981"];

export default function RadarChart({ datasets, axes, size = 220 }: RadarChartProps) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 30;
  const levels = [2, 4, 6, 8, 10];
  const n = axes.length;

  return (
    <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Grid rings */}
      {levels.map((lvl) => {
        const pts = Array.from({ length: n }, (_, i) => {
          const pt = polarToCartesian(cx, cy, (lvl / 10) * maxR, i, n);
          return `${pt.x},${pt.y}`;
        }).join(" ");
        return (
          <polygon key={lvl} points={pts}
            fill="none" stroke="var(--border)" strokeWidth={1} opacity={0.6} />
        );
      })}

      {/* Axis lines */}
      {axes.map((_, i) => {
        const pt = polarToCartesian(cx, cy, maxR, i, n);
        return (
          <line key={i} x1={cx} y1={cy} x2={pt.x} y2={pt.y}
            stroke="var(--border)" strokeWidth={1} opacity={0.5} />
        );
      })}

      {/* Axis labels */}
      {axes.map((label, i) => {
        const pt = polarToCartesian(cx, cy, maxR + 18, i, n);
        return (
          <text key={i} x={pt.x} y={pt.y} textAnchor="middle" dominantBaseline="middle"
            className="fill-[var(--text-muted)]" fontSize={9} fontWeight={600}>
            {label}
          </text>
        );
      })}

      {/* Data polygons */}
      {datasets.map((ds, di) => {
        const fullPoints = getPolygonPoints(ds.scores, cx, cy, maxR, n);
        const centerPoints = Array(n).fill(`${cx},${cy}`).join(" ");
        return (
          <g key={di}>
            <motion.polygon
              points={centerPoints}
              fill={ds.color}
              fillOpacity={0.15}
              stroke={ds.color}
              strokeWidth={2}
              animate={inView ? { points: fullPoints } : { points: centerPoints }}
              transition={{ duration: 0.9, delay: di * 0.15, ease: [0.34, 1.56, 0.64, 1] }}
            />
          </g>
        );
      })}

      {/* Score dots */}
      {datasets.map((ds, di) =>
        ds.scores.map((s, i) => {
          const pt = polarToCartesian(cx, cy, (s / 10) * maxR, i, n);
          return (
            <motion.circle key={`${di}-${i}`}
              cx={cx} cy={cy} r={3}
              fill={ds.color}
              animate={inView ? { cx: pt.x, cy: pt.y } : {}}
              transition={{ duration: 0.9, delay: di * 0.15 + 0.05 * i, ease: [0.34, 1.56, 0.64, 1] }}
            />
          );
        })
      )}
    </svg>
  );
}

export { CHART_COLORS };
