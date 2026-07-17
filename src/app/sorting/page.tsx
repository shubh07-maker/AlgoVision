"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function SortingPage() {
  return (
    <CategoryDashboard
      categorySlug="sorting"
      categoryTitle="Sorting Algorithms"
      categoryDescription="Algorithms that rearrange elements of a list in a specific order (e.g. numerical or lexicographical)."
    />
  );
}
