export default function ComparisonSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 pb-20 animate-pulse">
      {/* Header */}
      <div className="mb-6">
        <div className="h-10 w-72 bg-[var(--bg-subtle)] rounded-xl mb-2" />
        <div className="h-4 w-48 bg-[var(--bg-subtle)] rounded-lg mb-4" />
        {/* Budget pills */}
        <div className="flex gap-2 flex-wrap">
          {[80, 90, 72, 85, 78, 68].map((w, i) => (
            <div key={i} className="h-8 rounded-lg bg-[var(--bg-subtle)]" style={{ width: `${w}px` }} />
          ))}
        </div>
      </div>

      {/* Count selector */}
      <div className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <div className="h-3 w-36 bg-[var(--bg-subtle)] rounded mb-4" />
        <div className="flex gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-14 h-14 rounded-xl bg-[var(--bg-subtle)]" />
          ))}
        </div>
      </div>

      {/* Device selectors */}
      <div className="mb-6 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]">
        <div className="h-3 w-28 bg-[var(--bg-subtle)] rounded mb-5" />
        <div className="grid sm:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 w-20 bg-[var(--bg-subtle)] rounded" />
              <div className="h-10 rounded-xl bg-[var(--bg-subtle)]" />
              <div className="h-10 rounded-xl bg-[var(--bg-subtle)] opacity-50" />
            </div>
          ))}
        </div>
      </div>

      {/* Popular comparisons */}
      <div className="mt-10">
        <div className="h-5 w-56 bg-[var(--bg-subtle)] rounded mb-6" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-[var(--bg-subtle)]" />
          ))}
        </div>
      </div>
    </div>
  );
}
