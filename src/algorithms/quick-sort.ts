import { State } from "@/types/visualizer";

/**
 * Quick Sort Algorithm Step Generator.
 * Executes quick sort on an array of numbers and returns the chronological
 * sequence of visual states for animation.
 *
 * @param initialArray The unsorted array of numbers
 * @returns An array of State steps tracking array, comparisons, swaps, variables, and explanations.
 */
export function quickSort(initialArray: number[]): State[] {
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
    explanation: "Initializing Quick Sort. We will recursively partition the array around a pivot.",
    line: 1,
    variables: { low: 0, high: n - 1, pivotIdx: "-", pivotVal: "-", i: "-", j: "-" }
  });

  const sortedIndices: Set<number> = new Set();

  function runQuickSort(low: number, high: number) {
    // Line 2: if low < high
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Checking partition range [${low}..${high}].`,
      line: 2,
      variables: { low, high, pivotIdx: "-", pivotVal: "-", i: "-", j: "-" }
    });

    if (low < high) {
      // Line 3: pi = partition(arr, low, high)
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: Array.from(sortedIndices),
        explanation: `Partitioning array around pivot. Range: [${low}..${high}].`,
        line: 3,
        variables: { low, high, pivotIdx: "-", pivotVal: "-", i: "-", j: "-" }
      });

      const pi = runPartition(low, high);

      // Line 4: quickSort(arr, low, pi - 1)
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: Array.from(sortedIndices),
        explanation: `Recursively sorting left partition [${low}..${pi - 1}].`,
        line: 4,
        variables: { low, high: pi - 1, pivotIdx: pi, pivotVal: arr[pi], i: "-", j: "-" }
      });
      runQuickSort(low, pi - 1);

      // Line 5: quickSort(arr, pi + 1, high)
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: Array.from(sortedIndices),
        explanation: `Recursively sorting right partition [${pi + 1}..${high}].`,
        line: 5,
        variables: { low: pi + 1, high, pivotIdx: pi, pivotVal: arr[pi], i: "-", j: "-" }
      });
      runQuickSort(pi + 1, high);
    } else {
      if (low >= 0 && low < n) {
        sortedIndices.add(low);
        steps.push({
          array: [...arr],
          compare: [],
          swap: [],
          sorted: Array.from(sortedIndices),
          explanation: `Single element at index ${low} is sorted.`,
          line: 2,
          variables: { low, high, pivotIdx: "-", pivotVal: "-", i: "-", j: "-" }
        });
      }
    }
  }

  function runPartition(low: number, high: number): number {
    // Line 8: pivot = arr[high]
    const pivotVal = arr[high];
    let i = low - 1;

    steps.push({
      array: [...arr],
      compare: [high],
      swap: [],
      sorted: Array.from(sortedIndices),
      explanation: `Chosen pivot value = ${pivotVal} at index ${high}. Initialize i = ${i}.`,
      line: 8,
      variables: { low, high, pivotIdx: high, pivotVal, i, j: "-" }
    });

    for (let j = low; j < high; j++) {
      // Line 10: for j from low to high - 1
      steps.push({
        array: [...arr],
        compare: [j, high],
        swap: [],
        sorted: Array.from(sortedIndices),
        explanation: `Comparing element arr[${j}] (${arr[j]}) with pivot (${pivotVal}).`,
        line: 11,
        variables: { low, high, pivotIdx: high, pivotVal, i, j }
      });

      if (arr[j] < pivotVal) {
        i++;
        // Swap arr[i] with arr[j] (Line 12: i++; swap(arr[i], arr[j]))
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;

        steps.push({
          array: [...arr],
          compare: [],
          swap: [i, j],
          sorted: Array.from(sortedIndices),
          explanation: `Since ${arr[i]} < ${pivotVal}, increment i to ${i} and swap arr[${i}] and arr[${j}].`,
          line: 12,
          variables: { low, high, pivotIdx: high, pivotVal, i, j }
        });
      }
    }

    // Place pivot in correct spot (Line 13: swap(arr[i + 1], arr[high]))
    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;

    const pivotDestination = i + 1;
    sortedIndices.add(pivotDestination);

    steps.push({
      array: [...arr],
      compare: [],
      swap: [pivotDestination, high],
      sorted: Array.from(sortedIndices),
      explanation: `Place pivot in its final position: swap index ${pivotDestination} (${arr[pivotDestination]}) and index ${high} (${arr[high]}).`,
      line: 13,
      variables: { low, high, pivotIdx: pivotDestination, pivotVal, i, j: "-" }
    });

    return pivotDestination;
  }

  runQuickSort(0, n - 1);

  // Complete sorted state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    explanation: "Quick Sort complete! Array is fully sorted.",
    line: 1,
    variables: { low: 0, high: n - 1, pivotIdx: "-", pivotVal: "-", i: "-", j: "-" }
  });

  return steps;
}
