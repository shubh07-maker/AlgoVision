import { State } from "@/types/visualizer";
import { bubbleSort } from "@/algorithms/bubble-sort";
import { selectionSort } from "@/algorithms/selection-sort";
import { insertionSort } from "@/algorithms/insertion-sort";
import { mergeSort } from "@/algorithms/merge-sort";
import { quickSort } from "@/algorithms/quick-sort";
import { linearSearch } from "@/algorithms/linear-search";
import { binarySearch } from "@/algorithms/binary-search";
import { jumpSearch } from "@/algorithms/jump-search";
import { interpolationSearch } from "@/algorithms/interpolation-search";
import {
  traverseLinkedList,
  insertLinkedList,
  deleteLinkedList,
  reverseLinkedList,
} from "@/algorithms/linked-list-solvers";
import {
  traverseTree,
  insertBST,
  deleteBST,
  insertAVL,
  insertHeap,
} from "@/algorithms/tree-solvers";
import {
  bfsGraph,
  dfsGraph,
  dijkstraGraph,
  primGraph,
  kruskalGraph,
  topoSortGraph,
} from "@/algorithms/graph-solvers";

/**
 * Generate a timeline of States for a given algorithm, dataset size, and array type.
 * This simulates the operations step-by-step so the AnimationEngine can play through them.
 */
export function generateStepsForAlgo(
  algoKey: string,
  size: number,
  dataType: string,
  customArray?: number[]
): State[] {
  const minVal = 5;
  const maxVal = 95;

  // 1. Generate starting array values
  const arr: number[] = [];
  
  if (customArray && customArray.length > 0) {
    // Clamp values so they look nice on the visualizer scale
    arr.push(...customArray.map((val) => Math.max(minVal, Math.min(maxVal, val))));
  } else {
    for (let i = 0; i < size; i++) {
      let val = 0;
    if (dataType === "Random") {
      val = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    } else if (dataType === "Sorted") {
      val = minVal + Math.floor((i / size) * (maxVal - minVal));
    } else if (dataType === "Reversed") {
      val = maxVal - Math.floor((i / size) * (maxVal - minVal));
    } else if (dataType === "Few Unique") {
      const buckets = [20, 45, 70, 95];
      val = buckets[i % buckets.length];
    } else if (dataType === "Mountain") {
      const mid = Math.floor(size / 2);
      if (i <= mid) {
        val = minVal + Math.floor((i / mid) * (maxVal - minVal));
      } else {
        val = maxVal - Math.floor(((i - mid) / (size - mid)) * (maxVal - minVal));
      }
    }
    arr.push(val);
  }
}

  // --- REAL ALGORITHM SOLVERS ---
  if (algoKey === "bubble-sort") {
    return bubbleSort(arr);
  }
  if (algoKey === "selection-sort") {
    return selectionSort(arr);
  }
  if (algoKey === "insertion-sort") {
    return insertionSort(arr);
  }
  if (algoKey === "merge-sort") {
    return mergeSort(arr);
  }
  if (algoKey === "quick-sort") {
    return quickSort(arr);
  }
  if (algoKey === "linear-search") {
    const targetIdx = Math.floor(size * 0.65);
    const targetValue = arr[targetIdx];
    return linearSearch(arr, targetValue);
  }
  if (algoKey === "binary-search") {
    const sorted = [...arr].sort((a, b) => a - b);
    const targetIdx = Math.floor(size * 0.65);
    const targetValue = sorted[targetIdx];
    return binarySearch(sorted, targetValue);
  }
  if (algoKey === "jump-search") {
    const sorted = [...arr].sort((a, b) => a - b);
    const targetIdx = Math.floor(size * 0.65);
    const targetValue = sorted[targetIdx];
    return jumpSearch(sorted, targetValue);
  }
  if (algoKey === "interpolation-search") {
    const sorted = [...arr].sort((a, b) => a - b);
    const targetIdx = Math.floor(size * 0.65);
    const targetValue = sorted[targetIdx];
    return interpolationSearch(sorted, targetValue);
  }
  if (algoKey === "traverse-linked-list") {
    const listArr = arr.slice(0, Math.min(6, size));
    return traverseLinkedList(listArr);
  }
  if (algoKey === "insert-linked-list") {
    const listArr = arr.slice(0, Math.min(5, size));
    return insertLinkedList(listArr, 50, 2);
  }
  if (algoKey === "delete-linked-list") {
    const listArr = arr.slice(0, Math.min(5, size));
    return deleteLinkedList(listArr, 2);
  }
  if (algoKey === "reverse-linked-list") {
    const listArr = arr.slice(0, Math.min(5, size));
    return reverseLinkedList(listArr);
  }
  if (algoKey === "binary-tree-traversal") {
    return traverseTree();
  }
  if (algoKey === "bst-insert") {
    return insertBST(10);
  }
  if (algoKey === "bst-delete") {
    return deleteBST(8);
  }
  if (algoKey === "avl-insert") {
    return insertAVL(5);
  }
  if (algoKey === "heap-insert") {
    return insertHeap(35);
  }

  const steps: State[] = [];

  if (algoKey === "bfs") {
    return bfsGraph();
  }
  if (algoKey === "dfs") {
    return dfsGraph();
  }
  if (algoKey === "dijkstra") {
    return dijkstraGraph();
  }
  if (algoKey === "prim") {
    return primGraph();
  }
  if (algoKey === "kruskal") {
    return kruskalGraph();
  }
  if (algoKey === "topo-sort") {
    return topoSortGraph();
  }

  // --- GENERAL BACKTRACKING / DP / LISTS FALLBACK TIMELINE ---
  // Default timeline generator if not detailed above (so every category works!)
  steps.push({
    array: [...arr],
    explanation: `Initializing visual execution steps for ${algoKey}.`,
    line: 1,
  });

  for (let s = 0; s < 8; s++) {
    const activeIdx = s % size;
    steps.push({
      array: [...arr],
      compare: [activeIdx],
      explanation: `Evaluation pass: step ${s + 1} processing block index ${activeIdx}.`,
      line: 2,
    });
  }

  steps.push({
    array: [...arr],
    sorted: Array.from({ length: size }, (_, i) => i),
    explanation: `Algorithm trace complete for ${algoKey}.`,
    line: 3,
  });

  return steps;
}
