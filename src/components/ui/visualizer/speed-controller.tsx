"use client";

import * as React from "react";

import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

export interface SpeedControllerProps extends React.HTMLAttributes<HTMLDivElement> {
  speedPercent: number; // 1 to 100
  onSpeedPercentChange: (percent: number) => void;
}

function SpeedController({
  className,
  speedPercent,
  onSpeedPercentChange,
  ...props
}: SpeedControllerProps) {
  return (
    <div className={cn("flex items-center gap-4 w-full select-none", className)} {...props}>
      <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
        Speed
      </span>

      <Slider
        value={[speedPercent]}
        min={1}
        max={100}
        step={1}
        onValueChange={(val) => onSpeedPercentChange(val[0])}
        aria-label="Playback tick speed percentage"
      />

      <span className="font-mono text-xs text-foreground/80 w-12 text-right select-all">
        {speedPercent}%
      </span>
    </div>
  );
}

export { SpeedController };
