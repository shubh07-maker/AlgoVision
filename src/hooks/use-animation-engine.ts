"use client";

import * as React from "react";
import { State } from "@/types/visualizer";

export interface UseAnimationEngineProps {
  steps: State[];
  initialSpeed?: number; // Tick delay in milliseconds
}

export function useAnimationEngine({ steps, initialSpeed = 250 }: UseAnimationEngineProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(initialSpeed);

  // Automatically reset engine when the loaded steps array changes
  React.useEffect(() => {
    setCurrentIndex(0);
    setIsPlaying(false);
  }, [steps]);

  // Interval timer tick
  React.useEffect(() => {
    let timerId: ReturnType<typeof setTimeout> | undefined;

    if (isPlaying && currentIndex < steps.length - 1) {
      timerId = setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
      }, speed);
    } else if (currentIndex >= steps.length - 1 && steps.length > 0) {
      setIsPlaying(false);
    }

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [isPlaying, currentIndex, speed, steps.length]);

  const play = React.useCallback(() => {
    if (steps.length === 0) return;
    // If we are at the end, restart from step 0
    if (currentIndex >= steps.length - 1) {
      setCurrentIndex(0);
    }
    setIsPlaying(true);
  }, [currentIndex, steps.length]);

  const pause = React.useCallback(() => {
    setIsPlaying(false);
  }, []);

  const togglePlay = React.useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const next = React.useCallback(() => {
    if (steps.length === 0) return;
    setIsPlaying(false);
    setCurrentIndex((prev) => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const prev = React.useCallback(() => {
    if (steps.length === 0) return;
    setIsPlaying(false);
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, [steps.length]);

  const reset = React.useCallback(() => {
    setIsPlaying(false);
    setCurrentIndex(0);
  }, []);

  const skipToEnd = React.useCallback(() => {
    if (steps.length === 0) return;
    setIsPlaying(false);
    setCurrentIndex(steps.length - 1);
  }, [steps.length]);

  const restart = React.useCallback(() => {
    if (steps.length === 0) return;
    setCurrentIndex(0);
    setIsPlaying(true);
  }, [steps.length]);

  const jumpTo = React.useCallback(
    (index: number) => {
      if (steps.length === 0) return;
      setIsPlaying(false);
      setCurrentIndex(Math.max(0, Math.min(index, steps.length - 1)));
    },
    [steps.length]
  );

  const currentStep = steps[currentIndex] || { explanation: "No states loaded." };

  return {
    currentIndex,
    isPlaying,
    speed,
    setSpeed,
    currentStep,
    isFirstStep: currentIndex === 0,
    isLastStep: steps.length === 0 || currentIndex === steps.length - 1,
    stepsCount: steps.length,
    play,
    pause,
    togglePlay,
    next,
    prev,
    reset,
    skipToEnd,
    restart,
    jumpTo,
  };
}
export type UseAnimationEngineReturn = ReturnType<typeof useAnimationEngine>;
