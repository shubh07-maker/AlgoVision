import { State } from "@/types/visualizer";

/**
 * Binary Search Algorithm Step Generator.
 * Executes binary search on a sorted array and returns the chronological trace sequence.
 *
 * @param arr The sorted array to search
 * @param target The target value to find
 * @returns An array of State steps tracking array comparisons, variables, and explanations.
 */
export function binarySearch(arr: number[], target: number): State[] {
  const steps: State[] = [];
  const n = arr.length;

  if (n === 0) return [];

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [],
    explanation: `Initializing Binary Search. Range: [0..${n - 1}]. Target: ${target}.`,
    line: 1,
    variables: { low: 0, high: n - 1, mid: "-", target, found: "false" }
  });

  let low = 0;
  let high = n - 1;
  let foundIndex = -1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const midVal = arr[mid];

    // Loop check (Line 3: while low <= high)
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Checking search range bounds: low = ${low}, high = ${high}. Range is active.`,
      line: 3,
      variables: { low, high, mid: "-", target, found: "false" }
    });

    // Mid point calculation (Line 4: mid = floor((low + high) / 2))
    steps.push({
      array: [...arr],
      compare: [mid],
      swap: [],
      sorted: [],
      explanation: `Calculated midpoint mid = ${mid} (value = ${midVal}).`,
      line: 4,
      variables: { low, high, mid, target, found: "false" }
    });

    // Check equality (Line 5: if arr[mid] == target)
    steps.push({
      array: [...arr],
      compare: [mid],
      swap: [],
      sorted: midVal === target ? [mid] : [],
      explanation: `Comparing middle value ${midVal} with target ${target}.`,
      line: 5,
      variables: { low, high, mid, target, found: midVal === target ? "true" : "false" }
    });

    if (midVal === target) {
      foundIndex = mid;
      break;
    } else if (midVal < target) {
      // Shift low bounds (Line 7: low = mid + 1)
      low = mid + 1;
      steps.push({
        array: [...arr],
        compare: [mid],
        swap: [],
        sorted: [],
        explanation: `Since ${midVal} < ${target}, target lies in the right partition. Setting low = ${low}.`,
        line: 7,
        variables: { low, high, mid, target, found: "false" }
      });
    } else {
      // Shift high bounds (Line 9: high = mid - 1)
      high = mid - 1;
      steps.push({
        array: [...arr],
        compare: [mid],
        swap: [],
        sorted: [],
        explanation: `Since ${midVal} > ${target}, target lies in the left partition. Setting high = ${high}.`,
        line: 9,
        variables: { low, high, mid, target, found: "false" }
      });
    }
  }

  if (foundIndex !== -1) {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [foundIndex],
      explanation: `Binary Search complete. Target found at index ${foundIndex}.`,
      line: 6,
      variables: { low, high, mid: foundIndex, target, found: "true" }
    });
  } else {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Binary Search complete. Target ${target} was not found.`,
      line: 11,
      variables: { low, high, mid: "-", target, found: "false" }
    });
  }

  return steps;
}
