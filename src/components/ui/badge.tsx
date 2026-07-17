import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold font-mono transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-white hover:bg-destructive/80",
        outline: "text-foreground border-border bg-background hover:bg-accent",
        // Linear-inspired glowing status badges
        success:
          "border-emerald-500/20 bg-emerald-500/5 text-emerald-500 hover:bg-emerald-500/10 dark:border-emerald-500/30 dark:bg-emerald-500/10",
        warning:
          "border-amber-500/20 bg-amber-500/5 text-amber-500 hover:bg-amber-500/10 dark:border-amber-500/30 dark:bg-amber-500/10",
        danger:
          "border-rose-500/20 bg-rose-500/5 text-rose-500 hover:bg-rose-500/10 dark:border-rose-500/30 dark:bg-rose-500/10",
        info:
          "border-blue-500/20 bg-blue-500/5 text-blue-500 hover:bg-blue-500/10 dark:border-blue-500/30 dark:bg-blue-500/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  showDot?: boolean;
}

function Badge({ className, variant, showDot = false, children, ...props }: BadgeProps) {
  const needsDot = showDot || ["success", "warning", "danger", "info"].includes(variant || "");

  const dotColors = {
    default: "bg-primary-foreground",
    secondary: "bg-secondary-foreground",
    destructive: "bg-white",
    outline: "bg-foreground",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    info: "bg-blue-500",
  };

  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {needsDot && (
        <span className="relative flex size-1.5 shrink-0">
          <span
            className={cn(
              "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
              dotColors[variant as keyof typeof dotColors] || "bg-primary"
            )}
          />
          <span
            className={cn(
              "relative inline-flex size-1.5 rounded-full",
              dotColors[variant as keyof typeof dotColors] || "bg-primary"
            )}
          />
        </span>
      )}
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
