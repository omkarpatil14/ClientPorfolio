import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StatsCard } from "@/components/shared/StatsCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { STATS } from "@/lib/constants";

export function CompanyHighlights() {
  return (
    <SectionWrapper id="highlights" className="bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="By The Numbers"
            title="Trusted Stewardship at Scale"
            description="Decades of institutional experience, measured in outcomes that matter to the clients who entrust us with their capital."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <StatsCard
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
                decimals={stat.decimals}
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
