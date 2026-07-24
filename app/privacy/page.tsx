import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SITE } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE.name}. How ${SITE.legalName} collects, uses, and protects personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`How we collect, use, and protect information shared with ${SITE.name}.`}
      />
      <SectionWrapper className="bg-white">
        <Container>
          <article className="prose prose-slate mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate">
            <p>
              {SITE.legalName} (“{SITE.name},” “we,” or “us”) respects your privacy.
              This policy describes how we handle personal information collected
              through our website and client engagement processes.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">Information We Collect</h2>
            <p>
              We may collect contact details, professional information, and
              inquiry content you voluntarily submit via forms or correspondence.
              Technical data such as browser type and pages visited may be
              collected via standard analytics where enabled.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">How We Use Information</h2>
            <p>
              Information is used to respond to inquiries, provide services,
              improve our website, and fulfill legal or regulatory obligations.
              We do not sell personal information.
            </p>
            <h2 className="font-heading text-xl font-bold text-navy">Contact</h2>
            <p>
              For privacy-related questions, contact us at{" "}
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
