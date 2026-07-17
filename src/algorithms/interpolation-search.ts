import { State } from "@/types/visualizer";

/**
 * Interpolation Search Algorithm Step Generator.
 * Executes interpolation search on a sorted array and returns the chronological trace sequence.
 *
 * @param arr The sorted array to search
 * @param target The target value to find
 * @returns An array of State steps tracking array comparisons, variables, and explanations.
 */
export function interpolationSearch(arr: number[], target: number): State[] {
  const steps: State[] = [];
  const n = arr.length;

  if (n === 0) return [];

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [],
    explanation: `Initializing Interpolation Search. Range: [0..${n - 1}]. Target: ${target}.`,
    line: 1,
    variables: { low: 0, high: n - 1, pos: "-", target, found: "false" }
  });

  let low = 0;
  let high = n - 1;
  let foundIndex = -1;

  // Line 3: while low <= high and target >= arr[low] and target <= arr[high]
  while (low <= high && target >= arr[low] && target <= arr[high]) {
    // Range evaluation trace
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Evaluating bounds: low = ${low} (${arr[low]}), high = ${high} (${arr[high]}). Target lies within range.`,
      line: 3,
      variables: { low, high, pos: "-", target, found: "false" }
    });

    // Division edge-case prevention
    if (arr[high] === arr[low]) {
      if (arr[low] === target) {
        foundIndex = low;
      }
      break;
    }

    // Position estimation formula (Line 4: pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]))
    const pos = Math.floor(low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));

    if (pos < 0 || pos >= n) {
      break;
    }

    steps.push({
      array: [...arr],
      compare: [pos],
      swap: [],
      sorted: [],
      explanation: `Calculated estimated index pos = ${pos} (value = ${arr[pos]}).`,
      line: 4,
      variables: { low, high, pos, target, found: "false" }
    });

    // Check match (Line 5: if arr[pos] == target)
    steps.push({
      array: [...arr],
      compare: [pos],
      swap: [],
      sorted: arr[pos] === target ? [pos] : [],
      explanation: `Comparing estimated value ${arr[pos]} with target ${target}.`,
      line: 5,
      variables: { low, high, pos, target, found: arr[pos] === target ? "true" : "false" }
    });

    if (arr[pos] === target) {
      foundIndex = pos;
      break;
    } else if (arr[pos] < target) {
      // Shift low bound (Line 6: low = pos + 1)
      low = pos + 1;
      steps.push({
        array: [...arr],
        compare: [pos],
        swap: [],
        sorted: [],
        explanation: `Since ${arr[pos]} < ${target}, shift lower bound: setting low = ${low}.`,
        line: 6,
        variables: { low, high, pos, target, found: "false" }
      });
    } else {
      // Shift high bound (Line 7: else high = pos - 1)
      high = pos - 1;
      steps.push({
        array: [...arr],
        compare: [pos],
        swap: [],
        sorted: [],
        explanation: `Since ${arr[pos]} > ${target}, shift upper bound: setting high = ${high}.`,
        line: 7,
        variables: { low, high, pos, target, found: "false" }
      });
    }
  }

  if (foundIndex !== -1) {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [foundIndex],
      explanation: `Interpolation Search complete. Target found at index ${foundIndex}.`,
      line: 5,
      variables: { low, high, pos: foundIndex, target, found: "true" }
    });
  } else {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Interpolation Search complete. Target ${target} was not found in the array.`,
      line: 8,
      variables: { low, high, pos: "-", target, found: "false" }
    });
  }

  return steps;
}
