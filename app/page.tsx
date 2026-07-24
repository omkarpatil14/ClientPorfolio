import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { FundDetails } from "@/components/home/FundDetails";
import { CompanyHighlights } from "@/components/home/CompanyHighlights";
import { InvestmentPhilosophy } from "@/components/home/InvestmentPhilosophy";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedStrategies } from "@/components/home/FeaturedStrategies";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/shared/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { FUND, SITE } from "@/lib/constants";
import { absoluteUrl, breadcrumbJsonLd } from "@/lib/seo";

const homeTitle = `${SITE.name} | SEBI Category II AIF | ${SITE.groupName}`;
const homeDescription = SITE.description;

export const metadata: Metadata = {
  title: {
    absolute: homeTitle,
  },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: absoluteUrl("/"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
          {
            "@context": "https://schema.org",
            "@type": "InvestmentOrDeposit",
            name: SITE.name,
            description: homeDescription,
            provider: {
              "@type": "Organization",
              name: FUND.investmentManager,
            },
            url: SITE.url,
            identifier: FUND.sebiRegistrationNo,
          },
        ]}
      />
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
