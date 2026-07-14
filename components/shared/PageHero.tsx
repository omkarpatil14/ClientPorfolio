import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden hero-gradient pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 geometric-pattern" aria-hidden />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 -translate-y-1/2 translate-x-1/4 rotate-45 border border-white/5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-8 left-[10%] h-24 w-24 rotate-12 border border-gold/10"
        aria-hidden
      />
      <Container className="relative">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-light sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
