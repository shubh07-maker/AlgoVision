"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function GraphPage() {
  return (
    <CategoryDashboard
      categorySlug="graph"
      categoryTitle="Graph Algorithms"
      categoryDescription="Algorithms for traversing, searching, or finding shortest paths in networks of connected vertices."
    />
  );
}
