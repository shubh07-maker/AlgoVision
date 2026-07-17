"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { State } from "@/types/visualizer";

export interface RendererProps extends React.HTMLAttributes<HTMLDivElement> {
  currentState: State;
  /** Custom canvas height (e.g. 'h-64') */
  heightClass?: string;
  currentIndex?: number;
  stepsCount?: number;
}

// Fixed mockup coordinates for graph nodes (percentage layout inside SVG viewport)
const GRAPH_NODES = [
  { id: "A", label: "A", x: 50, y: 15 },
  { id: "B", label: "B", x: 25, y: 45 },
  { id: "C", label: "C", x: 75, y: 45 },
  { id: "D", label: "D", x: 30, y: 80 },
  { id: "E", label: "E", x: 70, y: 80 },
];

const GRAPH_EDGES = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "C", weight: 1 },
  { from: "B", to: "D", weight: 5 },
  { from: "C", to: "E", weight: 3 },
  { from: "D", to: "E", weight: 2 },
];

function Renderer({
  className,
  currentState,
  heightClass = "h-72",
  currentIndex,
  stepsCount,
  ...props
}: RendererProps) {
  const progressPercent =
    currentIndex !== undefined && stepsCount !== undefined && stepsCount > 0
      ? Math.min(100, Math.max(0, ((currentIndex + 1) / stepsCount) * 100))
      : 0;

  // Unconditional React Hooks for graph dragging
  const [coords, setCoords] = React.useState<Record<string, { x: number; y: number }>>({
    A: { x: 50, y: 15 },
    B: { x: 25, y: 45 },
    C: { x: 75, y: 45 },
    D: { x: 30, y: 80 },
    E: { x: 70, y: 80 },
  });

  const [draggedNode, setDraggedNode] = React.useState<string | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Mouse drag handlers
  React.useEffect(() => {
    if (!draggedNode) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100));
      setCoords((prev) => ({ ...prev, [draggedNode]: { x, y } }));
    };

    const handleMouseUp = () => setDraggedNode(null);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [draggedNode]);

  // Touch drag handlers
  React.useEffect(() => {
    if (!draggedNode) return;

    const handleTouchMove = (e: TouchEvent) => {
      if (!containerRef.current || e.touches.length === 0) return;
      const rect = containerRef.current.getBoundingClientRect();
      const touch = e.touches[0];
      const x = Math.min(95, Math.max(5, ((touch.clientX - rect.left) / rect.width) * 100));
      const y = Math.min(95, Math.max(5, ((touch.clientY - rect.top) / rect.height) * 100));
      setCoords((prev) => ({ ...prev, [draggedNode]: { x, y } }));
    };

    const handleTouchEnd = () => setDraggedNode(null);

    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleTouchEnd);
    return () => {
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [draggedNode]);

  const handleMouseDown = (nodeId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setDraggedNode(nodeId);
  };

  const handleTouchStart = (nodeId: string) => () => {
    setDraggedNode(nodeId);
  };

  // 1. ARRAY RENDERER (Sorting / Searching / Lists)
  if (currentState.array && currentState.array.length > 0) {
    const arr = currentState.array;
    const compIndices = currentState.compare || [];
    const swapIndices = currentState.swap || [];
    const sortedIndices = currentState.sorted || [];

    return (
      <div
        className={cn(
          "flex items-end gap-0.5 sm:gap-1 w-full bg-black/5 dark:bg-black/20 rounded-lg p-6 border select-none relative overflow-hidden",
          heightClass,
          className
        )}
        {...props}
      >
        {/* Visual Progress Bar */}
        {currentIndex !== undefined && stepsCount !== undefined && (
          <div className="absolute top-0 left-0 w-full h-[3px] bg-border/20 z-20 overflow-hidden">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="h-full bg-primary shadow-[0_0_8px_var(--glow-primary)]"
            />
          </div>
        )}

        {/* Glow backdrop */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-64 glow-primary rounded-full opacity-[0.03] pointer-events-none" />

        {arr.map((val, idx) => {
          const isComparing = compIndices.includes(idx);
          const isSwapping = swapIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);

          return (
            <motion.div
              key={idx}
              layout
              style={{ height: `${val}%` }}
              className={cn(
                "flex-1 rounded-t-xs transition-colors duration-150 relative",
                isSwapping
                  ? "bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.6)]"
                  : isComparing
                  ? "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.6)]"
                  : isSorted
                  ? "bg-emerald-500 shadow-[0_0_12px_var(--glow-success)]"
                  : "bg-muted-foreground/20 hover:bg-muted-foreground/45"
              )}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            >
              {arr.length <= 25 && (
                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono font-semibold text-muted-foreground">
                  {val}
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    );
  }

  // 1.5. LINKED LIST RENDERER
  if (currentState.linkedList) {
    const listState = currentState.linkedList;
    const orderedNodes: typeof listState.nodes = [];
    const visited = new Set<string>();
    let currId = listState.headId;

    // Traverse the nodes in order starting from head
    while (currId && !visited.has(currId)) {
      visited.add(currId);
      const node = listState.nodes.find((n) => n.id === currId);
      if (node) {
        orderedNodes.push(node);
        currId = node.nextId;
      } else {
        break;
      }
    }

    // Capture detached/unlinked nodes (e.g. floating new node before insertion)
    listState.nodes.forEach((node) => {
      if (!visited.has(node.id)) {
        orderedNodes.push(node);
      }
    });

    return (
      <div
        className={cn(
          "w-full bg-black/5 dark:bg-black/20 rounded-lg p-6 border select-none relative overflow-hidden flex flex-wrap items-center justify-center gap-y-12 gap-x-4 min-h-[220px]",
          heightClass,
          className
        )}
        {...props}
      >
        {/* Visual Progress Bar */}
        {currentIndex !== undefined && stepsCount !== undefined && (
          <div className="absolute top-0 left-0 w-full h-[3px] bg-border/20 z-20 overflow-hidden">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="h-full bg-primary shadow-[0_0_8px_var(--glow-primary)]"
            />
          </div>
        )}

        {orderedNodes.map((node, index) => {
          // Collect labels pointing to this node
          const labels: string[] = [];
          if (listState.headId === node.id) labels.push("head");
          if (listState.tailId === node.id) labels.push("tail");
          if (listState.pointerLabels) {
            Object.entries(listState.pointerLabels).forEach(([lbl, nid]) => {
              if (nid === node.id && lbl !== "head" && lbl !== "tail") {
                labels.push(lbl);
              }
            });
          }

          const isActive = listState.activePointer === node.id;

          return (
            <motion.div
              key={node.id}
              layout
              className="flex items-center relative"
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {/* Floating Labels above node */}
              {labels.length > 0 && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex flex-col gap-1 items-center z-10 select-none pointer-events-none">
                  <div className="flex gap-1">
                    {labels.map((lbl) => (
                      <span
                        key={lbl}
                        className={cn(
                          "px-1.5 py-0.5 rounded-[3px] text-[9px] font-mono font-bold uppercase border",
                          lbl === "head"
                            ? "bg-blue-500/10 border-blue-500/20 text-blue-500"
                            : lbl === "tail"
                            ? "bg-amber-500/10 border-amber-500/20 text-amber-500"
                            : "bg-primary/10 border-primary/20 text-primary animate-pulse"
                        )}
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                  {/* Arrow pointing down to node */}
                  <span className="text-[10px] text-muted-foreground/60 leading-none">↓</span>
                </div>
              )}

              {/* Node container */}
              <div
                className={cn(
                  "flex items-stretch rounded-md border bg-card text-card-foreground shadow-sm font-mono overflow-hidden h-12 w-24 relative select-none",
                  isActive
                    ? "border-primary shadow-[0_0_15px_-3px_var(--glow-primary)] ring-1 ring-primary"
                    : "border-border"
                )}
              >
                {/* Value Section */}
                <div className="flex-1 flex items-center justify-center font-bold text-sm border-r border-border bg-muted/20">
                  {node.value}
                </div>
                {/* Pointer Sector */}
                <div className="w-8 flex items-center justify-center bg-card text-[9px] text-muted-foreground/60 font-semibold relative">
                  <span>next</span>
                  <span className="absolute bottom-1 right-1 text-[8px] opacity-35">ptr</span>
                </div>
              </div>

              {/* Arrow connector to next node */}
              {index < orderedNodes.length - 1 && node.nextId && (
                <div className="flex items-center gap-1 text-muted-foreground/50 px-1">
                  <span className="h-0.5 w-6 bg-border/80 relative flex items-center justify-end">
                    <span className="absolute -right-1 text-[8px] font-bold text-muted-foreground/70">▶</span>
                  </span>
                </div>
              )}

              {/* NULL ground indicator if tail or nextId is null */}
              {(!node.nextId || node.nextId === null) && (
                <div className="flex items-center pl-1 text-muted-foreground/45 font-mono text-[9px] font-semibold select-none">
                  <span className="h-px w-3 bg-border/50" />
                  <span className="border border-border/80 px-1 py-0.5 rounded bg-muted/40 font-mono text-[8px]">
                    NULL
                  </span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    );
  }

  // 1.7. TREE RENDERER
  if (currentState.tree) {
    const treeState = currentState.tree;
    const { nodes, rootId, activeNodeId = null, activeEdge = null, highlightedNodes = [] } = treeState;

    const coords: Record<string, { x: number; y: number }> = {};
    const edges: [string, string][] = [];

    // Helper to calculate coordinates hierarchically
    function computeCoords(nodeId: string | null, x: number, level: number, offset: number) {
      if (!nodeId || !nodes[nodeId]) return;
      coords[nodeId] = { x, y: level * 65 + 40 };

      const leftChild = nodes[nodeId].leftChildId;
      const rightChild = nodes[nodeId].rightChildId;

      if (leftChild && nodes[leftChild]) {
        edges.push([nodeId, leftChild]);
        computeCoords(leftChild, x - offset, level + 1, offset * 0.5);
      }
      if (rightChild && nodes[rightChild]) {
        edges.push([nodeId, rightChild]);
        computeCoords(rightChild, x + offset, level + 1, offset * 0.5);
      }
    }

    if (rootId) {
      computeCoords(rootId, 50, 0, 24);
    }

    return (
      <div
        className={cn(
          "w-full bg-black/5 dark:bg-black/20 rounded-lg p-6 border select-none relative min-h-[320px] overflow-hidden",
          heightClass,
          className
        )}
        {...props}
      >
        {/* Visual Progress Bar */}
        {currentIndex !== undefined && stepsCount !== undefined && (
          <div className="absolute top-0 left-0 w-full h-[3px] bg-border/20 z-20 overflow-hidden">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="h-full bg-primary shadow-[0_0_8px_var(--glow-primary)]"
            />
          </div>
        )}

        {/* SVG Edges Layer */}
        {rootId && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none text-muted-foreground/35 z-0">
            {edges.map(([from, to], idx) => {
              const fromPos = coords[from];
              const toPos = coords[to];
              if (!fromPos || !toPos) return null;

              const isEdgeActive =
                activeEdge &&
                ((activeEdge[0] === from && activeEdge[1] === to) ||
                  (activeEdge[0] === to && activeEdge[1] === from));

              return (
                <motion.line
                  key={idx}
                  x1={`${fromPos.x}%`}
                  y1={`${fromPos.y}px`}
                  x2={`${toPos.x}%`}
                  y2={`${toPos.y}px`}
                  stroke="currentColor"
                  strokeWidth={isEdgeActive ? 3 : 1.5}
                  className={cn(
                    isEdgeActive
                      ? "text-primary shadow-[0_0_8px_var(--glow-primary)] animate-pulse"
                      : "text-border/80"
                  )}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.3 }}
                />
              );
            })}
          </svg>
        )}

        {/* HTML Nodes Layer */}
        {Object.entries(coords).map(([nodeId, pos]) => {
          const node = nodes[nodeId];
          const isActive = activeNodeId === nodeId;
          const isHighlighted = highlightedNodes.includes(nodeId);

          return (
            <motion.div
              key={nodeId}
              layout
              style={{ left: `${pos.x}%`, top: `${pos.y}px` }}
              className={cn(
                "absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border bg-card flex items-center justify-center font-mono font-bold text-xs shadow-md transition-all duration-200 select-none z-10",
                isActive
                  ? "border-primary text-primary shadow-[0_0_15px_-3px_var(--glow-primary)] ring-1 ring-primary bg-primary/5"
                  : isHighlighted
                  ? "border-emerald-500 bg-emerald-500/10 text-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                  : "border-border text-foreground hover:bg-muted"
              )}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {node.value}
            </motion.div>
          );
        })}

        {/* Empty placeholder if no rootId */}
        {!rootId && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40 font-mono text-sm font-semibold">
            Empty Tree
          </div>
        )}
      </div>
    );
  }

  // 2. GRAPH RENDERER (Pathfinding / Trees / Traversals)
  if (currentState.graphState) {
    const { visitedNodes = [], activeNode = null, activeEdge = null, distances = {} } =
      currentState.graphState;



    return (
      <div
        ref={containerRef}
        className={cn(
          "w-full bg-black/5 dark:bg-black/20 rounded-lg border relative overflow-hidden touch-none select-none",
          heightClass,
          className
        )}
        {...props}
      >
        {/* Visual Progress Bar */}
        {currentIndex !== undefined && stepsCount !== undefined && (
          <div className="absolute top-0 left-0 w-full h-[3px] bg-border/20 z-20 overflow-hidden">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.1, ease: "easeOut" }}
              className="h-full bg-primary shadow-[0_0_8px_var(--glow-primary)]"
            />
          </div>
        )}
        {/* SVG Viewport */}
        <svg className="w-full h-full p-6" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Render Connections / Edges */}
          {GRAPH_EDGES.map((edge, idx) => {
            const nodeFrom = coords[edge.from];
            const nodeTo = coords[edge.to];
            if (!nodeFrom || !nodeTo) return null;
            
            // Determine if this edge is active / highlighted in the current step
            const isActiveEdge =
              activeEdge &&
              ((activeEdge[0] === edge.from && activeEdge[1] === edge.to) ||
                (activeEdge[0] === edge.to && activeEdge[1] === edge.from));

            const isTraversed =
              visitedNodes.includes(edge.from) && visitedNodes.includes(edge.to);

            return (
              <g key={idx}>
                <line
                  x1={nodeFrom.x}
                  y1={nodeFrom.y}
                  x2={nodeTo.x}
                  y2={nodeTo.y}
                  stroke={
                    isActiveEdge
                      ? "var(--primary)"
                      : isTraversed
                      ? "var(--color-chart-2)"
                      : "var(--border)"
                  }
                  strokeWidth={isActiveEdge ? 1.5 : isTraversed ? 1 : 0.5}
                  strokeDasharray={isActiveEdge ? "2,2" : undefined}
                  className={cn(isActiveEdge && "animate-[dash_2s_linear_infinite]")}
                />
                {/* Optional Weight badge */}
                <text
                  x={(nodeFrom.x + nodeTo.x) / 2}
                  y={(nodeFrom.y + nodeTo.y) / 2 - 2}
                  fill="var(--muted-foreground)"
                  fontSize="3px"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {edge.weight}
                </text>
              </g>
            );
          })}

          {/* Render Graph Node circles */}
          {GRAPH_NODES.map((node) => {
            const pos = coords[node.id] || { x: node.x, y: node.y };
            const isVisited = visitedNodes.includes(node.id);
            const isActive = activeNode === node.id;
            const dist = distances[node.id];

            return (
              <g
                key={node.id}
                onMouseDown={handleMouseDown(node.id)}
                onTouchStart={handleTouchStart(node.id)}
                className="cursor-grab active:cursor-grabbing"
              >
                {/* Node outer pulse ring */}
                {isActive && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={7}
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth={0.5}
                    className="animate-ping opacity-75 origin-center"
                    style={{ transformOrigin: `${pos.x}% ${pos.y}%` }}
                  />
                )}
                {/* Node fill circle */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={5}
                  fill={
                    isActive
                      ? "var(--primary)"
                      : isVisited
                      ? "var(--color-chart-2)"
                      : "var(--card)"
                  }
                  stroke={
                    isActive
                      ? "var(--primary)"
                      : isVisited
                      ? "var(--color-chart-2)"
                      : "var(--border)"
                  }
                  strokeWidth={0.75}
                  className="transition-all duration-300"
                />
                {/* Node label */}
                <text
                  x={pos.x}
                  y={pos.y + 1}
                  fill={
                    isActive || isVisited
                      ? "var(--primary-foreground)"
                      : "var(--foreground)"
                  }
                  fontSize="4.5px"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  {node.label}
                </text>
                {/* Distance telemetry label */}
                {dist !== undefined && (
                  <text
                    x={pos.x}
                    y={pos.y - 7}
                    fill="var(--color-chart-1)"
                    fontSize="3.5px"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    dist:{dist === Infinity ? "∞" : dist}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // 3. FALLBACK PLACEHOLDER
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed rounded-lg bg-card/25 text-center text-muted-foreground",
        heightClass,
        className
      )}
      {...props}
    >
      <span className="font-mono text-xs">No execution state loaded.</span>
    </div>
  );
}

export { Renderer };
