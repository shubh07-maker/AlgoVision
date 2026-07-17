import * as React from "react";

import { cn } from "@/lib/utils";

export interface SectionTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  indicator?: boolean;
}

function SectionTitle({
  className,
  title,
  description,
  badge,
  actions,
  indicator = false,
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 md:flex-row md:items-center md:justify-between md:gap-4 pb-4 border-b border-border/40",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          {indicator && (
            <span className="bg-primary h-5 w-1 rounded-full shrink-0" />
          )}
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h2>
          {badge}
        </div>
        {description && (
          <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex items-center gap-2 mt-2 md:mt-0 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}

export { SectionTitle };
