import { Container } from "@/components/shared/Container";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeIn } from "@/components/shared/FadeIn";
import { PHILOSOPHY } from "@/lib/constants";

export function InvestmentPhilosophy() {
  return (
    <SectionWrapper id="philosophy">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Investment Principles That Endure"
            description="Three convictions guide our fund—structured real estate focus, regulatory clarity, and long-term value for investors."
          />
        </FadeIn>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PHILOSOPHY.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.1}>
              <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-premium)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-premium-hover)] sm:p-8">
                <span
                  className="mb-5 block font-heading text-4xl font-bold text-navy/10 transition-colors group-hover:text-gold/30"
                  aria-hidden
                >
                  0{i + 1}
                </span>
                <h3 className="font-heading text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {item.description}
                </p>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold transition-all duration-500 group-hover:w-full" aria-hidden />
              </article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
}
