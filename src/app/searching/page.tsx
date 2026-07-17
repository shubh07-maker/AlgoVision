"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function SearchingPage() {
  return (
    <CategoryDashboard
      categorySlug="searching"
      categoryTitle="Searching Algorithms"
      categoryDescription="Algorithms designed to retrieve information stored within some data structure."
    />
  );
}
