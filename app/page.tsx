import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { CompanyHighlights } from "@/components/home/CompanyHighlights";
import { InvestmentPhilosophy } from "@/components/home/InvestmentPhilosophy";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedStrategies } from "@/components/home/FeaturedStrategies";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/shared/CTA";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE.name} | Institutional Asset Management`,
  },
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CompanyHighlights />
      <InvestmentPhilosophy />
      <WhyChooseUs />
      <FeaturedStrategies />
      <Testimonials />
      <CTA
        title="Let's Build Long-Term Wealth Together"
        description="Schedule a confidential consultation with our client partnerships team to explore how Aurelian can serve your objectives."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Explore Strategies"
        secondaryHref="/strategies"
      />
    </>
  );
}
