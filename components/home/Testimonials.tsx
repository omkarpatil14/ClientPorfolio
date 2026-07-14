import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { FadeIn } from "@/components/shared/FadeIn";
import { TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Client Voices"
            title="Confidence Earned Over Decades"
            description="What institutional partners and family offices say about working with Aurelian Capital."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <TestimonialCard {...t} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
