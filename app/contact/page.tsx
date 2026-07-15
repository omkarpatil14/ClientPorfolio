import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FAQ } from "@/components/shared/FAQ";
import { FadeIn } from "@/components/shared/FadeIn";
import { ContactForm } from "@/components/contact/ContactForm";
import { SITE, CONTACT_FAQS } from "@/lib/constants";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { LinkedInIcon, XIcon } from "@/components/shared/SocialIcons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Godfather Investments. Reach our registered office in Bengaluru by phone, email, or our inquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cityLine = [SITE.address.city, SITE.address.state, SITE.address.zip]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Start a Meaningful Conversation"
        description="Whether you are exploring real estate, investments, trade partnerships, or another vertical, we welcome the opportunity to understand your objectives."
      />

      <SectionWrapper className="bg-white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <div className="lg:col-span-3">
              <FadeIn>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                  Send an Inquiry
                </h2>
                <p className="mt-2 text-sm text-slate sm:text-base">
                  Complete the form and a member of our team will respond within
                  one business day.
                </p>
              </FadeIn>
              <FadeIn delay={0.08} className="mt-8">
                <ContactForm />
              </FadeIn>
            </div>

            <aside className="lg:col-span-2">
              <FadeIn delay={0.12}>
                <div className="rounded-xl border border-border bg-off-white p-6 sm:p-7">
                  <h2 className="font-heading text-lg font-bold text-navy">
                    Office Information
                  </h2>
                  <ul className="mt-5 space-y-5 text-sm text-slate">
                    <li className="flex gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden />
                      <span>
                        {SITE.address.street}
                        <br />
                        {cityLine}
                        <br />
                        {SITE.address.country}
                      </span>
                    </li>
                    <li>
                      <a
                        href={SITE.phoneHref}
                        className="flex items-center gap-3 transition-colors hover:text-navy"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-royal" aria-hidden />
                        {SITE.phone}
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="flex items-center gap-3 transition-colors hover:text-navy"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-royal" aria-hidden />
                        {SITE.email}
                      </a>
                    </li>
                  </ul>

                  <div className="mt-6 border-t border-border pt-6">
                    <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-navy">
                      <Clock className="h-4 w-4 text-royal" aria-hidden />
                      Business Hours
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate">
                      {SITE.hours.map((h) => (
                        <li key={h.day} className="flex justify-between gap-4">
                          <span>{h.day}</span>
                          <span className="font-medium text-navy">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-border pt-6">
                    <h3 className="font-heading text-sm font-semibold text-navy">
                      Connect
                    </h3>
                    <div className="mt-3 flex gap-3">
                      <a
                        href={SITE.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-slate transition-colors hover:border-royal/30 hover:text-royal"
                        aria-label="LinkedIn"
                      >
                        <LinkedInIcon />
                      </a>
                      <a
                        href={SITE.social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-slate transition-colors hover:border-royal/30 hover:text-royal"
                        aria-label="X (Twitter)"
                      >
                        <XIcon />
                      </a>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.18}>
                <div
                  className="mt-6 flex aspect-[4/3] items-center justify-center rounded-xl border border-border bg-navy/5"
                  role="img"
                  aria-label={`Map placeholder for ${SITE.name} registered office in Bengaluru`}
                >
                  <div className="px-6 text-center">
                    <MapPin className="mx-auto h-8 w-8 text-royal/40" aria-hidden />
                    <p className="mt-3 font-heading text-sm font-semibold text-navy">
                      Registered Office
                    </p>
                    <p className="mt-1 text-xs text-slate">
                      Jayamahal Extension, Bengaluru, Karnataka 560006
                    </p>
                  </div>
                </div>
              </FadeIn>
            </aside>
          </div>
        </Container>
      </SectionWrapper>

      <SectionWrapper>
        <Container>
          <div className="mx-auto max-w-3xl">
            <FadeIn>
              <SectionHeading
                eyebrow="FAQ"
                title="Before You Reach Out"
              />
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="mt-10">
                <FAQ items={CONTACT_FAQS} />
              </div>
            </FadeIn>
          </div>
        </Container>
      </SectionWrapper>
    </>
  );
}
