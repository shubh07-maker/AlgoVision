"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionTitle } from "@/components/ui/section-title";
import { AlgorithmCard } from "@/components/ui/algorithm-card";
import { ALGORITHM_REGISTRY } from "@/config/algorithms";

export interface CategoryDashboardProps {
  categorySlug: string;
  categoryTitle: string;
  categoryDescription: string;
}

function CategoryDashboard({
  categorySlug,
  categoryTitle,
  categoryDescription,
}: CategoryDashboardProps) {
  const router = useRouter();

  // Filter algorithms matching the category slug
  const algorithms = Object.values(ALGORITHM_REGISTRY).filter(
    (algo) => algo.category === categorySlug
  );

  return (
    <div className="flex-1 flex flex-col pb-20">
      <PageHeader
        title={categoryTitle}
        description={categoryDescription}
        breadcrumbs={["Algorithms", categoryTitle]}
        pattern="grid"
        actions={
          <Button variant="outline" size="sm" onClick={() => router.push("/")} className="gap-1.5">
            <ArrowLeft className="size-4" />
            <span>Back to Home</span>
          </Button>
        }
      />

      <Container className="mt-10 flex flex-col gap-10">
        <SectionTitle
          title={`Available Visualizations (${algorithms.length})`}
          description={`Select an algorithm from the ${categoryTitle.toLowerCase()} collection to load the visualizer workspace.`}
          indicator
        />

        {algorithms.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {algorithms.map((algo) => (
              <AlgorithmCard
                key={algo.key}
                title={algo.title}
                description={algo.description}
                category={algo.categoryTitle}
                timeComplexity={algo.timeComplexity}
                spaceComplexity={algo.spaceComplexity}
                difficulty={algo.difficulty}
                pseudocode={algo.pseudocode}
                status="idle"
                onVisualize={() => router.push(`/${categorySlug}/${algo.key}`)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-xl bg-card/20 text-center gap-3">
            <div className="bg-muted text-muted-foreground p-3 rounded-full">
              <BookOpen className="size-6" />
            </div>
            <h3 className="font-semibold text-base">No Visualizations Loaded Yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              We are cataloging algorithms for this category. Check back soon for sorting and pathfinding tools!
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}

export { CategoryDashboard };
