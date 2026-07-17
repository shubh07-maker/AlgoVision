"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function TreePage() {
  return (
    <CategoryDashboard
      categorySlug="tree"
      categoryTitle="Tree Structures"
      categoryDescription="Hierarchical collections of nodes connected by edges, typically starting with a root node."
    />
  );
}
