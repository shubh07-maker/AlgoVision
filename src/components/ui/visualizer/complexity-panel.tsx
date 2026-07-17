"use client";

import * as React from "react";
import { CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AlgorithmInfo } from "@/config/algorithms";

/**
 * Props for the {@link ComplexityPanel} component.
 *
 * @property {AlgorithmInfo} algo - Metadata about the algorithm,
 *   including complexity metrics and qualitative details.
 */
export interface ComplexityPanelProps extends React.ComponentPropsWithoutRef<typeof Card> {
  /**
   * The registered algorithm metadata object containing complexities, advantages, and applications.
   */
  algo: AlgorithmInfo;
}

/**
 * ComplexityPanel renders the performance specifications (Best, Average, Worst times,
 * and Space complexity) alongside qualitative advantages, disadvantages, and applications
 * for a selected algorithm.
 */
function ComplexityPanel({ className, algo, ...props }: ComplexityPanelProps) {
  // Extract asymptotic metrics with back-compatible fallbacks
  const best = algo.timeBest || algo.timeComplexity;
  const avg = algo.timeAvg || algo.timeComplexity;
  const worst = algo.timeWorst || algo.timeComplexity;
  const space = algo.spaceComplexity;

  // Fallbacks for qualitative fields
  const advantages = algo.advantages || [
    "Simple structure with low memory overhead.",
    "Deterministic execution behavior.",
    "Easy to implement and debug in production."
  ];

  const disadvantages = algo.disadvantages || [
    "Higher recursive stack overhead on large inputs.",
    "Quadratic average complexity compared to logarithmic variants."
  ];

  const applications = algo.applications || [
    "Education and concepts introductory lectures.",
    "Small data subsets sorting where overhead is trivial."
  ];

  return (
    <Card className={cn("flex flex-col border border-border/80 shadow-xs", className)} {...props}>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Complexity & Specification</CardTitle>
        <CardDescription>Performance boundaries and traits</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Monospace Big-O Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-border/40 rounded-lg p-3 bg-muted/20 flex flex-col gap-1 select-none">
            <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-wider">Best Time</span>
            <code className="font-mono text-sm font-semibold text-primary">{best}</code>
          </div>
          <div className="border border-border/40 rounded-lg p-3 bg-muted/20 flex flex-col gap-1 select-none">
            <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-wider">Average Time</span>
            <code className="font-mono text-sm font-semibold text-foreground">{avg}</code>
          </div>
          <div className="border border-border/40 rounded-lg p-3 bg-muted/20 flex flex-col gap-1 select-none">
            <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-wider">Worst Time</span>
            <code className="font-mono text-sm font-semibold text-rose-500 dark:text-rose-400">{worst}</code>
          </div>
          <div className="border border-border/40 rounded-lg p-3 bg-muted/20 flex flex-col gap-1 select-none">
            <span className="text-[10px] font-mono text-muted-foreground uppercase font-bold tracking-wider">Space Bounds</span>
            <code className="font-mono text-sm font-semibold text-emerald-500 dark:text-emerald-400">{space}</code>
          </div>
        </div>

        {/* Separator line */}
        <div className="h-px bg-border/40" />

        {/* Qualitative details list */}
        <div className="space-y-4 text-xs">
          {/* Advantages */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <CheckCircle2 className="size-4 text-emerald-500 shrink-0" />
              <span>Advantages</span>
            </div>
            <ul className="list-none space-y-1.5 pl-5 text-muted-foreground leading-relaxed">
              {advantages.map((adv, idx) => (
                <li
                  key={idx}
                  className="relative pl-3.5 before:absolute before:left-0 before:top-2 before:size-1 before:rounded-full before:bg-muted-foreground/40"
                >
                  {adv}
                </li>
              ))}
            </ul>
          </div>

          {/* Disadvantages */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <AlertTriangle className="size-4 text-rose-500 shrink-0" />
              <span>Disadvantages</span>
            </div>
            <ul className="list-none space-y-1.5 pl-5 text-muted-foreground leading-relaxed">
              {disadvantages.map((dis, idx) => (
                <li
                  key={idx}
                  className="relative pl-3.5 before:absolute before:left-0 before:top-2 before:size-1 before:rounded-full before:bg-muted-foreground/40"
                >
                  {dis}
                </li>
              ))}
            </ul>
          </div>

          {/* Applications */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <BookOpen className="size-4 text-primary shrink-0" />
              <span>Applications</span>
            </div>
            <ul className="list-none space-y-1.5 pl-5 text-muted-foreground leading-relaxed">
              {applications.map((app, idx) => (
                <li
                  key={idx}
                  className="relative pl-3.5 before:absolute before:left-0 before:top-2 before:size-1 before:rounded-full before:bg-muted-foreground/40"
                >
                  {app}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { ComplexityPanel };
