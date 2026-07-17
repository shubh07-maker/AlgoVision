"use client";

import * as React from "react";
import {
  Sliders,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Player } from "@/components/ui/visualizer/player";

export interface ControlPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  isPlaying?: boolean;
  onPlayToggle?: () => void;
  onStepForward?: () => void;
  onStepBackward?: () => void;
  onReset?: () => void;
  speed?: number; // 1 to 100
  onSpeedChange?: (speed: number) => void;
  size?: number; // array/data size
  onSizeChange?: (size: number) => void;
  dataType?: string;
  onDataTypeChange?: (type: string) => void;
  onGenerateNewData?: () => void;
}

/**
 * ControlPanel component provides a centralized dashboard in the design system showcase
 * to configure visualizer settings, utilizing the modular Player playback controls.
 */
function ControlPanel({
  className,
  isPlaying = false,
  onPlayToggle = () => {},
  onStepForward = () => {},
  onStepBackward = () => {},
  onReset = () => {},
  speed = 50,
  onSpeedChange = () => {},
  size = 50,
  onSizeChange = () => {},
  dataType = "Random",
  onDataTypeChange = () => {},
  onGenerateNewData = () => {},
  ...props
}: ControlPanelProps) {
  return (
    <div
      className={cn(
        "glassmorphism border border-border/80 rounded-xl p-4 md:p-6 shadow-lg flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
        className
      )}
      {...props}
    >
      {/* Visualizer Playback Control Buttons */}
      <Player
        isPlaying={isPlaying}
        isFirstStep={false}
        isLastStep={false}
        onPlayToggle={onPlayToggle}
        onNext={onStepForward}
        onPrev={onStepBackward}
        onReset={onReset}
        onRestart={onReset}
        onSkipToEnd={() => {}}
      />

      {/* Settings inputs (Speed & Size) */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 flex-1 max-w-xl md:px-6">
        {/* Speed Slider */}
        <div className="flex flex-1 items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
            Speed
          </span>
          <Slider
            value={[speed]}
            min={1}
            max={100}
            step={1}
            onValueChange={(val) => onSpeedChange(val[0])}
            aria-label="Visualization speed"
          />
          <span className="font-mono text-xs text-foreground/80 w-8 text-right select-all">
            {speed}%
          </span>
        </div>

        {/* Array Size Slider */}
        <div className="flex flex-1 items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
            Size
          </span>
          <Slider
            value={[size]}
            min={10}
            max={200}
            step={5}
            onValueChange={(val) => onSizeChange(val[0])}
            aria-label="Data size"
          />
          <span className="font-mono text-xs text-foreground/80 w-8 text-right select-all">
            {size}
          </span>
        </div>
      </div>

      {/* Actions (Data Source dropdown & Randomizer button) */}
      <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-1.5 text-xs">
              <Sliders className="size-3.5" />
              <span>{dataType}</span>
              <ChevronDown className="size-3 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            {["Random", "Sorted", "Reversed", "Few Unique", "Mountain"].map((type) => (
              <DropdownMenuItem
                key={type}
                onClick={() => onDataTypeChange(type)}
                className="text-xs"
              >
                {type} Array
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="outline"
          size="sm"
          onClick={onGenerateNewData}
          className="gap-1.5 text-xs text-primary hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 border-primary/20 dark:border-primary/30"
        >
          <Sparkles className="size-3.5" />
          <span>Shuffle</span>
        </Button>
      </div>
    </div>
  );
}

export { ControlPanel };
