import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
  variants: {
    clean: {
      true: "px-0 sm:px-0 lg:px-0",
      false: "",
    },
    size: {
      sm: "max-w-3xl",
      md: "max-w-5xl",
      lg: "max-w-6xl",
      xl: "max-w-7xl",
      full: "max-w-full",
    },
  },
  defaultVariants: {
    clean: false,
    size: "lg",
  },
});

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

function Container({ className, size, clean, ...props }: ContainerProps) {
  return (
    <div
      className={cn(containerVariants({ size, clean, className }))}
      {...props}
    />
  );
}

export { Container, containerVariants };
