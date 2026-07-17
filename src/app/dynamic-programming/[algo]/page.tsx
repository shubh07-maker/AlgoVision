import { VisualizerWorkspace } from "@/components/layout/visualizer-workspace";

export default async function AlgoPage({
  params,
}: {
  params: Promise<{ algo: string }>;
}) {
  const { algo } = await params;
  return <VisualizerWorkspace algoKey={algo} categorySlug="dynamic-programming" />;
}
