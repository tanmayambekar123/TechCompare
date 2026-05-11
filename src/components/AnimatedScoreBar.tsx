"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface AnimatedScoreBarProps {
  label: string;
  scores: number[];
  colors: string[];
  isWinner?: boolean[];
}

export default function AnimatedScoreBar({ label, scores, colors, isWinner }: AnimatedScoreBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
        <div className="flex gap-2">
          {scores.map((s, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.1 * i + 0.3 }}
              className={`text-xs font-bold w-6 text-center ${
                isWinner?.[i] ? "text-indigo-600" : "text-[var(--text-muted)]"
              }`}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
      <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-[var(--bg-subtle)]">
        {scores.map((s, i) => (
          <motion.div
            key={i}
            className="h-full rounded-full"
            style={{ backgroundColor: colors[i] ?? "#4f46e5" }}
            initial={{ width: 0, opacity: 0.3 }}
            animate={inView ? { width: `${(s / 10) * 100}%`, opacity: isWinner?.[i] ? 1 : 0.45 } : {}}
            transition={{ duration: 0.7, delay: 0.05 * i, ease: [0.34, 1.56, 0.64, 1] }}
          />
        ))}
      </div>
    </div>
  );
}
