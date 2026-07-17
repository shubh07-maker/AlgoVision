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
  ArrowRight,
  BookOpen,
} from "lucide-react";

import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { ALGORITHM_REGISTRY } from "@/config/algorithms";

// Categories metadata
const CATEGORIES = [
  {
    slug: "sorting",
    title: "Sorting",
    icon: Grid,
    desc: "Reorganize arrays or lists into ascending or descending orders. Visualize element swaps and pivots.",
  },
  {
    slug: "searching",
    title: "Searching",
    icon: Activity,
    desc: "Scan and locate target items within arrays or matrices. Visualize binary splits and linear scans.",
  },
  {
    slug: "linked-list",
    title: "Linked List",
    icon: Layers,
    desc: "Traverse linear pointer nodes. Visualize reversals, loop detections, and item insertions.",
  },
  {
    slug: "stack",
    title: "Stack",
    icon: Database,
    desc: "LIFO queueing mechanics. Visualize parentheses balancing, execution stacks, and reversals.",
  },
  {
    slug: "queue",
    title: "Queue",
    icon: ArrowRightLeft,
    desc: "FIFO sequencing structures. Visualize queue operations, rings, circular indexing, and buffers.",
  },
  {
    slug: "tree",
    title: "Tree Structures",
    icon: Network,
    desc: "Hierarchical parent-child nodes. Visualize BST operations and inorder traversals.",
  },
  {
    slug: "graph",
    title: "Graph Algorithms",
    icon: GitFork,
    desc: "Network node pathways. Visualize traversal (BFS/DFS) and Dijkstra pathfinding paths.",
  },
  {
    slug: "dynamic-programming",
    title: "Dynamic Programming",
    icon: Cpu,
    desc: "Overlap subproblem optimization. Track tabulation matrices and recursive memoization.",
  },
  {
    slug: "greedy",
    title: "Greedy Algorithms",
    icon: Coins,
    desc: "Locally optimal choice steps. Visualize fractional loading and tree encoders.",
  },
  {
    slug: "backtracking",
    title: "Backtracking",
    icon: RefreshCw,
    desc: "Exhaustive state trial paths. Visualize N-Queens constraint solvers and Sudoku solves.",
  },
];

export default function VisualizerHubPage() {
  const router = useRouter();

  // Helper to count algorithms per category
  const getAlgoCount = (catSlug: string) => {
    return Object.values(ALGORITHM_REGISTRY).filter((a) => a.category === catSlug).length;
  };

  return (
    <div className="flex-1 flex flex-col pb-20">
      <PageHeader
        title="Algorithm Visualizer Hub"
        description="Choose a category below to explore individual step-by-step visualizations, Big-O profiles, and execution timelines."
        breadcrumbs={["Visualizer"]}
        pattern="grid"
      />

      <Container className="mt-10 flex flex-col gap-8">
        <SectionTitle
          title="Categories"
          description="Browse and choose from the available computational categories below."
          indicator
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const count = getAlgoCount(cat.slug);

            return (
              <Card
                key={cat.slug}
                className="group hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="bg-primary/10 text-primary border border-primary/10 flex size-9 items-center justify-center rounded-md">
                      <Icon className="size-4.5" />
                    </div>
                    <Badge variant={count > 0 ? "info" : "outline"} className="text-[10px] font-bold">
                      {count > 0 ? `${count} Loaded` : "Placeholder"}
                    </Badge>
                  </div>
                  <CardTitle className="text-base group-hover:text-primary transition-colors">
                    {cat.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 text-xs leading-relaxed mt-1">
                    {cat.desc}
                  </CardDescription>
                </CardHeader>

                <CardFooter className="pt-3 border-t border-border/40 mt-auto">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-xs hover:bg-accent gap-1 justify-between group/btn"
                    onClick={() => router.push(`/${cat.slug}`)}
                  >
                    <span className="flex items-center gap-1.5 text-muted-foreground group-hover:text-foreground">
                      <BookOpen className="size-3.5" />
                      <span>Explore</span>
                    </span>
                    <ArrowRight className="size-3.5 text-muted-foreground group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
