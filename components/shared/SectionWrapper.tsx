import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  as?: "section" | "div";
}

export function SectionWrapper({
  children,
  className,
  id,
  dark = false,
  as: Tag = "section",
}: SectionWrapperProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative py-16 sm:py-20 lg:py-28",
        dark ? "bg-dark text-white" : "bg-off-white",
        className
      )}
    >
      {children}
    </Tag>
  );
}
