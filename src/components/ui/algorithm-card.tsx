"use client";

import * as React from "react";
import { Play, Code, Clock, Database, ChevronDown, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface AlgorithmCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  category: string;
  timeComplexity: string; // e.g. "O(N log N)"
  spaceComplexity: string; // e.g. "O(1)"
  pseudocode?: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  status?: "idle" | "running" | "completed";
  onVisualize?: () => void;
}

function AlgorithmCard({
  className,
  title,
  description,
  category,
  timeComplexity,
  spaceComplexity,
  pseudocode = "",
  difficulty = "Medium",
  status = "idle",
  onVisualize = () => {},
  ...props
}: AlgorithmCardProps) {
  const [expanded, setExpanded] = React.useState(false);

  const statusBadges = {
    idle: <Badge variant="outline">Not Started</Badge>,
    running: <Badge variant="info">Simulating</Badge>,
    completed: (
      <Badge variant="success" className="gap-1">
        <CheckCircle2 className="size-3" /> Done
      </Badge>
    ),
  };

  const difficultyColors = {
    Easy: "border-emerald-500/20 text-emerald-500 bg-emerald-500/5",
    Medium: "border-blue-500/20 text-blue-500 bg-blue-500/5",
    Hard: "border-rose-500/20 text-rose-500 bg-rose-500/5",
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-300 hover:border-primary/40 hover:shadow-md",
        status === "running" && "border-primary/60 dark:border-primary/50 shadow-sm",
        className
      )}
      {...props}
    >
      {/* Decorative Vercel-like status accent beam */}
      {status === "running" && (
        <div className="absolute top-0 left-0 w-full h-0.75 bg-gradient-to-r from-primary via-trace to-primary animate-pulse" />
      )}

      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
          <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-wider">
            {category}
          </Badge>
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-[10px] border font-mono font-medium",
                difficultyColors[difficulty]
              )}
            >
              {difficulty}
            </span>
            {statusBadges[status]}
          </div>
        </div>
        <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center gap-2">
          {title}
        </CardTitle>
        <CardDescription className="line-clamp-2 leading-relaxed mt-1">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-3 flex flex-col gap-4">
        {/* Complexity Info */}
        <div className="grid grid-cols-2 gap-3 border border-border/40 rounded-lg p-2.5 bg-muted/30 dark:bg-zinc-800/10 font-mono text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="size-3.5 text-primary/70 shrink-0" />
            <span className="truncate">Time: <strong className="text-foreground">{timeComplexity}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Database className="size-3.5 text-primary/70 shrink-0" />
            <span className="truncate">Space: <strong className="text-foreground">{spaceComplexity}</strong></span>
          </div>
        </div>

        {/* Mock visualizer simulation state representation (Vercel-like instrumentation feel) */}
        <div className="relative h-14 bg-muted/50 dark:bg-black/20 rounded-lg border border-border/40 overflow-hidden flex items-end gap-1 px-4 py-2">
          {status === "running" ? (
            <div className="absolute inset-0 flex items-center justify-center bg-black/5 dark:bg-black/30 backdrop-blur-[0.5px]">
              <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider animate-pulse-slow">
                Computing execution steps...
              </span>
            </div>
          ) : null}

          {/* Render miniature visualization bars */}
          {[60, 30, 80, 45, 95, 20, 70, 40, 85, 50, 65, 35].map((val, idx) => (
            <div
              key={idx}
              style={{ height: `${val}%` }}
              className={cn(
                "flex-1 rounded-t-sm transition-all duration-300",
                status === "running"
                  ? "bg-primary animate-pulse-slow"
                  : status === "completed"
                  ? "bg-emerald-500/70 dark:bg-emerald-500/50"
                  : "bg-muted-foreground/20 group-hover:bg-muted-foreground/30"
              )}
            />
          ))}
        </div>
      </CardContent>

      <CardFooter className="pt-0 flex items-center justify-between border-t border-border/40 mt-3 pt-3">
        {pseudocode ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-muted-foreground hover:text-foreground gap-1 px-2"
          >
            <Code className="size-3.5" />
            <span>Code</span>
            <ChevronDown
              className={cn(
                "size-3.5 transition-transform duration-200",
                expanded && "rotate-180"
              )}
            />
          </Button>
        ) : (
          <div />
        )}

        <Button
          size="sm"
          onClick={onVisualize}
          className="text-xs font-medium gap-1.5 h-8"
        >
          <Play className="size-3" fill="currentColor" />
          <span>Visualize</span>
        </Button>
      </CardFooter>

      {/* Slide down pseudocode panel */}
      <AnimatePresence initial={false}>
        {expanded && pseudocode && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-muted/40 dark:bg-black/10 border-t border-border/40 font-mono text-[11px]"
          >
            <div className="p-4 overflow-x-auto text-muted-foreground">
              <pre className="text-xs text-foreground/80 leading-relaxed whitespace-pre font-mono">
                {pseudocode}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

export { AlgorithmCard };
