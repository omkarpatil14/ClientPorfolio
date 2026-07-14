import { cn } from "@/lib/utils";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: readonly TimelineItem[];
  className?: string;
  light?: boolean;
}

export function Timeline({ items, className, light = false }: TimelineProps) {
  return (
    <ol className={cn("relative space-y-0", className)}>
      {items.map((item, index) => (
        <li key={item.year} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8">
          <div className="flex flex-col items-center">
            <span
              className={cn(
                "relative z-10 flex h-3 w-3 shrink-0 rounded-full",
                light ? "bg-gold" : "bg-royal"
              )}
              aria-hidden
            />
            {index < items.length - 1 && (
              <span
                className={cn(
                  "absolute top-3 bottom-0 w-px",
                  light ? "bg-white/15" : "bg-border"
                )}
                aria-hidden
              />
            )}
          </div>
          <div className="-mt-1.5 pb-2">
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.15em]",
                light ? "text-gold" : "text-royal"
              )}
            >
              {item.year}
            </p>
            <h3
              className={cn(
                "mt-1 font-heading text-lg font-bold",
                light ? "text-white" : "text-navy"
              )}
            >
              {item.title}
            </h3>
            <p
              className={cn(
                "mt-2 max-w-xl text-sm leading-relaxed",
                light ? "text-slate-light" : "text-slate"
              )}
            >
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
