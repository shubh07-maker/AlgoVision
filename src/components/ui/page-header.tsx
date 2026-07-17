import * as React from "react";

import { cn } from "@/lib/utils";

export interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  breadcrumbs?: React.ReactNode[];
  actions?: React.ReactNode;
  pattern?: "dots" | "grid" | "none";
}

function PageHeader({
  className,
  title,
  description,
  breadcrumbs,
  actions,
  pattern = "dots",
  children,
  ...props
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-border bg-card/30 py-8 md:py-12",
        className
      )}
      {...props}
    >
      {/* Background patterns using our custom Tailwind v4 utilities */}
      {pattern === "dots" && (
        <div className="bg-dot-pattern absolute inset-0 opacity-[0.4] dark:opacity-[0.2]" />
      )}
      {pattern === "grid" && (
        <div className="bg-grid-pattern absolute inset-0 opacity-[0.2] dark:opacity-[0.1]" />
      )}

      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Header scan line animation (Vercel/Linear feel) */}
      <div className="via-trace absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-pulse-slow" />

      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-border">/</span>}
                <span className="hover:text-foreground transition-colors">
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="text-muted-foreground max-w-2xl text-sm sm:text-base leading-relaxed">
                {description}
              </p>
            )}
          </div>

          {actions && (
            <div className="flex items-center gap-2 mt-4 md:mt-0 shrink-0">
              {actions}
            </div>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}

export { PageHeader };
