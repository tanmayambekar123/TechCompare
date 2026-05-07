interface ScoreBarProps {
  label: string;
  scores: number[];
  colors: string[];
  isWinner?: boolean[];
}

export default function ScoreBar({ label, scores, colors, isWinner }: ScoreBarProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-[var(--text-muted)]">{label}</span>
        <div className="flex gap-2">
          {scores.map((s, i) => (
            <span
              key={i}
              className={`text-xs font-bold w-6 text-center ${
                isWinner?.[i] ? "text-indigo-600" : "text-[var(--text-muted)]"
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-[var(--bg-subtle)]">
        {scores.map((s, i) => (
          <div
            key={i}
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(s / 10) * 100}%`,
              backgroundColor: colors[i] ?? "#4f46e5",
              opacity: isWinner?.[i] ? 1 : 0.45,
            }}
          />
        ))}
      </div>
    </div>
  );
}
