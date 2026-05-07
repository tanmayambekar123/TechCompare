import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] mb-8 flex-wrap">
      <Link href="/" className="hover:text-indigo-600 transition-colors flex items-center gap-1">
        <Home className="w-3.5 h-3.5" />
        Home
      </Link>
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-indigo-600 transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-[var(--text)] font-medium">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
