"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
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
  Play,
  ArrowRight,
  ChevronRight,
  Terminal,
  Code,
  Shield,
  Zap,
  Quote,
  Star,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

// Categories registry
const CATEGORIES_DATA = [
  { slug: "sorting", title: "Sorting", icon: Grid, count: 4, desc: "Bubble, Insertion, Merge, Quick Sort." },
  { slug: "searching", title: "Searching", icon: Activity, count: 2, desc: "Linear & Binary search structures." },
  { slug: "linked-list", title: "Linked List", icon: Layers, count: 2, desc: "Traversals, cycle detection, reversals." },
  { slug: "stack", title: "Stack", icon: Database, count: 1, desc: "LIFO syntax parser operations." },
  { slug: "queue", title: "Queue", icon: ArrowRightLeft, count: 1, desc: "FIFO ring buffers and pipelines." },
  { slug: "tree", title: "Tree", icon: Network, count: 2, desc: "Binary tree traversals, BST balancing." },
  { slug: "graph", title: "Graph", icon: GitFork, count: 3, desc: "BFS, DFS, Dijkstra shortest paths." },
  { slug: "dynamic-programming", title: "Dynamic Programming", icon: Cpu, count: 2, desc: "Overlapping subproblems & grids." },
  { slug: "greedy", title: "Greedy", icon: Coins, count: 1, desc: "Locally optimal fractional load choices." },
  { slug: "backtracking", title: "Backtracking", icon: RefreshCw, count: 1, desc: "Exhaustive candidate constraint solvers." },
];

// Popular algorithms data
const POPULAR_ALGOS = [
  {
    key: "merge-sort",
    title: "Merge Sort",
    category: "Sorting",
    categorySlug: "sorting",
    time: "O(N log N)",
    space: "O(N)",
    desc: "Divide-and-conquer array division. Visually splits items recursively and merges them back in sorted order.",
  },
  {
    key: "dijkstra",
    title: "Dijkstra's Pathfinding",
    category: "Graph",
    categorySlug: "graph",
    time: "O((V+E) log V)",
    space: "O(V)",
    desc: "Shortest route finder in weighted graphs. Evaluates neighbor vertices prioritizing low cost edges.",
  },
  {
    key: "n-queens",
    title: "N-Queens Solver",
    category: "Backtracking",
    categorySlug: "backtracking",
    time: "O(N!)",
    space: "O(N²)",
    desc: "Places N queens on an N×N board such that none attack each other. Recursively backtracks on conflicts.",
  },
];

// Features data
const FEATURES_DATA = [
  {
    icon: Zap,
    title: "Real-time Telemetry",
    desc: "Monitor execution steps, clocks, comparisons, and write operations in a custom telemetry readout.",
  },
  {
    icon: Code,
    title: "Linked Pseudocode",
    desc: "Watch highlighted pseudocode lines execute synchronously with visual node changes.",
  },
  {
    icon: Terminal,
    title: "Instrument Controls",
    desc: "Step forwards, step backwards, randomize size parameters, and slide speed limits in real-time.",
  },
  {
    icon: Shield,
    title: "Zero Server Overhead",
    desc: "Simulate complex sorting arrays, recursive traversals, and DP grids 100% on the client side.",
  },
];

// Roadmap milestones
const ROADMAP_STEPS = [
  {
    step: "01",
    title: "Linear Collections",
    desc: "Understand stacks, queues, and linked lists pointer adjustments.",
    category: "linked-list",
  },
  {
    step: "02",
    title: "Binary Division",
    desc: "Master logarithmic binary search bounds and recursive Merge Sort.",
    category: "sorting",
  },
  {
    step: "03",
    title: "Relational Nodes",
    desc: "Traverse graphs and network matrices using BFS, DFS, and Dijkstra.",
    category: "graph",
  },
  {
    step: "04",
    title: "Exhaustive Branching",
    desc: "Map complex overlapping subproblems with DP grids and Backtracking queens.",
    category: "dynamic-programming",
  },
];

// Testimonials data
const TESTIMONIALS = [
  {
    name: "Dr. Sarah Jenkins",
    role: "Computer Science Professor",
    avatar: "SJ",
    quote: "AlgoVision transformed my lectures. Students can literally see Dijkstra relaxing edges in real-time, which builds intuitive understanding far quicker than static textbooks.",
  },
  {
    name: "Alex Rivera",
    role: "Software Engineering Student",
    avatar: "AR",
    quote: "The backtracking visualizations solved recursion for me. Being able to pause, step backward, and see exactly when a decision branch hits a conflict is a game-changer.",
  },
  {
    name: "Devon Chen",
    role: "Systems Architect",
    avatar: "DC",
    quote: "A masterclass in modern UI design. The Linear-style aesthetics and zero-overhead performance make it feel like a premium instrument panel rather than a simple playground.",
  },
];

export default function SaaSPage() {
  const router = useRouter();

  // Floating mockup bar animation state
  const [mockBars, setMockBars] = React.useState<number[]>([40, 75, 20, 95, 60, 30, 85, 50, 65, 45, 90, 15]);
  const [mockActive, setMockActive] = React.useState<number[]>([1, 4]);

  // Periodic mock animation for the hero card
  React.useEffect(() => {
    const timer = setInterval(() => {
      setMockBars((prev) => {
        const next = [...prev];
        // Randomly swap adjacent bars to simulate sorting
        const idx = Math.floor(Math.random() * (next.length - 1));
        const temp = next[idx];
        next[idx] = next[idx + 1];
        next[idx + 1] = temp;
        setMockActive([idx, idx + 1]);
        return next;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col overflow-x-hidden bg-background">
      
      {/* Background Grids & Ambient Glows */}
      <div className="bg-dot-pattern absolute inset-0 opacity-[0.25] dark:opacity-[0.1] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-[1200px] right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full filter blur-[100px] pointer-events-none" />

      {/* --- SECTION 1: HERO --- */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Hero Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            <div className="w-fit">
              <Badge variant="info" className="animate-glow border-primary/30 py-1 px-3">
                AlgoVision Platform v2.0
              </Badge>
            </div>
            
            <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl bg-clip-text text-foreground leading-[1.1] md:leading-[1.05]">
              Watch computation <br />
              <span className="bg-gradient-to-r from-primary via-blue-500 to-indigo-500 bg-clip-text text-transparent">
                happen in real time.
              </span>
            </h1>

            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              An interactive visualization dashboard built for watching algorithms think. Explore visual sorting arrays, pathfinding grids, tree nodes, and dynamic programming matrices.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Button size="lg" variant="glow" onClick={() => router.push("/visualizer")} className="gap-2">
                <span>Start Visualizing</span>
                <ChevronRight className="size-4" />
              </Button>
              <Button size="lg" variant="shimmer" onClick={() => router.push("/design-system")}>
                <span>Explore Design System</span>
              </Button>
            </div>
          </motion.div>

          {/* Hero Right Mockup Widget (Framer Motion auto-animating widget) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 relative w-full"
          >
            {/* Holographic light glow behind card */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-blue-500/10 to-indigo-500/10 rounded-2xl filter blur-xl opacity-70 animate-pulse-slow" />
            
            <Card className="relative border-border/80 bg-card/60 dark:bg-black/35 backdrop-blur-md shadow-2xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              
              <div className="border-b border-border/40 px-5 py-3.5 flex items-center justify-between font-mono text-[10px] text-muted-foreground shrink-0 select-none">
                <div className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>SIMULATING: ACTIVE_NODE</span>
                </div>
                <span>SPEED: 60Hz</span>
              </div>

              {/* Mock visualization bars */}
              <CardContent className="h-44 flex items-end gap-1.5 px-6 py-6 bg-black/5 dark:bg-black/25">
                {mockBars.map((val, idx) => {
                  const isActive = mockActive.includes(idx);
                  return (
                    <motion.div
                      key={idx}
                      layout
                      style={{ height: `${val}%` }}
                      className={cn(
                        "flex-1 rounded-t-sm transition-colors duration-300 relative",
                        isActive
                          ? "bg-primary shadow-[0_0_12px_var(--glow-primary)]"
                          : "bg-muted-foreground/20"
                      )}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    />
                  );
                })}
              </CardContent>

              <div className="border-t border-border/40 p-4 bg-muted/20 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <div className="flex items-center gap-3">
                  <span>SWAPS: <strong className="text-foreground">14</strong></span>
                  <span>TIME: <strong className="text-foreground">O(N log N)</strong></span>
                </div>
                <Badge variant="outline" className="text-[9px] font-bold">
                  Merge Sort
                </Badge>
              </div>
            </Card>
          </motion.div>

        </Container>
      </section>

      {/* --- SECTION 2: FEATURES --- */}
      <section className="py-20 md:py-28 border-y border-border/40 bg-card/15 relative">
        <Container className="space-y-16">
          <SectionTitle
            title="Engineered for Clarity"
            description="Our platform compiles visualization telemetry directly in the browser, providing a lag-free environment to watch code execute."
            indicator
            className="text-center max-w-3xl mx-auto"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES_DATA.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="h-full hover:border-primary/40 hover:shadow-xs transition-all duration-300 group">
                    <CardHeader className="pb-2">
                      <div className="bg-primary/10 text-primary border border-primary/10 flex size-10 items-center justify-center rounded-lg group-hover:scale-105 transition-transform duration-300">
                        <Icon className="size-5" />
                      </div>
                      <CardTitle className="text-base mt-4">{feat.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-xs leading-relaxed leading-relaxed">
                        {feat.desc}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* --- SECTION 3: CATEGORIES --- */}
      <section className="py-20 md:py-28">
        <Container className="space-y-16">
          <SectionTitle
            title="10 Core Modules"
            description="Instantly switch between algorithm domains. Each category dashboard displays specialized cards and time metrics."
            indicator
            className="text-center max-w-3xl mx-auto"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES_DATA.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <Card
                    onClick={() => router.push(`/${cat.slug}`)}
                    className="group cursor-pointer hover:border-primary/40 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full bg-card/40 dark:bg-black/10"
                  >
                    <CardHeader className="p-5 pb-3">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="text-muted-foreground group-hover:text-primary transition-colors">
                          <Icon className="size-5" />
                        </div>
                        <Badge variant="outline" className="text-[9px] font-bold">
                          {cat.count} Loaded
                        </Badge>
                      </div>
                      <CardTitle className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
                        {cat.title}
                      </CardTitle>
                      <CardDescription className="text-[10px] leading-normal line-clamp-3 mt-1.5">
                        {cat.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardFooter className="p-5 pt-0 mt-auto flex items-center justify-end text-[10px] font-semibold text-primary opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                      <span>Explore</span>
                      <ArrowRight className="size-3" />
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* --- SECTION 4: POPULAR ALGORITHMS --- */}
      <section className="py-20 md:py-28 border-t border-border/40 bg-muted/10">
        <Container className="space-y-16">
          <SectionTitle
            title="Popular Algorithms"
            description="Explore our most frequented visualizer modules immediately. View complexity data, step traces, and dynamic datasets."
            indicator
            className="text-center max-w-3xl mx-auto"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {POPULAR_ALGOS.map((algo, idx) => (
              <motion.div
                key={algo.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col h-full"
              >
                <Card className="group flex flex-col justify-between h-full hover:border-primary/45 transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-[9px] uppercase font-bold tracking-wider">
                        {algo.category}
                      </Badge>
                      <Badge variant="success" className="text-[9px]">
                        Popular
                      </Badge>
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {algo.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-xs leading-relaxed mt-1">
                      {algo.desc}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="pb-3 flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-2 border rounded-md p-2 bg-muted/40 font-mono text-[10px]">
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <span>Time:</span>
                        <strong className="text-foreground">{algo.time}</strong>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <span>Space:</span>
                        <strong className="text-foreground">{algo.space}</strong>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="pt-3 border-t border-border/40 mt-auto flex justify-end">
                    <Button
                      size="sm"
                      onClick={() => router.push(`/${algo.categorySlug}/${algo.key}`)}
                      className="text-xs gap-1.5 h-8 w-full sm:w-auto"
                    >
                      <Play className="size-3.5" fill="currentColor" />
                      <span>Visualize</span>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* --- SECTION 5: ROADMAP --- */}
      <section className="py-20 md:py-28 border-t border-border/40">
        <Container className="space-y-16">
          <SectionTitle
            title="Learning Roadmap"
            description="A structured path to master algorithms. Begin with simple pointers, advance through divisions, and solve deep networks."
            indicator
            className="text-center max-w-3xl mx-auto"
          />

          <div className="relative">
            {/* Connecting lines for roadmap (only visible on large screens) */}
            <div className="absolute top-[42px] left-[15%] right-[15%] h-0.5 bg-border/80 hidden lg:block -z-10" />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {ROADMAP_STEPS.map((step, idx) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="flex flex-col items-center text-center gap-4 group cursor-pointer"
                  onClick={() => router.push(`/${step.category}`)}
                >
                  <div className="size-14 rounded-full bg-background border-2 border-border group-hover:border-primary group-hover:shadow-[0_0_15px_-3px_var(--glow-primary)] flex items-center justify-center text-sm font-bold font-mono transition-all duration-300 relative">
                    {step.step}
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-semibold text-sm group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed max-w-xs mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* --- SECTION 6: STATISTICS --- */}
      <section className="py-16 md:py-24 border-y border-border/40 bg-card/20 relative">
        <Container className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
          {[
            { metric: "10+", label: "Data Structures" },
            { metric: "20+", label: "Algorithms Built" },
            { metric: "100%", label: "Client-Side Executed" },
            { metric: "0ms", label: "Server Latency" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="flex flex-col gap-1.5"
            >
              <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent font-mono">
                {stat.metric}
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </Container>
      </section>

      {/* --- SECTION 7: TESTIMONIALS --- */}
      <section className="py-20 md:py-28 bg-muted/5">
        <Container className="space-y-16">
          <SectionTitle
            title="Loved by Developers & Educators"
            description="Read how visual edge-relaxation, pointer logs, and custom shufflers help computer scientists learn algorithms."
            indicator
            className="text-center max-w-3xl mx-auto"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div
                key={test.name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card className="h-full flex flex-col justify-between bg-card/60 backdrop-blur-xs relative group hover:border-primary/20 transition-all duration-300">
                  <div className="absolute top-4 right-4 text-muted-foreground/20">
                    <Quote className="size-8" />
                  </div>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                      &quot;{test.quote}&quot;
                    </p>
                  </CardHeader>
                  <CardFooter className="pt-3 border-t border-border/40 mt-auto flex items-center gap-3">
                    <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs font-mono shrink-0">
                      {test.avatar}
                    </div>
                    <div className="flex flex-col items-start leading-none gap-0.5">
                      <span className="font-semibold text-xs text-foreground">{test.name}</span>
                      <span className="text-[10px] text-muted-foreground">{test.role}</span>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* --- SECTION 8: SaaS FOOTER --- */}
      <footer className="mt-auto border-t border-border bg-card/30 py-12 md:py-16 relative">
        <Container className="grid grid-cols-2 gap-8 md:grid-cols-6 mb-12">
          
          {/* Logo & Status */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-mono text-sm font-bold tracking-tight">
              <span className="bg-primary text-primary-foreground size-5 rounded flex items-center justify-center">V</span>
              <span>AlgoVision</span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              An interactive instrument panel for watching computation happen in real time. Crafted with TailwindCSS, Radix, and Framer Motion.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500 bg-emerald-500/5 border border-emerald-500/20 w-fit rounded-full px-3 py-1 mt-2">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span>SYSTEMS OPERATIONAL</span>
            </div>
          </div>

          {/* Links col 1 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">Algorithms</span>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li><Link href="/sorting" className="hover:text-primary transition-colors">Sorting</Link></li>
              <li><Link href="/searching" className="hover:text-primary transition-colors">Searching</Link></li>
              <li><Link href="/graph" className="hover:text-primary transition-colors">Graphs</Link></li>
              <li><Link href="/dynamic-programming" className="hover:text-primary transition-colors">Dynamic Programming</Link></li>
            </ul>
          </div>

          {/* Links col 2 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">Structures</span>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li><Link href="/linked-list" className="hover:text-primary transition-colors">Linked List</Link></li>
              <li><Link href="/stack" className="hover:text-primary transition-colors">Stack</Link></li>
              <li><Link href="/queue" className="hover:text-primary transition-colors">Queue</Link></li>
              <li><Link href="/tree" className="hover:text-primary transition-colors">Trees</Link></li>
            </ul>
          </div>

          {/* Links col 3 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">Resources</span>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li><Link href="/design-system" className="hover:text-primary transition-colors">Design System</Link></li>
              <li><Link href="/visualizer" className="hover:text-primary transition-colors">Visualizer Hub</Link></li>
              <li><Link href="https://nextjs.org" target="_blank" className="hover:text-primary transition-colors">Next.js</Link></li>
              <li><Link href="https://tailwindcss.com" target="_blank" className="hover:text-primary transition-colors">Tailwind CSS</Link></li>
            </ul>
          </div>

          {/* Links col 4 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground">Developer</span>
            <ul className="text-xs text-muted-foreground space-y-2">
              <li><Link href="https://github.com" target="_blank" className="hover:text-primary transition-colors">GitHub</Link></li>
              <li><Link href="/design-system" className="hover:text-primary transition-colors">Components</Link></li>
              <li><Link href="/about" className="hover:text-primary/60 cursor-not-allowed">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary/60 cursor-not-allowed">Contact</Link></li>
            </ul>
          </div>

        </Container>

        <div className="border-t border-border/40 pt-6">
          <Container className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-muted-foreground">
            <span>&copy; {new Date().getFullYear()} AlgoVision, Inc. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-foreground">Terms of Service</Link>
            </div>
          </Container>
        </div>
      </footer>

    </div>
  );
}
