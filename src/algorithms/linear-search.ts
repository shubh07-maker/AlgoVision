import { State } from "@/types/visualizer";

/**
 * Linear Search Algorithm Step Generator.
 * Executes linear search on an array and returns the visual state trace sequence.
 *
 * @param arr The array to search
 * @param target The target value to find
 * @returns An array of State steps tracking array comparisons, variables, and explanations.
 */
export function linearSearch(arr: number[], target: number): State[] {
  const steps: State[] = [];
  const n = arr.length;

  if (n === 0) return [];

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [],
    explanation: `Initializing Linear Search. Scanning for target value ${target} sequentially.`,
    line: 1,
    variables: { i: 0, target, found: "false" }
  });

  let foundIndex = -1;

  for (let i = 0; i < n; i++) {
    const isMatch = arr[i] === target;

    // Check index (Line 2: for i from 0 to arr.length - 1)
    steps.push({
      array: [...arr],
      compare: [i],
      swap: [],
      sorted: [],
      explanation: `Checking element at index ${i} (${arr[i]}).`,
      line: 2,
      variables: { i, target, found: "false" }
    });

    // Comparison (Line 3: if arr[i] == target)
    steps.push({
      array: [...arr],
      compare: [i],
      swap: [],
      sorted: isMatch ? [i] : [],
      explanation: `Comparing arr[${i}] (${arr[i]}) with target ${target}. ${
        isMatch ? "Match found!" : "No match."
      }`,
      line: 3,
      variables: { i, target, found: isMatch ? "true" : "false" }
    });

    if (isMatch) {
      foundIndex = i;
      break;
    }
  }

  if (foundIndex !== -1) {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [foundIndex],
      explanation: `Linear Search complete. Target found at index ${foundIndex}.`,
      line: 4,
      variables: { i: foundIndex, target, found: "true" }
    });
  } else {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Linear Search complete. Target ${target} not found in the array.`,
      line: 5,
      variables: { i: n, target, found: "false" }
    });
  }

  return steps;
}
