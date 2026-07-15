import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StrategyCard } from "@/components/shared/StrategyCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { VERTICALS } from "@/lib/constants";

export function FeaturedStrategies() {
  const featured = VERTICALS.slice(0, 3);

  return (
    <SectionWrapper id="verticals">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Business Verticals"
            title="Featured Sectors"
            description="A selection of the Group’s core verticals—from real estate development and Dubai brokerage to environmental waste solutions."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((vertical, i) => (
            <FadeIn key={vertical.slug} delay={i * 0.08}>
              <StrategyCard {...vertical} />
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <div className="mt-10 text-center">
            <Button asChild variant="outline-dark" size="lg">
              <Link href="/verticals">View All Verticals</Link>
            </Button>
          </div>
        </FadeIn>
      </Container>
    </SectionWrapper>
  );
}
