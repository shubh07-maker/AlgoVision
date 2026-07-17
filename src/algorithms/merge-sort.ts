import { State } from "@/types/visualizer";

/**
 * Merge Sort Algorithm Step Generator.
 * Executes merge sort on an array of numbers and returns the chronological
 * sequence of visual states for animation.
 *
 * @param initialArray The unsorted array of numbers
 * @returns An array of State steps tracking array, comparisons, swaps, variables, and explanations.
 */
export function mergeSort(initialArray: number[]): State[] {
  const steps: State[] = [];
  const arr = [...initialArray];
  const n = arr.length;

  if (n === 0) return [];

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [],
    explanation: "Initializing Merge Sort. We will recursively divide the array and merge sorted halves.",
    line: 1,
    variables: { left: 0, right: n - 1, mid: "-", i: "-", j: "-", k: "-" }
  });

  const sortedIndices: Set<number> = new Set();

  function runMergeSort(l: number, r: number) {
    if (l >= r) {
      return;
    }

    const mid = Math.floor((l + r) / 2);

    // Division trace step (Line 2: if left < right)
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Dividing range [${l}..${r}] at midpoint ${mid}.`,
      line: 2,
      variables: { left: l, right: r, mid, i: "-", j: "-", k: "-" }
    });

    // Left division call (Line 4: mergeSort(arr, left, mid))
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Recursively sorting left subproblem range [${l}..${mid}].`,
      line: 4,
      variables: { left: l, right: r, mid, i: "-", j: "-", k: "-" }
    });
    runMergeSort(l, mid);

    // Right division call (Line 5: mergeSort(arr, mid + 1, right))
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Recursively sorting right subproblem range [${mid + 1}..${r}].`,
      line: 5,
      variables: { left: l, right: r, mid, i: "-", j: "-", k: "-" }
    });
    runMergeSort(mid + 1, r);

    // Merge call (Line 6: merge(arr, left, mid, right))
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Merging sorted subproblems: left [${l}..${mid}] and right [${mid + 1}..${r}].`,
      line: 6,
      variables: { left: l, right: r, mid, i: "-", j: "-", k: "-" }
    });
    runMerge(l, mid, r);
  }

  function runMerge(l: number, mid: number, r: number) {
    // Copy elements to temp arrays L and R
    const L = arr.slice(l, mid + 1);
    const R = arr.slice(mid + 1, r + 1);

    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Copied ranges into temporary arrays: Left = [${L.join(", ")}], Right = [${R.join(", ")}].`,
      line: 9,
      variables: { left: l, right: r, mid, i: 0, j: 0, k: l }
    });

    let i = 0;
    let j = 0;
    let k = l;

    // While loop comparisons
    while (i < L.length && j < R.length) {
      const idxL = l + i;
      const idxR = mid + 1 + j;

      // Comparison step
      steps.push({
        array: [...arr],
        compare: [idxL, idxR],
        swap: [],
        sorted: Array.from(sortedIndices),
        explanation: `Comparing Left element ${L[i]} (index ${idxL}) with Right element ${R[j]} (index ${idxR}).`,
        line: 11,
        variables: { left: l, right: r, mid, i, j, k }
      });

      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
        // Copy back from left subarray step
        steps.push({
          array: [...arr],
          compare: [],
          swap: [k],
          sorted: Array.from(sortedIndices),
          explanation: `Since Left value ${L[i - 1]} <= Right value ${R[j]}, copy Left value to index ${k}.`,
          line: 12,
          variables: { left: l, right: r, mid, i, j, k }
        });
      } else {
        arr[k] = R[j];
        j++;
        // Copy back from right subarray step
        steps.push({
          array: [...arr],
          compare: [],
          swap: [k],
          sorted: Array.from(sortedIndices),
          explanation: `Since Left value ${L[i]} > Right value ${R[j - 1]}, copy Right value to index ${k}.`,
          line: 14,
          variables: { left: l, right: r, mid, i, j, k }
        });
      }
      k++;
    }

    // Copy remaining items of L
    while (i < L.length) {
      arr[k] = L[i];
      i++;
      steps.push({
        array: [...arr],
        compare: [],
        swap: [k],
        sorted: Array.from(sortedIndices),
        explanation: `Copy remaining element ${L[i - 1]} from Left subarray to index ${k}.`,
        line: 12,
        variables: { left: l, right: r, mid, i, j, k }
      });
      k++;
    }

    // Copy remaining items of R
    while (j < R.length) {
      arr[k] = R[j];
      j++;
      steps.push({
        array: [...arr],
        compare: [],
        swap: [k],
        sorted: Array.from(sortedIndices),
        explanation: `Copy remaining element ${R[j - 1]} from Right subarray to index ${k}.`,
        line: 14,
        variables: { left: l, right: r, mid, i, j, k }
      });
      k++;
    }

    // If we are at the top level merge (l === 0 && r === n - 1), mark elements as permanently sorted!
    if (l === 0 && r === n - 1) {
      for (let m = 0; m < n; m++) {
        sortedIndices.add(m);
      }
    }
  }

  runMergeSort(0, n - 1);

  // Final completely sorted state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    explanation: "Merge Sort complete! Array is fully sorted.",
    line: 1,
    variables: { left: 0, right: n - 1, mid: "-", i: "-", j: "-", k: "-" }
  });

  return steps;
}
