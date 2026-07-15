import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE } from "@/lib/constants";

interface LogoProps {
  className?: string;
  /** When true (e.g. over dark hero), logo sits on a light pad for contrast. */
  light?: boolean;
}

export function Logo({ className, light = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex shrink-0 items-center", className)}
      aria-label={`${SITE.name} home`}
    >
      <Image
        src="/logo.png"
        alt={`${SITE.name} logo`}
        width={180}
        height={180}
        priority
        className={cn(
          "h-12 w-auto object-contain transition-opacity group-hover:opacity-90 sm:h-14",
          light && "rounded-lg bg-white/95 px-2 py-1 shadow-sm"
        )}
      />
    </Link>
  );
}
