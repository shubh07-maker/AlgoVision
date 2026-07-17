"use client";

import * as React from "react";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface PseudocodePanelProps extends React.ComponentPropsWithoutRef<typeof Card> {
  /**
   * The multi-line string representing the algorithm code.
   */
  pseudocode: string;
  /**
   * Optional 1-based index indicating the current executing line in the trace.
   */
  currentLine?: number;
}

/**
 * Tokenizes a single line of pseudocode and returns React nodes with syntax-highlighted classes.
 */
function highlightPseudocodeLine(line: string): React.ReactNode {
  // Regex to tokenize:
  // - Structure/functions/methods: function, class, return, enqueue, dequeue, push, pop, visit, insert, decreaseKey, decreasePriority, extractMin
  // - Control flow: if, else, for, while, in, from, to
  // - Logic operators: and, or, not
  // - Primitives/Values: null, true, false, Infinity, infinity, numbers, and strings
  const regex = /(\bfunction\b|\bclass\b|\breturn\b|\bfor\b|\bfrom\b|\bto\b|\bwhile\b|\bin\b|\bif\b|\belse\b|\bnot\b|\band\b|\bor\b|\bnull\b|\btrue\b|\bfalse\b|\bInfinity\b|\binfinity\b|\benqueue\b|\bdequeue\b|\bpush\b|\bpop\b|\bvisit\b|\binsert\b|"[^"]*"|\d+)/g;

  const parts = line.split(regex);
  
  return parts.map((part, idx) => {
    // Structure & Functions -> Pink
    if (
      ["function", "class", "return", "enqueue", "dequeue", "push", "pop", "visit", "insert"].includes(
        part
      )
    ) {
      return (
        <span key={idx} className="text-pink-500 font-bold dark:text-pink-400">
          {part}
        </span>
      );
    }
    // Loops -> Purple
    if (["for", "from", "to", "while", "in"].includes(part)) {
      return (
        <span key={idx} className="text-violet-500 font-semibold dark:text-violet-400">
          {part}
        </span>
      );
    }
    // Conditionals & Operators -> Orange/Amber
    if (["if", "else", "not", "and", "or"].includes(part)) {
      return (
        <span key={idx} className="text-amber-500 font-medium dark:text-amber-400">
          {part}
        </span>
      );
    }
    // Boolean / Special Values -> Cyan
    if (["null", "true", "false", "Infinity", "infinity"].includes(part)) {
      return (
        <span key={idx} className="text-cyan-500 font-semibold dark:text-cyan-400">
          {part}
        </span>
      );
    }
    // Strings -> Green
    if (part.startsWith('"') && part.endsWith('"')) {
      return (
        <span key={idx} className="text-emerald-500 font-mono dark:text-emerald-400">
          {part}
        </span>
      );
    }
    // Numbers -> Teal
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-teal-500 font-mono dark:text-teal-400">
          {part}
        </span>
      );
    }
    // General code characters
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function PseudocodePanel({ className, pseudocode, currentLine, ...props }: PseudocodePanelProps) {
  const lines = React.useMemo(() => pseudocode.split("\n"), [pseudocode]);

  return (
    <Card className={cn("flex flex-col border border-border/80 shadow-xs", className)} {...props}>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Pseudocode Tracker</CardTitle>
        <CardDescription>Execution trace timeline</CardDescription>
      </CardHeader>
      
      <CardContent className="bg-muted/40 dark:bg-black/15 rounded-lg p-4 font-mono text-xs border border-border/40 flex flex-col gap-1 overflow-x-auto select-none leading-relaxed">
        {lines.map((lineText, idx) => {
          const lineNum = idx + 1;
          const isActive = lineNum === currentLine;

          return (
            <div
              key={idx}
              className={cn(
                "px-2.5 py-0.5 rounded transition-all duration-150 font-mono whitespace-pre flex items-center gap-2.5 relative border-l-2 border-transparent",
                isActive
                  ? "bg-primary/10 text-foreground border-l-primary font-bold dark:bg-primary/20 shadow-[inset_1px_0_0_0_rgba(59,130,246,0.2)]"
                  : "text-muted-foreground/80 hover:text-muted-foreground"
              )}
            >
              {/* Pulse light indicator */}
              {isActive ? (
                <span className="size-1.5 rounded-full bg-primary animate-pulse shrink-0 shadow-[0_0_8px_var(--glow-primary)]" />
              ) : (
                <span className="size-1.5 shrink-0" />
              )}
              
              <span className="text-[10px] text-muted-foreground/45 w-4 select-none text-right font-mono pr-1.5 border-r border-border/20">
                {lineNum}
              </span>
              
              <code className="font-mono text-xs">
                {highlightPseudocodeLine(lineText || " ")}
              </code>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export { PseudocodePanel };
