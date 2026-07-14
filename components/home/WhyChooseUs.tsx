import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { WHY_CHOOSE_US } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <SectionWrapper id="why-us" className="bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Why Aurelian"
            title="Built for Serious Capital"
            description="The attributes that distinguish institutional stewardship from ordinary asset management."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.06}>
              <FeatureCard
                title={item.title}
                description={item.description}
                icon={item.icon}
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
