import {
  Users,
  Eye,
  BarChart3,
  SlidersHorizontal,
  Globe2,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  eye: Eye,
  barChart: BarChart3,
  sliders: SlidersHorizontal,
  globe: Globe2,
  handshake: Handshake,
};

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  className?: string;
}

export function FeatureCard({
  title,
  description,
  icon,
  className,
}: FeatureCardProps) {
  const Icon = iconMap[icon] ?? Users;

  return (
    <div
      className={cn(
        "group rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-premium-hover)]",
        className
      )}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-royal transition-colors group-hover:bg-royal/10">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <h3 className="font-heading text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">{description}</p>
    </div>
  );
}
