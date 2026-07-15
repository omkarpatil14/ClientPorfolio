import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Container } from "@/components/shared/Container";
import { LinkedInIcon, XIcon } from "@/components/shared/SocialIcons";
import { SITE, NAV_LINKS, VERTICALS } from "@/lib/constants";

function formatAddress() {
  const { street, city, state, zip, country } = SITE.address;
  const cityLine = [city, state, zip].filter(Boolean).join(", ");
  return { street, cityLine, country };
}

export function Footer() {
  const year = new Date().getFullYear();
  const address = formatAddress();

  return (
    <footer className="border-t border-white/10 bg-dark text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-light">
              Diversified enterprise across real estate, trade, hospitality, and
              investments—rooted in innovation, sustainability, and lasting value.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-light transition-colors hover:border-gold/40 hover:text-gold"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={SITE.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-light transition-colors hover:border-gold/40 hover:text-gold"
                aria-label="X (Twitter)"
              >
                <XIcon />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-gold">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-light transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/about#philanthropy"
                  className="text-sm text-slate-light transition-colors hover:text-white"
                >
                  Philanthropy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-gold">
              Verticals
            </h3>
            <ul className="mt-4 space-y-2.5">
              {VERTICALS.slice(0, 5).map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/verticals#${v.slug}`}
                    className="text-sm text-slate-light transition-colors hover:text-white"
                  >
                    {v.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-gold">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-light">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>
                  {address.street}
                  <br />
                  {address.cityLine}
                  <br />
                  {address.country}
                </span>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-light">
            © {year} {SITE.legalName}. Part of {SITE.groupName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-light">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
