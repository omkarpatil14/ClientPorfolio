import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { WHY_CHOOSE_US, SITE } from "@/lib/constants";

export function WhyChooseUs() {
  return (
    <SectionWrapper id="why-us" className="bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={`Why ${SITE.name}`}
            title="Built for Trusted Enterprise"
            description="What distinguishes Arsh Group and Godfather Investments as partners across sectors and borders."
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
