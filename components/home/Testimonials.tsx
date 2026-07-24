import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn } from "@/components/shared/FadeIn";
import { AWARDS } from "@/lib/constants";
import { Award } from "lucide-react";

export function Testimonials() {
  return (
    <SectionWrapper id="awards" className="bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Awards & Recognition"
            title="Excellence Recognized Across Markets"
            description="Honors that reflect entrepreneurship, sustainability leadership, philanthropy, and real estate innovation."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {AWARDS.map((award, i) => (
            <FadeIn key={award.title} delay={i * 0.08}>
              <article className="flex h-full gap-4 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] sm:p-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-royal">
                  <Award className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {award.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {award.detail}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
