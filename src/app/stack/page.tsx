"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function StackPage() {
  return (
    <CategoryDashboard
      categorySlug="stack"
      categoryTitle="Stack"
      categoryDescription="Last-In-First-Out (LIFO) data structures supporting push, pop, and top actions."
    />
  );
}
