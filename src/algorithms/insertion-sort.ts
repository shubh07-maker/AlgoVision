import { State } from "@/types/visualizer";

/**
 * Insertion Sort Algorithm Step Generator.
 * Executes insertion sort on an array of numbers and returns the chronological
 * sequence of visual states for animation.
 *
 * @param initialArray The unsorted array of numbers
 * @returns An array of State steps tracking array, comparisons, swaps, variables, and explanations.
 */
export function insertionSort(initialArray: number[]): State[] {
  const steps: State[] = [];
  const arr = [...initialArray];
  const n = arr.length;

  if (n === 0) return [];

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [0], // First element is considered sorted initially
    explanation: "Initializing Insertion Sort. We will build the sorted list one element at a time.",
    line: 1,
    variables: { i: 1, key: "-", j: "-", sortedCount: 1 }
  });

  const sortedIndices: number[] = [0];

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    // Outer loop iteration start (Line 2: for i from 1 to arr.length)
    steps.push({
      array: [...arr],
      compare: [i],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Outer loop iteration i = ${i}. Element to insert: ${key}.`,
      line: 2,
      variables: { i, key, j, sortedCount: sortedIndices.length }
    });

    // Record key and j parameters (Line 3: key = arr[i])
    steps.push({
      array: [...arr],
      compare: [i],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Store key = ${key} and initialize inner index j = ${j}.`,
      line: 3,
      variables: { i, key, j, sortedCount: sortedIndices.length }
    });

    while (j >= 0 && arr[j] > key) {
      // Comparison step (Line 5: while j >= 0 and arr[j] > key)
      steps.push({
        array: [...arr],
        compare: [j, j + 1],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Comparing element at index ${j} (${arr[j]}) with key (${key}). Since ${arr[j]} > ${key}, we shift it.`,
        line: 5,
        variables: { i, key, j, sortedCount: sortedIndices.length }
      });

      // Shift step (Line 6: arr[j + 1] = arr[j])
      arr[j + 1] = arr[j];
      steps.push({
        array: [...arr],
        compare: [],
        swap: [j, j + 1],
        sorted: [...sortedIndices],
        explanation: `Shifting element ${arr[j]} from index ${j} to ${j + 1}.`,
        line: 6,
        variables: { i, key, j, sortedCount: sortedIndices.length }
      });

      j = j - 1;
      // Decrement index step (Line 7: j = j - 1)
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Decrement inner index j to ${j}.`,
        line: 7,
        variables: { i, key, j, sortedCount: sortedIndices.length }
      });
    }

    // Compare element that doesn't trigger loop or terminates the loop
    if (j >= 0) {
      steps.push({
        array: [...arr],
        compare: [j, j + 1],
        swap: [],
        sorted: [...sortedIndices],
        explanation: `Comparing element at index ${j} (${arr[j]}) with key (${key}). Since ${arr[j]} <= ${key}, shift loop terminates.`,
        line: 5,
        variables: { i, key, j, sortedCount: sortedIndices.length }
      });
    }

    // Insert key at destination (Line 8: arr[j + 1] = key)
    arr[j + 1] = key;
    steps.push({
      array: [...arr],
      compare: [],
      swap: [j + 1],
      sorted: [...sortedIndices],
      explanation: `Inserting key (${key}) at target index ${j + 1}.`,
      line: 8,
      variables: { i, key, j: j + 1, sortedCount: sortedIndices.length }
    });

    // Update sortedIndices mapping
    for (let k = 0; k <= i; k++) {
      if (!sortedIndices.includes(k)) {
        sortedIndices.push(k);
      }
    }

    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [...sortedIndices],
      explanation: `Elements up to index ${i} are now sorted relative to each other.`,
      line: 2,
      variables: { i, key, j: j + 1, sortedCount: sortedIndices.length }
    });
  }

  // Final sorted trace
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: Array.from({ length: n }, (_, idx) => idx),
    explanation: "Insertion Sort complete! Array is fully sorted.",
    line: 1,
    variables: { i: n, key: "-", j: "-" }
  });

  return steps;
}
