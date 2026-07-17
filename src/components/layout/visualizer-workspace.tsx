"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  Grid,
  Activity,
  Layers,
  Database,
  ArrowRightLeft,
  Network,
  GitFork,
  Cpu,
  Coins,
  RefreshCw,
  ArrowLeft,
  Sliders,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sidebar } from "@/components/ui/sidebar";
import { PageHeader } from "@/components/ui/page-header";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// Import visualizer types, hook, and primitives
import { ALGORITHM_REGISTRY, AlgorithmInfo } from "@/config/algorithms";
import { useAnimationEngine } from "@/hooks/use-animation-engine";
import { Player } from "@/components/ui/visualizer/player";
import { Timeline } from "@/components/ui/visualizer/timeline";
import { SpeedController } from "@/components/ui/visualizer/speed-controller";
import { Renderer } from "@/components/ui/visualizer/renderer";
import { PseudocodePanel } from "@/components/ui/visualizer/pseudocode-panel";
import { ComplexityPanel } from "@/components/ui/visualizer/complexity-panel";
import { QuizPanel } from "@/components/ui/visualizer/quiz-panel";
import { generateStepsForAlgo } from "@/lib/mock-step-generator";
import { type LucideIcon } from "lucide-react";

// Map category slug to lucide icons
const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "sorting": Grid,
  "searching": Activity,
  "linked-list": Layers,
  "stack": Database,
  "queue": ArrowRightLeft,
  "tree": Network,
  "graph": GitFork,
  "dynamic-programming": Cpu,
  "greedy": Coins,
  "backtracking": RefreshCw,
};

export interface VisualizerWorkspaceProps {
  algoKey: string;
  categorySlug: string;
}

function VisualizerWorkspace({ algoKey, categorySlug }: VisualizerWorkspaceProps) {
  const router = useRouter();

  // Find active algorithm in registry
  const activeAlgo: AlgorithmInfo | undefined = ALGORITHM_REGISTRY[algoKey];

  // Tab State: visualizer vs quiz
  const [activeTab, setActiveTab] = React.useState<"visualizer" | "quiz">("visualizer");

  // Quiz progress state
  const [quizProgress, setQuizProgress] = React.useState<Record<string, { passed: boolean }>>({});

  const loadProgress = React.useCallback(() => {
    try {
      const stored = localStorage.getItem("algovision_quiz_progress");
      if (stored) {
        setQuizProgress(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load quiz progress:", e);
    }
  }, []);

  React.useEffect(() => {
    loadProgress();
    window.addEventListener("quiz-progress-update", loadProgress);
    return () => {
      window.removeEventListener("quiz-progress-update", loadProgress);
    };
  }, [loadProgress]);

  // Reset tab on algorithm change
  React.useEffect(() => {
    setActiveTab("visualizer");
  }, [algoKey]);

  // Instrument configuration states
  const [speedPercent, setSpeedPercent] = React.useState(60);
  const [size, setSize] = React.useState(40);
  const [dataType, setDataType] = React.useState("Random");
  const [shuffleTrigger, setShuffleTrigger] = React.useState(0);

  // Custom user input starting dataset
  const [customArray, setCustomArray] = React.useState<number[] | undefined>(undefined);
  const [customInputStr, setCustomInputStr] = React.useState("25, 60, 45, 90, 15, 75, 50, 35");

  const handleApplyCustomInput = React.useCallback(() => {
    const nums = customInputStr
      .split(",")
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n));
    if (nums.length > 0) {
      setCustomArray(nums);
      setSize(nums.length);
    }
  }, [customInputStr]);

  // Sync custom input changes
  React.useEffect(() => {
    if (dataType !== "Custom") {
      setCustomArray(undefined);
    } else if (!customArray) {
      handleApplyCustomInput();
    }
  }, [dataType, customArray, handleApplyCustomInput]);

  // Generate timeline execution steps dynamically based on configuration
  const steps = React.useMemo(() => {
    if (shuffleTrigger) {
      // Dummy check to satisfy ESLint dependency read rule
    }
    return generateStepsForAlgo(algoKey, size, dataType, customArray);
  }, [algoKey, size, dataType, shuffleTrigger, customArray]);

  // Translate speed percentage (1-100) to tick delay delay ms (1000ms - 20ms)
  const delay = React.useMemo(() => {
    return Math.max(10, 1000 - speedPercent * 9.8);
  }, [speedPercent]);

  // Instantiate the core animation engine!
  const engine = useAnimationEngine({
    steps,
    initialSpeed: delay,
  });

  // Sync speed changes to the engine
  React.useEffect(() => {
    engine.setSpeed(delay);
  }, [delay, engine]);

  // Global Keyboard Shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      switch (e.code) {
        case "Space":
          e.preventDefault();
          engine.togglePlay();
          break;
        case "ArrowLeft":
          e.preventDefault();
          engine.prev();
          break;
        case "ArrowRight":
          e.preventDefault();
          engine.next();
          break;
        case "KeyR":
        case "Escape":
          e.preventDefault();
          engine.restart();
          break;
        case "KeyE":
          e.preventDefault();
          engine.skipToEnd();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [engine]);

  // Dynamically build visualizer sidebar groups from registry
  const sidebarGroups = React.useMemo(() => {
    const categories: Record<
      string,
      {
        title: string;
        items: {
          title: string;
          href: string;
          icon: LucideIcon;
          badge?: string;
        }[];
      }
    > = {};

    Object.values(ALGORITHM_REGISTRY).forEach((algo) => {
      if (!categories[algo.category]) {
        categories[algo.category] = {
          title: algo.categoryTitle,
          items: [],
        };
      }

      const hasPassed = quizProgress[algo.key]?.passed;

      categories[algo.category].items.push({
        title: hasPassed ? `${algo.title} ✓` : algo.title,
        href: `/${algo.category}/${algo.key}`,
        icon: CATEGORY_ICONS[algo.category] || Grid,
        badge: algo.timeComplexity,
      });
    });

    return Object.entries(categories).map(([, cat]) => ({
      label: cat.title,
      items: cat.items,
    }));
  }, [quizProgress]);

  const handleShuffle = () => {
    setShuffleTrigger((prev) => prev + 1);
  };

  // Handle case where algorithm key doesn't exist
  if (!activeAlgo) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center gap-4 bg-background">
        <h2 className="text-2xl font-bold">Algorithm Not Found</h2>
        <p className="text-muted-foreground max-w-sm">
          The requested algorithm key <code className="font-mono bg-muted p-1 rounded">&quot;{algoKey}&quot;</code> is not registered.
        </p>
        <Button variant="default" onClick={() => router.push(`/${categorySlug}`)}>
          Go back to {categorySlug}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex h-[calc(100vh-3.5rem)] overflow-hidden">
      {/* Dynamic left Sidebar */}
      <Sidebar
        groups={sidebarGroups}
        footerContent={
          <div className="flex flex-col gap-1 text-[10px] font-mono text-muted-foreground">
            <span>PLATFORM: READY</span>
            <span>SHORTS: Space (Play)</span>
          </div>
        }
      />

      {/* Main visualizer workspace */}
      <div className="flex-1 flex flex-col overflow-y-auto bg-grid-pattern bg-[size:40px_40px] bg-opacity-[0.03] dark:bg-opacity-[0.02]">
        <PageHeader
          title={activeAlgo.title}
          description={activeAlgo.description}
          breadcrumbs={["Visualizer", activeAlgo.categoryTitle, activeAlgo.title]}
          pattern="none"
          className="border-b-0 py-6"
          actions={
            <div className="flex items-center gap-3">
              {/* Tab Selector */}
              <div className="flex bg-muted/65 p-0.5 rounded-lg border border-border/40 select-none">
                <button
                  onClick={() => setActiveTab("visualizer")}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors",
                    activeTab === "visualizer"
                      ? "bg-card text-foreground shadow-sm font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Visualizer
                </button>
                <button
                  onClick={() => setActiveTab("quiz")}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-colors",
                    activeTab === "quiz"
                      ? "bg-card text-foreground shadow-sm font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  Take Quiz
                </button>
              </div>

              <Button variant="outline" size="sm" onClick={() => router.push(`/${categorySlug}`)} className="gap-1 px-2.5">
                <ArrowLeft className="size-3.5" />
                <span>Dashboard</span>
              </Button>
              <Badge variant={activeAlgo.difficulty === "Easy" ? "success" : activeAlgo.difficulty === "Medium" ? "info" : "danger"}>
                {activeAlgo.difficulty}
              </Badge>
            </div>
          }
        />

        <div className="px-4 sm:px-6 flex-1 flex flex-col gap-6 max-w-6xl w-full mx-auto pb-10">
          {activeTab === "visualizer" ? (
            <>
              {/* Controls Instrumentation Panel (incorporates Player, Timeline, SpeedController) */}
              <div className="glassmorphism border border-border/80 rounded-xl p-4 md:p-6 shadow-lg flex flex-col gap-4">
                
                {/* Row 1: Player & Size & Randomizer */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  
                  {/* Reusable Player Component */}
                  <Player
                    isPlaying={engine.isPlaying}
                    isFirstStep={engine.isFirstStep}
                    isLastStep={engine.isLastStep}
                    onPlayToggle={engine.togglePlay}
                    onNext={engine.next}
                    onPrev={engine.prev}
                    onReset={engine.reset}
                    onRestart={engine.restart}
                    onSkipToEnd={engine.skipToEnd}
                    className="self-center md:self-auto"
                  />

                  {/* Slider for array size */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 flex-1 max-w-sm md:px-6">
                    <div className="flex flex-1 items-center gap-3 select-none">
                      <span className="font-mono text-xs text-muted-foreground w-12 shrink-0">
                        Size
                      </span>
                      <input
                        type="range"
                        min={10}
                        max={120}
                        step={5}
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        disabled={engine.isPlaying}
                        className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary dark:bg-zinc-800"
                        aria-label="Dataset size"
                      />
                      <span className="font-mono text-xs text-foreground/80 w-8 text-right">
                        {size}
                      </span>
                    </div>
                  </div>

                  {/* Selection & Shuffle Triggers */}
                  <div className="flex items-center gap-2 justify-end self-stretch md:self-auto">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-1.5 text-xs" disabled={engine.isPlaying}>
                          <Sliders className="size-3.5" />
                          <span>{dataType}</span>
                          <ChevronDown className="size-3 text-muted-foreground" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-40">
                        {["Random", "Sorted", "Reversed", "Few Unique", "Mountain", "Custom"].map((type) => (
                          <DropdownMenuItem
                            key={type}
                            onClick={() => setDataType(type)}
                            className="text-xs"
                          >
                            {type} Set
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {dataType === "Custom" ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={customInputStr}
                          onChange={(e) => setCustomInputStr(e.target.value)}
                          placeholder="e.g. 10, 50, 30, 90, 45"
                          disabled={engine.isPlaying}
                          className="bg-secondary text-xs rounded border border-border px-3 py-1.5 focus:outline-hidden focus:ring-1 focus:ring-primary w-40 font-mono"
                          aria-label="Custom dataset comma-separated list"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={engine.isPlaying}
                          onClick={handleApplyCustomInput}
                          className="text-xs text-primary hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 border-primary/20"
                        >
                          Apply
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleShuffle}
                        disabled={engine.isPlaying}
                        className="gap-1.5 text-xs text-primary hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 border-primary/20"
                      >
                        <Sparkles className="size-3.5" />
                        <span>Shuffle</span>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Separator line */}
                <div className="h-px bg-border/40" />

                {/* Row 2: Timeline scrub and Speed Controller */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Timeline
                    currentIndex={engine.currentIndex}
                    stepsCount={engine.stepsCount}
                    onJumpTo={engine.jumpTo}
                  />
                  <SpeedController
                    speedPercent={speedPercent}
                    onSpeedPercentChange={setSpeedPercent}
                  />
                </div>

              </div>

              {/* Graphics Viewport Renderer */}
              <div className="flex flex-col relative overflow-hidden bg-black/5 dark:bg-black/35 rounded-xl border border-border/80">
                {/* Header Telemetry telemetry */}
                <div className="flex items-center justify-between border-b border-border/40 px-6 py-3.5 font-mono text-[11px] text-muted-foreground select-none shrink-0">
                  <div className="flex items-center gap-4">
                    <span>Timeline step: <strong className="text-foreground">{engine.currentIndex + 1}</strong></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-blue-500" />
                      <span>Comparing</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-red-500" />
                      <span>Swapping</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-emerald-500" />
                      <span>Sorted</span>
                    </div>
                  </div>
                </div>

                {/* Reusable Renderer canvas */}
                <Renderer
                  currentState={engine.currentStep}
                  currentIndex={engine.currentIndex}
                  stepsCount={engine.stepsCount}
                  heightClass="min-h-[320px]"
                  className="border-0 rounded-t-none"
                />

                {/* Live Variables indicator bar */}
                {engine.currentStep?.variables && Object.keys(engine.currentStep.variables).length > 0 && (
                  <div className="flex items-center gap-2.5 border-t border-border/40 px-6 py-2.5 bg-black/5 dark:bg-black/15 font-mono text-xs text-muted-foreground select-none overflow-x-auto">
                    <span className="font-bold text-foreground shrink-0 tracking-wider text-[10px]">VARIABLES:</span>
                    <div className="flex items-center flex-wrap gap-2">
                      {Object.entries(engine.currentStep.variables).map(([name, val]) => (
                        <div
                          key={name}
                          className="flex items-center gap-1.5 border border-border/60 px-2 py-0.5 rounded-sm bg-muted/40 font-mono text-[10px] shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                        >
                          <span className="text-primary font-medium">{name}</span>
                          <span className="text-muted-foreground/60">=</span>
                          <span className="text-foreground font-semibold">
                            {val === null || val === undefined ? "null" : String(val)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Explanation box below the canvas */}
                <div className="bg-muted/30 border-t border-border/40 p-4 font-mono text-xs text-foreground/80 leading-relaxed min-h-16 flex items-center gap-2">
                  <span className="text-primary font-bold shrink-0">LOG:</span>
                  <span>{engine.currentStep?.explanation || "Idle."}</span>
                </div>
              </div>

              {/* Complexity metadata and pseudocode highlight tracer */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                
                {/* Reusable Complexity Panel */}
                <ComplexityPanel className="md:col-span-1" algo={activeAlgo} />

                {/* Reusable Pseudocode Panel */}
                <PseudocodePanel
                  className="md:col-span-2"
                  pseudocode={activeAlgo.pseudocode}
                  currentLine={engine.currentStep?.line}
                />
              </div>
            </>
          ) : (
            <QuizPanel algoKey={algoKey} categorySlug={categorySlug} />
          )}
        </div>
      </div>
    </div>
  );
}

export { VisualizerWorkspace };

