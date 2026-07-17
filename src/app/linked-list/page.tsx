"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function LinkedListPage() {
  return (
    <CategoryDashboard
      categorySlug="linked-list"
      categoryTitle="Linked List"
      categoryDescription="Linear collections of data elements whose order is not given by their physical placement in memory."
    />
  );
}
