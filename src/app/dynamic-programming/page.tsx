"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function DynamicProgrammingPage() {
  return (
    <CategoryDashboard
      categorySlug="dynamic-programming"
      categoryTitle="Dynamic Programming"
      categoryDescription="Solving complex optimization problems by breaking them down into simpler overlapping subproblems."
    />
  );
}
