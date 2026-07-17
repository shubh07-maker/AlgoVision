"use client";

import * as React from "react";

import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  currentIndex: number;
  stepsCount: number;
  onJumpTo: (index: number) => void;
}

function Timeline({ className, currentIndex, stepsCount, onJumpTo, ...props }: TimelineProps) {
  const maxVal = Math.max(0, stepsCount - 1);

  return (
    <div className={cn("flex items-center gap-4 w-full select-none", className)} {...props}>
      <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
        Timeline
      </span>
      
      <Slider
        value={[currentIndex]}
        min={0}
        max={maxVal}
        step={1}
        onValueChange={(val) => onJumpTo(val[0])}
        disabled={stepsCount <= 1}
        aria-label="Visualization steps scrub timeline"
      />

      <span className="font-mono text-xs text-foreground/80 w-16 text-right select-all">
        {stepsCount > 0 ? currentIndex + 1 : 0} / {stepsCount}
      </span>
    </div>
  );
}

export { Timeline };
