import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SITE } from "@/lib/constants";

export function HomeHero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden hero-gradient pt-28 sm:min-h-screen sm:pt-32">
      <div className="pointer-events-none absolute inset-0 geometric-pattern" aria-hidden />

      <div
        className="pointer-events-none absolute -right-16 top-24 h-[420px] w-[420px] rotate-12 border border-white/[0.06]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-8 top-40 h-[280px] w-[280px] rotate-[24deg] border border-gold/10"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-24 left-[8%] h-32 w-32 rotate-45 border border-white/5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-off-white to-transparent"
        aria-hidden
      />

      <Container className="relative flex min-h-[calc(90vh-7rem)] flex-col justify-center pb-28 sm:min-h-[calc(100vh-8rem)]">
        <FadeIn>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            SEBI Category II AIF · {SITE.groupName}
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <h1 className="max-w-4xl font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.08]">
            {SITE.tagline}
          </h1>
        </FadeIn>
        <FadeIn delay={0.16}>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-light sm:text-lg">
            A Category II Alternative Investment Fund registered under SEBI,
            investing in structured real estate opportunities with reputed
            developers—strong demand fundamentals, regulatory visibility, and
            clearly defined exit strategies.
          </p>
        </FadeIn>
        <FadeIn delay={0.24}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button asChild variant="gold" size="lg">
              <Link href="/verticals">Explore Verticals</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
