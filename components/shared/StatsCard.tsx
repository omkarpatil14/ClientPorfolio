import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  decimals?: number;
  light?: boolean;
  className?: string;
}

export function StatsCard({
  value,
  prefix = "",
  suffix = "",
  label,
  decimals = 0,
  light = false,
  className,
}: StatsCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-6 text-center sm:p-7",
        light
          ? "border-white/10 bg-white/[0.03]"
          : "border-border bg-card shadow-[var(--shadow-premium)]",
        className
      )}
    >
      <p
        className={cn(
          "font-heading text-3xl font-bold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-navy"
        )}
      >
        <AnimatedCounter
          value={value}
          prefix={prefix}
          suffix={suffix}
          decimals={decimals}
        />
      </p>
      <p
        className={cn(
          "mt-2 text-sm font-medium",
          light ? "text-slate-light" : "text-slate"
        )}
      >
        {label}
      </p>
    </div>
  );
}
