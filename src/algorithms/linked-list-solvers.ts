import { State, LinkedListNode } from "@/types/visualizer";

/**
 * Utility to convert a 1D numerical array to a sequential LinkedListNode structure.
 */
function createNodesList(arr: number[]): LinkedListNode[] {
  return arr.map((val, idx) => ({
    id: `node-${idx}`,
    value: val,
    nextId: idx < arr.length - 1 ? `node-${idx + 1}` : null,
  }));
}

/**
 * 1. Linked List Traversal Step Generator
 */
export function traverseLinkedList(initialArray: number[]): State[] {
  const steps: State[] = [];
  const nodes = createNodesList(initialArray);
  const n = nodes.length;

  if (n === 0) return [];

  const initialExplanation = "Initializing Traversal. Set curr pointer to head node.";

  // Step 1: Initialize curr = head
  steps.push({
    explanation: initialExplanation,
    line: 2,
    variables: { curr: "node-0", value: nodes[0].value },
    linkedList: {
      explanation: initialExplanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: "node-0",
      pointerLabels: { curr: "node-0" },
    },
  });

  let currId: string | null = "node-0";
  let visitedCount = 0;

  while (currId) {
    const nodeIndex = nodes.findIndex((node) => node.id === currId);
    if (nodeIndex === -1) break;

    const currentNode = nodes[nodeIndex];
    visitedCount++;

    const visitExplanation = `Visiting node value: ${currentNode.value}. Total visited nodes: ${visitedCount}.`;

    // Step 2: Visit node (Line 4: visit(curr.value))
    steps.push({
      explanation: visitExplanation,
      line: 4,
      variables: { curr: currId, value: currentNode.value, visitedCount },
      linkedList: {
        explanation: visitExplanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId,
        pointerLabels: { curr: currId },
      },
    });

    // Step 3: Advance pointer (Line 5: curr = curr.next)
    currId = currentNode.nextId;
    const advanceExplanation = currId
      ? `Advance curr pointer to next node: ${currId}.`
      : "Reached end of list. curr pointer is now NULL.";

    steps.push({
      explanation: advanceExplanation,
      line: 5,
      variables: { curr: currId || "null", visitedCount },
      linkedList: {
        explanation: advanceExplanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId || undefined,
        pointerLabels: currId ? { curr: currId } : { curr: "null" },
      },
    });
  }

  const completeExplanation = "Traversal complete. Visited all nodes sequentially.";

  // Traversal Complete
  steps.push({
    explanation: completeExplanation,
    line: 1,
    variables: { curr: "null", visitedCount },
    linkedList: {
      explanation: completeExplanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: undefined,
      pointerLabels: { curr: "null" },
    },
  });

  return steps;
}

/**
 * 2. Linked List Insertion Step Generator (Insert at middle position)
 */
export function insertLinkedList(initialArray: number[], insertValue: number = 50, position: number = 2): State[] {
  const steps: State[] = [];
  const nodes = createNodesList(initialArray);
  const n = nodes.length;

  if (n === 0) return [];

  // Step 1: Create new detached node (Line 2: newNode = Node(val))
  const newInsertedNode: LinkedListNode = {
    id: "node-new",
    value: insertValue,
    nextId: null,
  };
  const activeNodes = [...nodes, newInsertedNode];
  const step1Explanation = `Created new detached node with value ${insertValue}.`;

  steps.push({
    explanation: step1Explanation,
    line: 2,
    variables: { newNode: "node-new", val: insertValue, pos: position },
    linkedList: {
      explanation: step1Explanation,
      nodes: JSON.parse(JSON.stringify(activeNodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: "node-new",
      pointerLabels: { newNode: "node-new" },
    },
  });

  // Step 2: Traverse to position - 1
  let currId = "node-0";
  const step2Explanation = `Start search for insertion position. Set curr pointer to head node.`;

  steps.push({
    explanation: step2Explanation,
    line: 7,
    variables: { newNode: "node-new", curr: currId, pos: position },
    linkedList: {
      explanation: step2Explanation,
      nodes: JSON.parse(JSON.stringify(activeNodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: currId,
      pointerLabels: { newNode: "node-new", curr: currId },
    },
  });

  const limit = Math.min(position - 1, n - 1);
  for (let i = 0; i < limit; i++) {
    const nextId = nodes[i].nextId;
    if (nextId) {
      currId = nextId;
      const stepNExplanation = `Advance curr pointer to index ${i + 1}.`;
      steps.push({
        explanation: stepNExplanation,
        line: 8,
        variables: { newNode: "node-new", curr: currId, step: i + 1 },
        linkedList: {
          explanation: stepNExplanation,
          nodes: JSON.parse(JSON.stringify(activeNodes)),
          headId: "node-0",
          tailId: `node-${n - 1}`,
          activePointer: currId,
          pointerLabels: { newNode: "node-new", curr: currId },
        },
      });
    }
  }

  // Find predecessor node
  const predecessorNode = activeNodes.find((node) => node.id === currId)!;
  const successorId = predecessorNode.nextId;

  // Step 3: Set newNode.next = curr.next (Line 9: newNode.next = curr.next)
  newInsertedNode.nextId = successorId;
  const step3Explanation = `Set newNode's next pointer to curr's next node (${successorId || "NULL"}).`;

  steps.push({
    explanation: step3Explanation,
    line: 9,
    variables: { newNode: "node-new", curr: currId, successor: successorId || "null" },
    linkedList: {
      explanation: step3Explanation,
      nodes: JSON.parse(JSON.stringify(activeNodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: "node-new",
      pointerLabels: { newNode: "node-new", curr: currId },
    },
  });

  // Step 4: Set curr.next = newNode (Line 10: curr.next = newNode)
  predecessorNode.nextId = "node-new";
  const step4Explanation = `Link predecessor node next pointer to the new node. Node is now fully inserted!`;

  steps.push({
    explanation: step4Explanation,
    line: 10,
    variables: { newNode: "node-new", curr: currId },
    linkedList: {
      explanation: step4Explanation,
      nodes: JSON.parse(JSON.stringify(activeNodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: currId,
      pointerLabels: { newNode: "node-new", curr: currId },
    },
  });

  // Complete
  const stepCompleteExplanation = `Insertion complete. New list chain established.`;
  steps.push({
    explanation: stepCompleteExplanation,
    line: 11,
    variables: {},
    linkedList: {
      explanation: stepCompleteExplanation,
      nodes: JSON.parse(JSON.stringify(activeNodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: undefined,
      pointerLabels: {},
    },
  });

  return steps;
}

/**
 * 3. Linked List Deletion Step Generator (Delete from middle position)
 */
export function deleteLinkedList(initialArray: number[], position: number = 2): State[] {
  const steps: State[] = [];
  const nodes = createNodesList(initialArray);
  const n = nodes.length;

  if (n <= 1) return [];

  // Step 1: Initialize pointers curr and prev
  let currId = "node-0";
  let prevId: string | null = null;
  const step1Explanation = "Start deletion search. Initialize curr to head, prev to NULL.";

  steps.push({
    explanation: step1Explanation,
    line: 4,
    variables: { curr: currId, prev: "null", targetPos: position },
    linkedList: {
      explanation: step1Explanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: currId,
      pointerLabels: { curr: currId, prev: "null" },
    },
  });

  // Traverse to position
  const targetIndex = Math.min(position, n - 1);
  for (let i = 0; i < targetIndex; i++) {
    prevId = currId;
    const nextId = nodes.find((node) => node.id === currId)!.nextId;
    if (nextId) {
      currId = nextId;
      const stepNExplanation = `Advance pointers: prev moves to index ${i}, curr moves to index ${i + 1}.`;
      steps.push({
        explanation: stepNExplanation,
        line: 7,
        variables: { curr: currId, prev: prevId, step: i + 1 },
        linkedList: {
          explanation: stepNExplanation,
          nodes: JSON.parse(JSON.stringify(nodes)),
          headId: "node-0",
          tailId: `node-${n - 1}`,
          activePointer: currId,
          pointerLabels: { curr: currId, prev: prevId },
        },
      });
    }
  }

  // Predecessor and target node references
  const predecessor = nodes.find((node) => node.id === prevId)!;
  const targetNode = nodes.find((node) => node.id === currId)!;
  const successorId = targetNode.nextId;

  // Step 2: Bypass node (Line 8: prev.next = curr.next)
  predecessor.nextId = successorId;
  const step2Explanation = `Bypass node: set prev's next to curr's next node (${successorId || "NULL"}).`;

  steps.push({
    explanation: step2Explanation,
    line: 8,
    variables: { curr: currId, prev: prevId!, successor: successorId || "null" },
    linkedList: {
      explanation: step2Explanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: prevId || undefined,
      pointerLabels: { curr: currId, prev: prevId! },
    },
  });

  // Step 3: Remove curr (Line 9: return head)
  const remainingNodes = nodes.filter((node) => node.id !== currId);
  const step3Explanation = `Target node value ${targetNode.value} deleted and freed from memory.`;

  steps.push({
    explanation: step3Explanation,
    line: 9,
    variables: {},
    linkedList: {
      explanation: step3Explanation,
      nodes: JSON.parse(JSON.stringify(remainingNodes)),
      headId: "node-0",
      tailId: `node-${n - 2}`,
      activePointer: undefined,
      pointerLabels: {},
    },
  });

  return steps;
}

/**
 * 4. Linked List Reversal Step Generator
 */
export function reverseLinkedList(initialArray: number[]): State[] {
  const steps: State[] = [];
  const nodes = createNodesList(initialArray);
  const n = nodes.length;

  if (n === 0) return [];

  const step1Explanation = "Initialize pointers: prev = NULL, curr = head.";

  // Step 1: Initialize prev = null, curr = head
  steps.push({
    explanation: step1Explanation,
    line: 2,
    variables: { prev: "null", curr: "node-0", next: "null" },
    linkedList: {
      explanation: step1Explanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: "node-0",
      tailId: `node-${n - 1}`,
      activePointer: "node-0",
      pointerLabels: { prev: "null", curr: "node-0" },
    },
  });

  let prevId: string | null = null;
  let currId: string | null = "node-0";
  let iteration = 0;

  // Perform reversal in-place, recording visual frames
  while (currId) {
    iteration++;
    const currNode = nodes.find((node) => node.id === currId)!;
    const nextId = currNode.nextId;

    const step2Explanation = `[Pass ${iteration}] Store next node address: next = ${nextId || "NULL"}.`;

    // Step 2: Store next (Line 4: next_node = curr.next)
    steps.push({
      explanation: step2Explanation,
      line: 4,
      variables: { prev: prevId || "null", curr: currId, next: nextId || "null" },
      linkedList: {
        explanation: step2Explanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId,
        pointerLabels: {
          prev: prevId || "null",
          curr: currId,
          next: nextId || "null",
        },
      },
    });

    // Step 3: Reverse link (Line 5: curr.next = prev)
    currNode.nextId = prevId;
    const step3Explanation = `[Pass ${iteration}] Reverse link: set curr.next to prev (${prevId || "NULL"}).`;

    steps.push({
      explanation: step3Explanation,
      line: 5,
      variables: { prev: prevId || "null", curr: currId, next: nextId || "null" },
      linkedList: {
        explanation: step3Explanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId,
        pointerLabels: {
          prev: prevId || "null",
          curr: currId,
          next: nextId || "null",
        },
      },
    });

    // Step 4: prev = curr (Line 6: prev = curr)
    prevId = currId;
    const step4Explanation = `[Pass ${iteration}] Shift pointers: prev moves to curr (${prevId}).`;

    steps.push({
      explanation: step4Explanation,
      line: 6,
      variables: { prev: prevId, curr: currId, next: nextId || "null" },
      linkedList: {
        explanation: step4Explanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId,
        pointerLabels: {
          prev: prevId,
          curr: currId,
          next: nextId || "null",
        },
      },
    });

    // Step 5: curr = next (Line 7: curr = next_node)
    currId = nextId;
    const step5Explanation = currId
      ? `[Pass ${iteration}] Shift pointers: curr moves to next (${currId}).`
      : `[Pass ${iteration}] Shift pointers: curr moves to next (NULL).`;

    steps.push({
      explanation: step5Explanation,
      line: 7,
      variables: { prev: prevId, curr: currId || "null", next: nextId || "null" },
      linkedList: {
        explanation: step5Explanation,
        nodes: JSON.parse(JSON.stringify(nodes)),
        headId: "node-0",
        tailId: `node-${n - 1}`,
        activePointer: currId || undefined,
        pointerLabels: {
          prev: prevId,
          curr: currId || "null",
          next: nextId || "null",
        },
      },
    });
  }

  // Reversal Complete
  const stepCompleteExplanation = "Reversal complete! The list pointers are fully inverted.";
  steps.push({
    explanation: stepCompleteExplanation,
    line: 9,
    variables: { head: prevId || "null" },
    linkedList: {
      explanation: stepCompleteExplanation,
      nodes: JSON.parse(JSON.stringify(nodes)),
      headId: prevId, // The old tail is now the new head!
      tailId: "node-0",
      activePointer: undefined,
      pointerLabels: {},
    },
  });

  return steps;
}
