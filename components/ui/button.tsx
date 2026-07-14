import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-royal text-white shadow-sm hover:bg-royal/90 hover:-translate-y-0.5 hover:shadow-md",
        secondary:
          "bg-navy text-white shadow-sm hover:bg-navy/90 hover:-translate-y-0.5 hover:shadow-md",
        gold: "bg-gold text-navy shadow-sm hover:bg-gold-soft hover:-translate-y-0.5 hover:shadow-md",
        outline:
          "border border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white/50",
        "outline-dark":
          "border border-navy/20 bg-transparent text-navy hover:border-navy/40 hover:bg-navy/[0.03]",
        ghost: "text-navy hover:bg-navy/5",
        link: "text-royal underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 rounded-md px-4 text-xs",
        lg: "h-12 rounded-lg px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
