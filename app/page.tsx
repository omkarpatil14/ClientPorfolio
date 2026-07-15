import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { FundDetails } from "@/components/home/FundDetails";
import { CompanyHighlights } from "@/components/home/CompanyHighlights";
import { InvestmentPhilosophy } from "@/components/home/InvestmentPhilosophy";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedStrategies } from "@/components/home/FeaturedStrategies";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/shared/CTA";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} | ${SITE.groupName}`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <FundDetails className="bg-white" />
      <CompanyHighlights />
      <InvestmentPhilosophy />
      <WhyChooseUs />
      <FeaturedStrategies />
      <Testimonials />
      <CTA
        title="Let's Explore Structured Real Estate Investment"
        description="Connect with Godfather Investments—a SEBI-registered Category II AIF managed by Godfather MultiVentures Private Limited."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="View Business Verticals"
        secondaryHref="/verticals"
      />
    </>
  );
}
