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
  COMPANIES,
  PHILANTHROPY,
  AWARDS,
  SITE,
} from "@/lib/constants";
import { FundDetails } from "@/components/home/FundDetails";
import { FeatureCard } from "@/components/shared/FeatureCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { GraduationCap, HeartPulse, Leaf, Lightbulb, Award } from "lucide-react";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Godfather Investments and Arsh Group—our story, leadership under Mr. Mohammed Ameenuddin, group companies, philanthropy, and awards across India and Dubai.",
  path: "/about",
  keywords: [
    "Godfather Investments about",
    "Arsh Group",
    "Mohammed Ameenuddin",
    "Godfather MultiVentures",
    "SEBI AIF Bengaluru",
  ],
});

const philanthropyIcons = {
  Education: GraduationCap,
  Healthcare: HeartPulse,
  Environment: Leaf,
  Entrepreneurship: Lightbulb,
} as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow={`About ${SITE.name}`}
        title="Enterprise With Purpose Across Borders"
        description="Godfather Investments is a SEBI-registered Category II AIF managed by Godfather MultiVentures Private Limited—part of the Arsh Group of Companies delivering innovation, sustainability, and lasting value."
      />

      <FundDetails />

      <SectionWrapper className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="A Group Defined by Responsibility"
                description="Arsh Group spans real estate, trading, hospitality, waste management, consumer products, fragrances, mining, investments, and business services. From Arsh Townships in Bangalore and Ayodhya to Godfather Investment LLC in Dubai, the Group builds world-class ventures while respecting cultural legacy and environmental stewardship."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="space-y-6">
                <div className="rounded-xl border border-border bg-off-white p-6">
                  <h3 className="font-heading text-lg font-bold text-navy">Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    To deliver innovation, sustainability, and lasting value through
                    diversified businesses—earning customer trust while creating
                    opportunities for communities and entrepreneurs.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-off-white p-6">
                  <h3 className="font-heading text-lg font-bold text-navy">Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    To be recognized globally as a multi-sector group synonymous with
                    quality, ethical enterprise, and social responsibility—from modern
                    cities to heritage landscapes, and from India to Dubai.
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
                eyebrow="Journey"
                title="Milestones Along the Way"
                description="From diversified foundations to global recognition—growth guided by purpose."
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
              title="Visionary Stewardship"
              description="Guided by a belief that wealth must serve a greater purpose—uplifting people and creating lasting change."
            />
          </FadeIn>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:max-w-2xl">
            {LEADERSHIP.map((person, i) => (
              <FadeIn key={person.name} delay={i * 0.06}>
                <article className="h-full rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-premium-hover)] sm:p-8 sm:flex sm:gap-6">
                  <div
                    className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-navy font-heading text-lg font-bold text-gold sm:mb-0"
                    aria-hidden
                  >
                    {person.initials}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-royal">
                      {person.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      {person.bio}
                    </p>
                  </div>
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
              eyebrow="Our Companies"
              title="The Arsh Group Family"
              description="Operating companies spanning development, trade, hospitality, sustainability, consumer markets, and investment."
            />
          </FadeIn>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANIES.map((company, i) => (
              <FadeIn key={company} delay={i * 0.03}>
                <div className="rounded-xl border border-border bg-card px-5 py-4 text-sm font-medium text-navy shadow-[var(--shadow-premium)]">
                  {company}
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper className="bg-white" id="philanthropy">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Our Philanthropy"
              title="Business Never Separate From Responsibility"
              description="Through the Arsh Human Needs Foundation, the Group actively contributes to education, healthcare, environment, and entrepreneurship."
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILANTHROPY.map((item, i) => {
              const Icon =
                philanthropyIcons[item.title as keyof typeof philanthropyIcons] ??
                Lightbulb;
              return (
                <FadeIn key={item.title} delay={i * 0.06}>
                  <div className="h-full rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)]">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-royal">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate">
              These initiatives reflect Mr. Ameenuddin&apos;s belief that wealth must
              serve a greater purpose—uplifting people and creating lasting change.
            </p>
          </FadeIn>
        </Container>
      </SectionWrapper>

      <SectionWrapper id="awards">
        <Container>
          <FadeIn>
            <SectionHeading
              eyebrow="Awards & Recognition"
              title="Honored for Excellence"
            />
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {AWARDS.map((a, i) => (
              <FadeIn key={a.title} delay={i * 0.06}>
                <div className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-royal">
                    <Award className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-navy">
                      {a.title}
                    </p>
                    <p className="mt-2 text-sm text-slate">{a.detail}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((a, i) => (
              <FadeIn key={a.label} delay={0.15 + i * 0.04}>
                <div className="rounded-xl border border-border bg-off-white p-5 text-center">
                  <p className="font-heading text-sm font-bold text-navy">{a.label}</p>
                  <p className="mt-2 text-xs text-slate">{a.detail}</p>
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
              title={`Why Partners Choose ${SITE.groupName}`}
              description="Core reasons clients and communities engage with our companies for the long run."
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
        description="We welcome inquiries from partners, investors, clients, and organizations seeking to collaborate with Godfather Investments and Arsh Group."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
