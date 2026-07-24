import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerticalCardProps {
  title: string;
  shortDescription: string;
  presence: string;
  entity: string;
  focus: string;
  highlight: string;
  slug: string;
  featured?: boolean;
  className?: string;
}

export function StrategyCard({
  title,
  shortDescription,
  presence,
  entity,
  focus,
  highlight,
  slug,
  featured = false,
  className,
}: VerticalCardProps) {
  return (
    <Link
      href={`/verticals#${slug}`}
      className={cn(
        "group flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] transition-all duration-300 hover:-translate-y-1 hover:border-navy/15 hover:shadow-[var(--shadow-premium-hover)] sm:p-7",
        featured && "lg:p-8",
        className
      )}
      aria-label={`View ${title} business vertical`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="font-heading text-xl font-bold text-navy transition-colors group-hover:text-royal">
          {title}
        </h3>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-slate transition-all group-hover:border-gold/40 group-hover:bg-gold/10 group-hover:text-gold-soft">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate">
        {shortDescription}
      </p>
      <dl className="space-y-2.5 border-t border-border pt-5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-slate-light">Presence</dt>
          <dd className="max-w-[60%] text-right font-medium text-navy">{presence}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-light">Focus</dt>
          <dd className="max-w-[60%] text-right font-medium text-navy">{focus}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-light">Entity</dt>
          <dd className="max-w-[60%] text-right font-medium text-navy">{entity}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-slate-light">Highlight</dt>
          <dd className="max-w-[60%] text-right font-medium text-navy">{highlight}</dd>
        </div>
      </dl>
    </Link>
  );
}
