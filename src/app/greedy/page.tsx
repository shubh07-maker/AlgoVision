"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function GreedyPage() {
  return (
    <CategoryDashboard
      categorySlug="greedy"
      categoryTitle="Greedy Algorithms"
      categoryDescription="Making the locally optimal choice at each stage with the hope of finding a global optimum."
    />
  );
}
