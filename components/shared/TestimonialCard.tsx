import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  className?: string;
}

export function TestimonialCard({
  quote,
  name,
  role,
  className,
}: TestimonialCardProps) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-premium)]",
        className
      )}
    >
      <Quote
        className="mb-4 h-8 w-8 text-gold/70"
        aria-hidden
        strokeWidth={1.5}
      />
      <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-slate-dark">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-border pt-5">
        <p className="font-heading font-semibold text-navy">{name}</p>
        <p className="mt-0.5 text-sm text-slate">{role}</p>
      </figcaption>
    </figure>
  );
}
