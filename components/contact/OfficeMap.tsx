import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

function officeMapQuery() {
  const { street, city, state, zip, country } = SITE.address;
  return [street, city, state, zip, country].filter(Boolean).join(", ");
}

export function OfficeMap({ className }: { className?: string }) {
  const query = encodeURIComponent(officeMapQuery());
  const embedSrc = `https://maps.google.com/maps?q=${query}&hl=en&z=16&output=embed`;
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className={cn("mt-6", className)}>
      <div className="overflow-hidden rounded-xl border border-border">
        <iframe
          title={`Map showing ${SITE.name} registered office`}
          src={embedSrc}
          className="aspect-[4/3] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p className="mt-2 text-center text-xs text-slate">
        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-navy"
        >
          Open in Google Maps
        </a>
      </p>
    </div>
  );
}
