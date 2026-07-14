import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StrategyCard } from "@/components/shared/StrategyCard";
import { Timeline } from "@/components/shared/Timeline";
import { FAQ } from "@/components/shared/FAQ";
import { CTA } from "@/components/shared/CTA";
import { FadeIn } from "@/components/shared/FadeIn";
import {
  STRATEGIES,
  RESEARCH_PROCESS,
  TIMELINE,
  STRATEGY_FAQS,
  PHILOSOPHY,
} from "@/lib/constants";
import { Shield, Scale, LineChart } from "lucide-react";

export const metadata: Metadata = {
  title: "Investment Strategies",
  description:
    "Explore Aurelian Capital's investment strategies—equity growth, balanced portfolios, income, value, global diversification, and tax-efficient investing.",
  alternates: { canonical: "/strategies" },
};

export default function StrategiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Strategies"
        title="Investment Strategies Built for Enduring Outcomes"
        description="Each mandate is constructed with clear objectives, defined risk parameters, and a research process designed to compound capital responsibly over time."
      />

      <SectionWrapper className="bg-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Philosophy"
                title="Capital Allocation With Conviction and Care"
                description="We do not chase themes. We invest where research reveals durable opportunity, downside is understood, and time is an ally—not a constraint we fight against."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <ul className="space-y-4">
                {PHILOSOPHY.map((p) => (
                  <li
                    key={p.title}
                    className="rounded-xl border border-border bg-off-white p-5"
                  >
                    <h3 className="font-heading font-bold text-navy">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">
                      {p.description}
                    </p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper id="strategy-grid">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Mandates"
              title="Our Strategy Suite"
              description="Select a strategy to understand risk profile, investor fit, horizon, and investment objective."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {STRATEGIES.map((strategy, i) => (
              <FadeIn key={strategy.slug} delay={i * 0.05}>
                <div id={strategy.slug} className="scroll-mt-28">
                  <StrategyCard {...strategy} featured />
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
              eyebrow="Process"
              title="Research Process"
              description="A systematic approach from idea generation through ongoing oversight."
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {RESEARCH_PROCESS.map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.06}>
                <div className="h-full rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-premium)]">
                  <span className="font-heading text-2xl font-bold text-gold">
                    {step.step}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper dark>
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <SectionHeading
                align="left"
                light
                eyebrow="Risk Management"
                title="Protecting Capital Is Non-Negotiable"
                description="Every strategy operates within defined risk budgets. We stress-test portfolios, monitor liquidity, and maintain independent oversight so drawdowns are understood—not surprising."
              />
              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Shield,
                    title: "Risk Budgets",
                    text: "Explicit limits on concentration, factor exposure, and drawdown tolerance.",
                  },
                  {
                    icon: Scale,
                    title: "Independent Oversight",
                    text: "Risk and compliance function separate from portfolio management.",
                  },
                  {
                    icon: LineChart,
                    title: "Continuous Monitoring",
                    text: "Real-time and periodic reviews ensure portfolios remain aligned to mandate.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-gold">
                      <item.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-light">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                <h3 className="font-heading text-lg font-bold text-white">
                  Firm Timeline
                </h3>
                <div className="mt-6">
                  <Timeline items={TIMELINE} light />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-white">
        <Container>
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <SectionHeading
                eyebrow="FAQ"
                title="Common Questions"
                description="Straightforward answers about our strategies and engagement process."
              />
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="mt-10">
                <FAQ items={STRATEGY_FAQS} />
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>

      <CTA
        title="Ready to Align Capital With Purpose?"
        description="Discuss which strategies best fit your objectives with our investment team."
        primaryLabel="Schedule Consultation"
        primaryHref="/contact"
      />
    </>
  );
}
