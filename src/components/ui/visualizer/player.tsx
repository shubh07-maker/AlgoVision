import * as React from "react";
import { Play, Pause, SkipBack, SkipForward, RotateCcw, ChevronLast, RotateCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface PlayerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Tracks if the automatic animation interval loop is currently running.
   */
  isPlaying: boolean;
  /**
   * True if the simulation is positioned at the first frame (index 0).
   */
  isFirstStep: boolean;
  /**
   * True if the simulation has reached the final frame (index steps.length - 1).
   */
  isLastStep: boolean;
  /**
   * Trigger callback to play/pause the animation loop.
   */
  onPlayToggle: () => void;
  /**
   * Callback to step forward exactly one animation frame.
   */
  onNext: () => void;
  /**
   * Callback to step backward exactly one animation frame.
   */
  onPrev: () => void;
  /**
   * Reset parameters, resetting the active state back to index 0.
   */
  onReset: () => void;
  /**
   * Restart the playback immediately from step 0.
   */
  onRestart: () => void;
  /**
   * Fast-forward directly to the final frame.
   */
  onSkipToEnd: () => void;
}

/**
 * Player component displays playback buttons (play, pause, step forward, step backward,
 * restart, and reset) with keyboard support and tooltip descriptors.
 */
function Player({
  className,
  isPlaying,
  isFirstStep,
  isLastStep,
  onPlayToggle,
  onNext,
  onPrev,
  onReset,
  onRestart,
  onSkipToEnd,
  ...props
}: PlayerProps) {
  return (
    <div className={cn("flex items-center gap-1.5 shrink-0", className)} {...props}>
      {/* Previous Step Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onPrev}
            disabled={isFirstStep}
            aria-label="Previous step"
          >
            <SkipBack className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Previous Step</TooltipContent>
      </Tooltip>

      {/* Play / Pause Toggle Button */}
      <Button
        variant={isPlaying ? "secondary" : "default"}
        size="default"
        onClick={onPlayToggle}
        className="w-24 shadow-[0_0_15px_-3px_var(--glow-primary)] flex items-center justify-center gap-1.5 font-medium text-xs"
      >
        {isPlaying ? (
          <>
            <Pause className="size-3.5" fill="currentColor" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play className="size-3.5" fill="currentColor" />
            <span>Play</span>
          </>
        )}
      </Button>

      {/* Next Step Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onNext}
            disabled={isLastStep}
            aria-label="Next step"
          >
            <SkipForward className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Next Step</TooltipContent>
      </Tooltip>

      {/* Skip to End Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onSkipToEnd}
            disabled={isLastStep}
            aria-label="Skip to end"
          >
            <ChevronLast className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Skip to End</TooltipContent>
      </Tooltip>

      <span className="w-px h-6 bg-border mx-1.5" />

      {/* Restart Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onRestart}
            aria-label="Restart simulation"
          >
            <RotateCw className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Restart & Play</TooltipContent>
      </Tooltip>

      {/* Reset Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={onReset}
            aria-label="Reset timeline"
          >
            <RotateCcw className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Reset to Start</TooltipContent>
      </Tooltip>
    </div>
  );
}

export { Player };
