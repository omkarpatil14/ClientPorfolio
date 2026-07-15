import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE.name}.`,
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Use"
        description={`Please review these terms governing use of the ${SITE.name} website.`}
      />
      <SectionWrapper className="bg-white">
        <Container>
          <article className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate">
            <p>
              By accessing this website, you agree to these Terms of Use. If you
              do not agree, please discontinue use of the site.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">
              Informational Purpose Only
            </h2>
            <p>
              Content on this website is for general informational purposes about
              {` ${SITE.name}`} and {SITE.groupName} companies. It does not
              constitute investment, legal, or professional advice, nor an offer
              to sell or solicit any security or service.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">
              No Warranty
            </h2>
            <p>
              The site is provided “as is.” {SITE.legalName} makes no warranties
              regarding accuracy, completeness, or availability of content.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">Contact</h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a href={`mailto:${SITE.email}`} className="text-royal hover:underline">
                {SITE.email}
              </a>
              .
            </p>
            <p className="text-xs text-slate-light">Last updated: July 2026</p>
          </article>
        </Container>
      </SectionWrapper>
    </>
  );
}
