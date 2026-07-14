import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StrategyCard } from "@/components/shared/StrategyCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { Button } from "@/components/ui/button";
import { STRATEGIES } from "@/lib/constants";

export function FeaturedStrategies() {
  const featured = STRATEGIES.slice(0, 3);

  return (
    <SectionWrapper id="strategies">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Strategies"
            title="Featured Investment Mandates"
            description="A curated selection of strategies designed for diverse objectives—from long-term growth to income and tax-aware outcomes."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((strategy, i) => (
            <FadeIn key={strategy.slug} delay={i * 0.08}>
              <StrategyCard {...strategy} />
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2}>
          <div className="mt-10 text-center">
            <Button asChild variant="outline-dark" size="lg">
              <Link href="/strategies">View All Strategies</Link>
            </Button>
          </div>
        </FadeIn>
      </Container>
    </SectionWrapper>
  );
}
