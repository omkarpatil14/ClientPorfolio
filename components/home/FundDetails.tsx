import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn } from "@/components/shared/FadeIn";
import { FUND } from "@/lib/constants";
import { Building2, FileText, Landmark, ShieldCheck } from "lucide-react";

interface FundDetailsProps {
  id?: string;
  className?: string;
}

export function FundDetails({ id = "fund", className }: FundDetailsProps) {
  const details = [
    {
      icon: Building2,
      label: "Investment Manager",
      value: FUND.investmentManager,
    },
    {
      icon: FileText,
      label: "Fund Structure",
      value: FUND.fundStructure,
    },
    {
      icon: ShieldCheck,
      label: "Registration",
      value: FUND.registration,
    },
    {
      icon: Landmark,
      label: "SEBI Registration No.",
      value: FUND.sebiRegistrationNo,
    },
  ] as const;

  return (
    <SectionWrapper id={id} className={className}>
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Fund Overview"
            title="SEBI-Registered Alternative Investment Fund"
            description="Godfather Investments operates through a Category II AIF structure, managed by Godfather MultiVentures Private Limited under SEBI regulations."
          />
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {details.map((item, i) => (
            <FadeIn key={item.label} delay={i * 0.06}>
              <div className="flex h-full gap-4 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy/5 text-royal">
                  <item.icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-light">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-navy">
                    {item.value}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2}>
          <div className="mt-8 rounded-xl border border-border bg-off-white p-6 sm:p-8">
            <h3 className="font-heading text-lg font-bold text-navy">
              Investment Strategy
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
              {FUND.investmentStrategy}
            </p>
            <dl className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-light">
                  Registered Office
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-navy">
                  {FUND.registeredOffice.line1}
                  <br />
                  {FUND.registeredOffice.line2}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-light">
                  {FUND.founder.role}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-navy">
                  {FUND.founder.name}
                </dd>
              </div>
            </dl>
          </div>
        </FadeIn>
      </Container>
    </SectionWrapper>
  );
}
