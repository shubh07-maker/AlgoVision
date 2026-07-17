import { State } from "@/types/visualizer";

/**
 * Jump Search Algorithm Step Generator.
 * Executes jump search on a sorted array and returns the chronological trace sequence.
 *
 * @param arr The sorted array to search
 * @param target The target value to find
 * @returns An array of State steps tracking array comparisons, variables, and explanations.
 */
export function jumpSearch(arr: number[], target: number): State[] {
  const steps: State[] = [];
  const n = arr.length;

  if (n === 0) return [];

  const stepSize = Math.floor(Math.sqrt(n));

  // Step 1: Initial state
  steps.push({
    array: [...arr],
    compare: [],
    swap: [],
    sorted: [],
    explanation: `Initializing Jump Search. Step size = floor(sqrt(${n})) = ${stepSize}. Target: ${target}.`,
    line: 1,
    variables: { stepSize, prev: 0, currentStep: stepSize, target, found: "false" }
  });

  let prev = 0;
  let currentStep = stepSize;
  let foundIndex = -1;

  // Jump phase
  // Line 4: while arr[min(step, n) - 1] < target
  while (arr[Math.min(currentStep, n) - 1] < target) {
    const checkIdx = Math.min(currentStep, n) - 1;

    steps.push({
      array: [...arr],
      compare: [checkIdx],
      swap: [],
      sorted: [],
      explanation: `Jumping: checking block end at index ${checkIdx} (value = ${arr[checkIdx]}). Since ${arr[checkIdx]} < ${target}, we jump again.`,
      line: 4,
      variables: { stepSize, prev, currentStep, target, found: "false" }
    });

    prev = currentStep;
    currentStep += stepSize;

    if (prev >= n) {
      steps.push({
        array: [...arr],
        compare: [],
        swap: [],
        sorted: [],
        explanation: `Jump block index ${prev} exceeds array size ${n}. Target cannot be found.`,
        line: 6,
        variables: { stepSize, prev, currentStep, target, found: "false" }
      });
      break;
    }
  }

  // Linear search backward from prev
  if (prev < n) {
    const limit = Math.min(currentStep, n);
    
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Target lies in block range [${prev}..${limit - 1}]. Commencing backward linear scan.`,
      line: 7,
      variables: { stepSize, prev, currentStep, target, found: "false" }
    });

    let i = prev;
    // Line 7: while arr[prev] < target
    while (i < limit && arr[i] < target) {
      steps.push({
        array: [...arr],
        compare: [i],
        swap: [],
        sorted: [],
        explanation: `Scanning: checking element at index ${i} (${arr[i]}). Since ${arr[i]} < ${target}, moving forward.`,
        line: 7,
        variables: { stepSize, prev: i, currentStep: limit, target, found: "false" }
      });
      i++;
    }

    if (i < limit) {
      // Comparison at target check (Line 10: if arr[prev] == target)
      const isMatch = arr[i] === target;
      steps.push({
        array: [...arr],
        compare: [i],
        swap: [],
        sorted: isMatch ? [i] : [],
        explanation: `Comparing scanned index ${i} (${arr[i]}) with target ${target}.`,
        line: 10,
        variables: { stepSize, prev: i, currentStep: limit, target, found: isMatch ? "true" : "false" }
      });

      if (isMatch) {
        foundIndex = i;
      }
    }
  }

  if (foundIndex !== -1) {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [foundIndex],
      explanation: `Jump Search complete. Target found at index ${foundIndex}.`,
      line: 10,
      variables: { stepSize, prev: foundIndex, currentStep, target, found: "true" }
    });
  } else {
    steps.push({
      array: [...arr],
      compare: [],
      swap: [],
      sorted: [],
      explanation: `Jump Search complete. Target ${target} was not found in the array.`,
      line: 11,
      variables: { stepSize, prev, currentStep, target, found: "false" }
    });
  }

  return steps;
}
