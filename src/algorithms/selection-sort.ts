import { State } from "@/types/visualizer";

/**
 * Selection Sort Algorithm Step Generator.
 * Executes selection sort on an array of numbers and returns the chronological
 * sequence of visual states for animation.
 *
 * @param initialArray The unsorted array of numbers
 * @returns An array of State steps tracking array, comparisons, swaps, variables, and explanations.
 */
export function selectionSort(initialArray: number[]): State[] {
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
    explanation: "Initializing Selection Sort. We will split the array into sorted and unsorted regions, searching for the minimum.",
    line: 1,
    variables: { i: 0, minIndex: "-", j: "-" }
  });

  const sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    let minIndex = i;
    // Outer loop boundary trace (Line 2: for i from 0 to arr.length - 1)
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Outer loop iteration i = ${i}. Scanning for the minimum element starting at index ${i}.`,
      line: 2,
      variables: { i, minIndex, j: "-" }
    });

    // Assume current index is minimum (Line 3: minIndex = i)
    steps.push({
      array: [...arr],
      compare: [i],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Assume index ${i} (${arr[i]}) is the current minimum.`,
      line: 3,
      variables: { i, minIndex, j: "-" }
    });

    for (let j = i + 1; j < n; j++) {
      // Inner loop check (Line 4: for j from i + 1 to arr.length - 1)
      steps.push({
        array: [...arr],
        compare: [j],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Inner loop iteration j = ${j}. Checking if element at index ${j} is smaller than current minimum.`,
        line: 4,
        variables: { i, minIndex, j }
      });

      // Comparison check (Line 5: if arr[j] < arr[minIndex])
      steps.push({
        array: [...arr],
        compare: [j, minIndex],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Comparing arr[${j}] (${arr[j]}) with current minimum arr[${minIndex}] (${arr[minIndex]}).`,
        line: 5,
        variables: { i, minIndex, j }
      });

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
        // Updated minimum trace (Line 6: minIndex = j)
        steps.push({
          array: [...arr],
          compare: [j],
          swap: [],
          sorted: [...sortedIndices],
          explanation: `New minimum found! Update minIndex to index ${j} (${arr[j]}).`,
          line: 6,
          variables: { i, minIndex, j }
        });
      }
    }

    // Swap if needed (Line 7-8: if minIndex != i: swap(arr[i], arr[minIndex]))
    if (minIndex !== i) {
      const temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;

      steps.push({
        array: [...arr],
        compare: [],
        swap: [i, minIndex],
        sorted: [...sortedIndices],
        explanation: `Swapping element at index ${i} (${temp}) with minimum element at index ${minIndex} (${arr[i]}).`,
        line: 8,
        variables: { i, minIndex, j: "-" }
      });
    }

    sortedIndices.push(i);
    // End of iteration sorted trace
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Element at index ${i} (${arr[i]}) is now sorted in its final position.`,
      line: 2,
      variables: { i, minIndex, j: "-" }
    });
  }

  // Final sorted trace
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    explanation: "Selection Sort complete! Array is fully sorted.",
    line: 1,
    variables: { i: n, minIndex: "-", j: "-" }
  });

  return steps;
}
