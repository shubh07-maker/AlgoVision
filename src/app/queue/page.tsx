"use client";

import { CategoryDashboard } from "@/components/layout/category-dashboard";

export default function QueuePage() {
  return (
    <CategoryDashboard
      categorySlug="queue"
      categoryTitle="Queue"
      categoryDescription="First-In-First-Out (FIFO) data structures supporting enqueue and dequeue actions."
    />
  );
}
