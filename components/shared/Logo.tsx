import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants";

interface LogoProps {
  className?: string;
  light?: boolean;
}

export function Logo({ className, light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label={`${SITE.name} home`}
    >
      <span
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-md",
          light ? "bg-gold/15" : "bg-navy"
        )}
        aria-hidden
      >
        <span
          className={cn(
            "font-heading text-sm font-bold tracking-tight",
            light ? "text-gold" : "text-gold"
          )}
        >
          A
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-[0.95rem] font-bold tracking-tight transition-colors",
            light ? "text-white" : "text-navy group-hover:text-royal"
          )}
        >
          {SITE.name}
        </span>
        <span
          className={cn(
            "mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.18em]",
            light ? "text-slate-light" : "text-slate"
          )}
        >
          Asset Management
        </span>
      </span>
    </Link>
  );
}
