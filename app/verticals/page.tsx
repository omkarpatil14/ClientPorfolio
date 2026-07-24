import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StrategyCard } from "@/components/shared/StrategyCard";
import { FAQ } from "@/components/shared/FAQ";
import { CTA } from "@/components/shared/CTA";
import { FadeIn } from "@/components/shared/FadeIn";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  VERTICALS,
  RESEARCH_PROCESS,
  STRATEGY_FAQS,
  PHILOSOPHY,
  COMPANIES,
  SITE,
} from "@/lib/constants";
import { Building2, Leaf, Globe2 } from "lucide-react";
import { breadcrumbJsonLd, buildPageMetadata, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Verticals",
  description:
    "Explore Arsh Group and Godfather Investments business verticals—real estate, trading, hospitality, waste management, consumer products, fragrances, mining, investments, and more.",
  path: "/verticals",
  keywords: [
    "Arsh Group verticals",
    "real estate investment India",
    "Godfather Investments AIF",
    "hospitality Bengaluru",
    "trading Dubai",
  ],
});

export default function VerticalsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Business Verticals", path: "/verticals" },
          ]),
          faqJsonLd(STRATEGY_FAQS),
        ]}
      />
      <PageHero
        eyebrow="Our Business Verticals"
        title="Diversified Enterprise Across Global Sectors"
        description={`${SITE.groupName} spans real estate, trading, hospitality, waste management, consumer products, fragrances, mining, investments, and business services—delivering innovation, sustainability, and lasting value globally.`}
      />

      <SectionWrapper className="bg-white">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Philosophy"
                title="Innovation, Sustainability & Lasting Value"
                description="Across every vertical, we balance commercial excellence with ethical practice—building brands synonymous with trust and progress in India and Dubai."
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

      <SectionWrapper id="verticals-grid">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Sectors"
              title="Our Business Verticals"
              description="Explore each vertical to understand presence, operating entities, and what sets the division apart."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {VERTICALS.map((vertical, i) => (
              <FadeIn key={vertical.slug} delay={i * 0.05}>
                <StrategyCard {...vertical} featured />
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-white" id="vertical-details">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="In Depth"
              title="Vertical Overviews"
              description="Detailed profiles of each business vertical across the Arsh Group portfolio."
            />
          </FadeIn>
          <div className="mt-12 space-y-8">
            {VERTICALS.map((vertical, i) => (
              <FadeIn key={vertical.slug} delay={i * 0.04}>
                <article
                  id={vertical.slug}
                  className="scroll-mt-28 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] sm:p-8"
                >
                  <h3 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                    {vertical.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-royal">
                    {vertical.entity} · {vertical.presence}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate sm:text-base">
                    {vertical.description}
                  </p>
                </article>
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
              title="Investment Process"
              description="A disciplined approach from opportunity screening through exit execution."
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
                eyebrow="Commitment"
                title="Principles Across Every Vertical"
                description="Whether developing townships, advising investors in Dubai, or transforming waste into resources, three ideas unify the Group."
              />
              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Building2,
                    title: "Quality Delivery",
                    text: "Benchmark-setting projects and services across real estate, hospitality, trade, and consumer markets.",
                  },
                  {
                    icon: Leaf,
                    title: "Eco-Conscious Practice",
                    text: "Green building, responsible mining, recycling, and sustainable hospitality operations.",
                  },
                  {
                    icon: Globe2,
                    title: "India & Dubai Reach",
                    text: "Local depth with international trade, investment, and brokerage partnerships worldwide.",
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
                  Our Companies
                </h3>
                <ul className="mt-6 space-y-3">
                  {COMPANIES.map((company) => (
                    <li
                      key={company}
                      className="border-b border-white/10 pb-3 text-sm text-slate-light last:border-0 last:pb-0"
                    >
                      {company}
                    </li>
                  ))}
                </ul>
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
                description="Straightforward answers about our verticals and how to engage with the Group."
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
        title="Explore a Partnership With Us"
        description="Connect with our team to discuss real estate, investments, trade, hospitality, or any of our business verticals."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
