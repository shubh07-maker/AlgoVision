import { State } from "@/types/visualizer";

/**
 * Bubble Sort Algorithm Step Generator.
 * Executes bubble sort on an array of numbers and returns the chronological
 * sequence of visual states for animation, keeping the solver 100% decoupled from React/UI.
 *
 * @param initialArray The unsorted array of numbers
 * @returns An array of State steps tracking array, comparisons, swaps, variables, and explanations.
 */
export function bubbleSort(initialArray: number[]): State[] {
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
    explanation: "Initializing Bubble Sort. We will scan adjacent elements and swap them if they are in the wrong order.",
    line: 1,
    variables: { i: 0, j: 0 }
  });

  const sortedIndices: number[] = [];

  for (let i = 0; i < n; i++) {
    // Outer loop boundary trace
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Outer loop iteration i = ${i}. Bubble pass starts.`,
      line: 2,
      variables: { i, j: 0 }
    });

    for (let j = 0; j < n - i - 1; j++) {
      // Inner loop boundary trace
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Inner loop iteration j = ${j}. Checking adjacent elements at indices ${j} and ${j + 1}.`,
        line: 3,
        variables: { i, j }
      });

      // Comparison step (Line 4: if arr[j] > arr[j + 1])
      steps.push({
        array: [...arr],
        compare: [j, j + 1],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Comparing arr[${j}] (${arr[j]}) and arr[${j + 1}] (${arr[j + 1]}).`,
        line: 4,
        variables: { i, j }
      });

      if (arr[j] > arr[j + 1]) {
        // Swap values
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        // Swap step (Line 5: swap(arr[j], arr[j + 1]))
        steps.push({
          array: [...arr],
          compare: [],
          swap: [j, j + 1],
          sorted: [...sortedIndices],
          explanation: `Since ${temp} > ${arr[j + 1]}, we swap them to bubble up the larger value.`,
          line: 5,
          variables: { i, j }
        });
      }
    }

    // At the end of each pass, the element at index n - i - 1 is sorted!
    const newlySortedIndex = n - i - 1;
    if (!sortedIndices.includes(newlySortedIndex)) {
      sortedIndices.unshift(newlySortedIndex);
    }
  }

  // Complete sorted state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    explanation: "Array is fully sorted! Bubble sort terminates.",
    line: 1,
    variables: { i: n, j: 0 }
  });

  return steps;
}
