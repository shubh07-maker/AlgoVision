"use client";

import * as React from "react";
import {
  Code,
  Play,
  Info,
  Terminal,
  Grid,
  Activity,
  Box,
  Cpu,
  LineChart,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { PageHeader } from "@/components/ui/page-header";
import { ControlPanel } from "@/components/ui/control-panel";
import { AlgorithmCard } from "@/components/ui/algorithm-card";
import { Sidebar } from "@/components/ui/sidebar";

const MOCK_SIDEBAR_GROUPS = [
  {
    label: "Visualizers",
    items: [
      { title: "Sorting Algorithms", href: "/design-system#sorting", icon: Grid, badge: "5" },
      { title: "Graph Traversal", href: "/design-system#graphs", icon: Activity, shortcut: "G" },
      { title: "Pathfinding", href: "/design-system#path", icon: Box },
    ],
  },
  {
    label: "Analysis",
    items: [
      { title: "Complexity Matrix", href: "/design-system#complexity", icon: Cpu, shortcut: "C" },
      { title: "Performance Bench", href: "/design-system#bench", icon: LineChart },
    ],
  },
];

export default function DesignSystemPage() {
  // States for interactive components
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(50);
  const [size, setSize] = React.useState(40);
  const [dataType, setDataType] = React.useState("Random");
  
  // Algorithm Card states
  const [algoStatus, setAlgoStatus] = React.useState<"idle" | "running" | "completed">("idle");

  const handleGenerateData = () => {
    alert("New data set generated! Array size: " + size + " of type: " + dataType);
  };

  const toggleAlgoSimulation = () => {
    if (algoStatus === "idle") {
      setAlgoStatus("running");
      setTimeout(() => {
        setAlgoStatus("completed");
      }, 3000);
    } else {
      setAlgoStatus("idle");
    }
  };

  return (
    <div className="flex-1 flex flex-col pb-20">
      <PageHeader
        title="AlgoVision Design System"
        description="A beautiful collection of highly responsive, animated UI components crafted with Tailwind CSS v4, Radix, and Framer Motion, inspired by Vercel and Linear."
        breadcrumbs={["Components", "Design System"]}
        pattern="dots"
        actions={
          <Button variant="shimmer" size="sm" onClick={() => window.open("https://github.com", "_blank")}>
            <Code className="size-4" />
            <span>Repository</span>
          </Button>
        }
      />

      <Container className="mt-10 flex flex-col gap-12">
        {/* Layout Primitives Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Layout Primitives"
            description="Structural wrappers that control width padding, and visual hierarchy."
            indicator
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Container Component</CardTitle>
                <CardDescription>
                  Wraps layout sections with max widths (`sm`, `md`, `lg`, `xl`, `full`) and standard gutters.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="rounded border border-dashed border-border/80 p-3 bg-muted/20 text-xs font-mono">
                  {"<Container size=\"lg\"> ...content... </Container>"}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">SectionTitle Component</CardTitle>
                <CardDescription>
                  Title heading block with optional descriptive text, tag badges, and action buttons.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="rounded border border-dashed border-border/80 p-3 bg-muted/20 text-xs font-mono">
                  {"<SectionTitle title=\"Sorting\" indicator />"}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Buttons Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Buttons"
            description="Highly animated, clickable states including glossy Vercel shimmers and soft Linear glows."
            indicator
          />
          <Card>
            <CardContent className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="default">Default Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost Link</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link" className="px-0">Link Style</Button>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button variant="shimmer" className="gap-2">
                  <Terminal className="size-4" />
                  <span>Vercel Shimmer</span>
                </Button>
                <Button variant="glow">
                  <span>Linear Glow</span>
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small size</Button>
                <Button size="default">Default Size</Button>
                <Button size="lg">Large Size</Button>
                <Button size="icon" aria-label="Icon Button">
                  <Play className="size-4" fill="currentColor" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badges Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Status Badges"
            description="Decorative label tags featuring subtle background HSL glows and pulsing indicator nodes."
            indicator
          />
          <Card>
            <CardContent className="pt-6 flex flex-wrap items-center gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="outline" showDot>
                Pulsing Dot
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Loading Spinners Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Loading Indicators"
            description="Animated spinner animations for async visualizer calculations."
            indicator
          />
          <Card>
            <CardContent className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center gap-8">
                <div className="flex items-center gap-2">
                  <LoadingSpinner variant="default" size="sm" />
                  <span className="text-xs text-muted-foreground">Circular (sm)</span>
                </div>
                <div className="flex items-center gap-2">
                  <LoadingSpinner variant="default" />
                  <span className="text-xs text-muted-foreground">Circular (default)</span>
                </div>
                <div className="flex items-center gap-2">
                  <LoadingSpinner variant="default" size="lg" />
                  <span className="text-xs text-muted-foreground">Circular (lg)</span>
                </div>
                <div className="flex items-center gap-2">
                  <LoadingSpinner variant="dots" />
                  <span className="text-xs text-muted-foreground">Bouncing Dots</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">Oscilloscope Scanline Loader:</div>
                <LoadingSpinner variant="scanline" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sliders & Tooltips Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Sliders & Tooltips"
            description="Interactive sliders and popup context helper menus."
            indicator
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Custom Radix Slider</CardTitle>
                <CardDescription>
                  Styled with thin tracks and precise focus rings. Try dragging.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Slider
                    defaultValue={[40]}
                    max={100}
                    step={1}
                    aria-label="Example slider"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Tooltips</CardTitle>
                <CardDescription>
                  Radix-based tooltips with custom directions and arrow styling.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-4">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      Hover for Tooltip
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    This is a custom tooltip primitive.
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="cursor-pointer text-muted-foreground hover:text-foreground">
                      <Info className="size-5" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Additional parameter context!
                  </TooltipContent>
                </Tooltip>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar Showcase Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Collapsible Side Navigation"
            description="Side menus with smooth slide transitions and shortcut key representations."
            indicator
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-border/80 rounded-xl overflow-hidden h-[400px] bg-background md:col-span-2">
              {/* Embed Sidebar locally inside layout showcase */}
              <Sidebar
                groups={MOCK_SIDEBAR_GROUPS}
                footerContent={
                  <div className="flex flex-col gap-1 text-[10px] font-mono text-muted-foreground">
                    <span>STATUS: ONLINE</span>
                    <span>SHORTS: ESC to close</span>
                  </div>
                }
              />
            </div>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-base">Sidebar Attributes</CardTitle>
                <CardDescription>
                  Linear-inspired navigation component.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm space-y-3 leading-relaxed">
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  <li>Collapses down to a slim icon-only sidebar using Framer Motion.</li>
                  <li>Keyboard shortcut key indicators in badges.</li>
                  <li>Smooth active slide borders and tooltips when collapsed.</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Control Panel Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Visualizer Control Panel"
            description="The key instrument control bar to drive sorting or search speed, array sizing, and array shuffling."
            indicator
          />
          <ControlPanel
            isPlaying={isPlaying}
            onPlayToggle={() => setIsPlaying(!isPlaying)}
            speed={speed}
            onSpeedChange={setSpeed}
            size={size}
            onSizeChange={setSize}
            dataType={dataType}
            onDataTypeChange={setDataType}
            onGenerateNewData={handleGenerateData}
            onReset={() => {
              setIsPlaying(false);
              setSpeed(50);
              setSize(40);
              setDataType("Random");
            }}
          />
        </div>

        {/* Algorithm Card Section */}
        <div className="space-y-6">
          <SectionTitle
            title="Algorithm Card"
            description="Specially designed card grids showcasing algorithm characteristics, difficulties, complexity metrics, and codes."
            indicator
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AlgorithmCard
              title="Merge Sort"
              description="A divide-and-conquer algorithm that recursively splits arrays and merges back in order."
              category="Sorting"
              timeComplexity="O(N log N)"
              spaceComplexity="O(N)"
              difficulty="Medium"
              status={algoStatus}
              onVisualize={toggleAlgoSimulation}
              pseudocode={`function mergeSort(arr):
  if arr.length <= 1:
    return arr
  
  mid = floor(arr.length / 2)
  left = mergeSort(arr[0..mid])
  right = mergeSort(arr[mid..end])
  
  return merge(left, right)`}
            />

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <CardTitle className="text-base">Interactive Details</CardTitle>
                <CardDescription>
                  Try clicking actions on the Merge Sort card:
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <ol className="list-decimal pl-5 space-y-2">
                  <li>
                    Click <strong className="text-foreground">Code</strong> to toggle open the smooth sliding pseudocode view.
                  </li>
                  <li>
                    Click <strong className="text-foreground">Visualize</strong> to trigger the simulation status transition.
                  </li>
                  <li>
                    Observe HSL success glows, pulses, and animation changes based on state transitions.
                  </li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
