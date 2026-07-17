import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const spinnerVariants = cva("shrink-0", {
  variants: {
    variant: {
      default: "animate-spin text-primary",
      dots: "flex items-center gap-1 text-primary",
      scanline: "relative overflow-hidden bg-muted border rounded-md w-full h-2",
    },
    size: {
      sm: "size-4",
      default: "size-6",
      lg: "size-8",
      xl: "size-12",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface LoadingSpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {}

function LoadingSpinner({ className, variant, size, ...props }: LoadingSpinnerProps) {
  if (variant === "dots") {
    const dotSize =
      size === "sm"
        ? "size-1"
        : size === "lg"
        ? "size-2"
        : size === "xl"
        ? "size-3"
        : "size-1.5";
    return (
      <div
        className={cn(spinnerVariants({ variant, size }), className)}
        {...props}
      >
        <span
          className={cn(
            "rounded-full bg-current animate-bounce [animation-delay:-0.3s]",
            dotSize
          )}
        />
        <span
          className={cn(
            "rounded-full bg-current animate-bounce [animation-delay:-0.15s]",
            dotSize
          )}
        />
        <span className={cn("rounded-full bg-current animate-bounce", dotSize)} />
      </div>
    );
  }

  if (variant === "scanline") {
    return (
      <div
        className={cn(spinnerVariants({ variant, size }), className)}
        {...props}
      >
        <div className="bg-primary/50 absolute top-0 bottom-0 left-0 w-24 animate-shimmer bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    );
  }

  // default circular spinner
  return (
    <div className={className} {...props}>
      <svg
        className={cn(spinnerVariants({ variant, size }))}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  );
}

export { LoadingSpinner, spinnerVariants };
