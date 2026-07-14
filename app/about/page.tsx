import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Timeline } from "@/components/shared/Timeline";
import { CTA } from "@/components/shared/CTA";
import { FadeIn } from "@/components/shared/FadeIn";
import {
  LEADERSHIP,
  VALUES,
  ACHIEVEMENTS,
  TIMELINE,
  WHY_CHOOSE_US,
} from "@/lib/constants";
import { FeatureCard } from "@/components/shared/FeatureCard";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aurelian Capital—our story, mission, vision, values, leadership team, and the principles that guide our stewardship of client capital.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Aurelian"
        title="Stewards of Capital Since 1996"
        description="An independently minded asset management firm built on research integrity, partnership, and the conviction that long-term wealth is earned through discipline."
      />

      <SectionWrapper className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="A Firm Defined by Responsibility"
                description="Aurelian Capital was founded to serve clients who expect institutional rigor without the conflicts of a product-driven franchise. From a focused New York practice, we have grown into a multi-strategy firm while preserving the culture of careful judgment that shaped our earliest mandates."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="space-y-6">
                <div className="rounded-xl border border-border bg-off-white p-6">
                  <h3 className="font-heading text-lg font-bold text-navy">Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    To compound client capital through disciplined, research-driven
                    investing—always aligning our counsel with the long-term interests
                    of those who entrust us with their wealth.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-off-white p-6">
                  <h3 className="font-heading text-lg font-bold text-navy">Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    To be the defining partner for institutions and families who
                    measure success not in quarters, but in generations—recognized
                    for integrity, clarity, and enduring results.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper>
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Values"
              title="Principles That Guide Every Decision"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)]">
                  <div className="mb-3 h-0.5 w-10 bg-gold" aria-hidden />
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {v.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper dark>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <FadeIn>
              <SectionHeading
                align="left"
                light
                eyebrow="History"
                title="Milestones Along the Way"
                description="Nearly three decades of deliberate growth—never at the expense of the quality of advice we provide."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <Timeline items={TIMELINE} light />
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Leadership"
              title="Experienced Stewards"
              description="Senior professionals accountable for investment outcomes, risk, and the client relationships that define our firm."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((person, i) => (
              <FadeIn key={person.name} delay={i * 0.06}>
                <article className="h-full rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-premium-hover)]">
                  <div
                    className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-gold"
                    aria-hidden
                  >
                    {person.initials}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-royal">
                    {person.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {person.bio}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper>
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Achievements"
              title="What Sets Our Practice Apart"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((a, i) => (
              <FadeIn key={a.label} delay={i * 0.06}>
                <div className="rounded-xl border border-border bg-card p-6 text-center shadow-[var(--shadow-premium)]">
                  <p className="font-heading text-base font-bold text-navy">
                    {a.label}
                  </p>
                  <p className="mt-2 text-sm text-slate">{a.detail}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Trust"
              title="Why Clients Choose Aurelian"
              description="Core reasons institutions and families partner with us for the long run."
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.05}>
                <FeatureCard {...item} />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <CTA
        title="Begin a Conversation With Our Team"
        description="We welcome thoughtful inquiries from institutions, family offices, and individuals seeking a true investment partner."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
