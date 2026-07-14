import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { cn } from "@/lib/utils";

interface CTAProps {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  className?: string;
}

export function CTA({
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Schedule Consultation",
  secondaryHref,
  secondaryLabel,
  className,
}: CTAProps) {
  return (
    <section className={cn("relative overflow-hidden bg-navy py-20 sm:py-24", className)}>
      <div className="pointer-events-none absolute inset-0 geometric-pattern opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 top-0 h-72 w-72 rounded-full bg-royal/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <Container className="relative text-center">
        <h2 className="mx-auto max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-light sm:text-lg">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button asChild variant="gold" size="lg">
            <Link href={primaryHref}>{primaryLabel}</Link>
          </Button>
          {secondaryHref && secondaryLabel && (
            <Button asChild variant="outline" size="lg">
              <Link href={secondaryHref}>{secondaryLabel}</Link>
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
