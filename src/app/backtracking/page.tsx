"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function BacktrackingPage() {
  return (
    <CategoryDashboard
      categorySlug="backtracking"
      categoryTitle="Backtracking"
      categoryDescription="Systematically searching for solutions by trying candidates and abandoning them if they fail constraints."
    />
  );
}
