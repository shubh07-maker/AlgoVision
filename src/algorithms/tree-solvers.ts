import { State, TreeNode } from "@/types/visualizer";

/**
 * Utility to clone tree nodes record to prevent mutating state history.
 */
function cloneNodes(nodes: Record<string, TreeNode>): Record<string, TreeNode> {
  return JSON.parse(JSON.stringify(nodes));
}

/**
 * 1. Binary Tree Inorder Traversal Step Generator
 */
export function traverseTree(): State[] {
  const steps: State[] = [];
  
  // Construct static balanced tree nodes:
  //         15
  //       /    \
  //      8      25
  //     / \    /  \
  //    4  11  20  30
  const nodes: Record<string, TreeNode> = {
    "15": { id: "15", value: 15, leftChildId: "8", rightChildId: "25" },
    "8": { id: "8", value: 8, leftChildId: "4", rightChildId: "11" },
    "25": { id: "25", value: 25, leftChildId: "20", rightChildId: "30" },
    "4": { id: "4", value: 4, leftChildId: null, rightChildId: null },
    "11": { id: "11", value: 11, leftChildId: null, rightChildId: null },
    "20": { id: "20", value: 20, leftChildId: null, rightChildId: null },
    "30": { id: "30", value: 30, leftChildId: null, rightChildId: null },
  };

  const initialExplanation = "Initializing Binary Tree Traversal. Start at root node 15.";
  steps.push({
    explanation: initialExplanation,
    line: 1,
    variables: { currentNode: "15", traversal: "" },
    tree: {
      explanation: initialExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "15",
      highlightedNodes: [],
    },
  });

  const visitOrder = ["4", "8", "11", "15", "20", "25", "30"];
  const visited: string[] = [];

  // Simulate recursive traversal states sequentially
  visitOrder.forEach((nodeId) => {
    const val = nodes[nodeId].value;
    
    // Step A: Move to node
    const activeExplanation = `Traversing to node ${val}.`;
    steps.push({
      explanation: activeExplanation,
      line: 3,
      variables: { currentNode: nodeId, traversal: visited.map(n => nodes[n].value).join(", ") },
      tree: {
        explanation: activeExplanation,
        nodes: cloneNodes(nodes),
        rootId: "15",
        activeNodeId: nodeId,
        highlightedNodes: [...visited],
      },
    });

    // Step B: Visit node
    visited.push(nodeId);
    const visitExplanation = `Visiting node ${val}. Added to inorder traversal.`;
    steps.push({
      explanation: visitExplanation,
      line: 4,
      variables: { currentNode: nodeId, traversal: visited.map(n => nodes[n].value).join(", ") },
      tree: {
        explanation: visitExplanation,
        nodes: cloneNodes(nodes),
        rootId: "15",
        activeNodeId: nodeId,
        highlightedNodes: [...visited],
      },
    });
  });

  const completeExplanation = `Traversal complete. Final Inorder path: ${visited.map(n => nodes[n].value).join(", ")}`;
  steps.push({
    explanation: completeExplanation,
    line: 5,
    variables: { currentNode: "null", traversal: visited.map(n => nodes[n].value).join(", ") },
    tree: {
      explanation: completeExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: undefined,
      highlightedNodes: [...visited],
    },
  });

  return steps;
}

/**
 * 2. BST Insertion Step Generator
 */
export function insertBST(insertValue: number = 10): State[] {
  const steps: State[] = [];
  
  // Starting tree:
  //         15
  //       /    \
  //      8      25
  //     / \
  //    4  12
  const nodes: Record<string, TreeNode> = {
    "15": { id: "15", value: 15, leftChildId: "8", rightChildId: "25" },
    "8": { id: "8", value: 8, leftChildId: "4", rightChildId: "12" },
    "25": { id: "25", value: 25, leftChildId: null, rightChildId: null },
    "4": { id: "4", value: 4, leftChildId: null, rightChildId: null },
    "12": { id: "12", value: 12, leftChildId: null, rightChildId: null },
  };

  const initialExplanation = `Initializing BST Insertion. Inserting value ${insertValue}.`;
  steps.push({
    explanation: initialExplanation,
    line: 1,
    variables: { insertValue, current: "15" },
    tree: {
      explanation: initialExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "15",
    },
  });

  // Step 1: Compare 10 with 15 -> Go Left
  const step1Explanation = `Since ${insertValue} < 15, we traverse left branch to node 8.`;
  steps.push({
    explanation: step1Explanation,
    line: 4,
    variables: { insertValue, current: "8" },
    tree: {
      explanation: step1Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "8",
      activeEdge: ["15", "8"],
    },
  });

  // Step 2: Compare 10 with 8 -> Go Right
  const step2Explanation = `Since ${insertValue} > 8, we traverse right branch to node 12.`;
  steps.push({
    explanation: step2Explanation,
    line: 6,
    variables: { insertValue, current: "12" },
    tree: {
      explanation: step2Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "12",
      activeEdge: ["8", "12"],
    },
  });

  // Step 3: Compare 10 with 12 -> Go Left (leftChild is null, so insert)
  const step3Explanation = `Since ${insertValue} < 12, and left child is empty, we insert node ${insertValue} here.`;
  steps.push({
    explanation: step3Explanation,
    line: 4,
    variables: { insertValue, current: "12" },
    tree: {
      explanation: step3Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "12",
    },
  });

  // Create new node
  nodes["10"] = { id: "10", value: 10, leftChildId: null, rightChildId: null };
  nodes["12"].leftChildId = "10";

  const successExplanation = `Node ${insertValue} successfully inserted as left child of node 12.`;
  steps.push({
    explanation: successExplanation,
    line: 3,
    variables: { insertValue, current: "10" },
    tree: {
      explanation: successExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "10",
      activeEdge: ["12", "10"],
    },
  });

  return steps;
}

/**
 * 3. BST Deletion Step Generator
 */
export function deleteBST(deleteValue: number = 8): State[] {
  const steps: State[] = [];
  
  // Starting tree:
  //         15
  //       /    \
  //      8      25
  //     / \
  //    4  11
  const nodes: Record<string, TreeNode> = {
    "15": { id: "15", value: 15, leftChildId: "8", rightChildId: "25" },
    "8": { id: "8", value: 8, leftChildId: "4", rightChildId: "11" },
    "25": { id: "25", value: 25, leftChildId: null, rightChildId: null },
    "4": { id: "4", value: 4, leftChildId: null, rightChildId: null },
    "11": { id: "11", value: 11, leftChildId: null, rightChildId: null },
  };

  const initialExplanation = `Initializing BST Deletion. Searching for node ${deleteValue}.`;
  steps.push({
    explanation: initialExplanation,
    line: 1,
    variables: { deleteValue, current: "15" },
    tree: {
      explanation: initialExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "15",
    },
  });

  // Step 1: Compare 8 with 15 -> Go Left
  const step1Explanation = `Since ${deleteValue} < 15, go left to node 8.`;
  steps.push({
    explanation: step1Explanation,
    line: 3,
    variables: { deleteValue, current: "8" },
    tree: {
      explanation: step1Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "8",
      activeEdge: ["15", "8"],
    },
  });

  // Target found. Node 8 has two children: left=4, right=11.
  // We must find its inorder successor (minimum in right subtree), which is 11.
  const step2Explanation = `Node 8 found. Since it has two children, find its inorder successor (minimum of right subtree).`;
  steps.push({
    explanation: step2Explanation,
    line: 8,
    variables: { deleteValue, successor: "11" },
    tree: {
      explanation: step2Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "11",
      activeEdge: ["8", "11"],
    },
  });

  // Replace value
  const step3Explanation = "Copy successor value (11) to the target node.";
  nodes["8"].value = 11;
  steps.push({
    explanation: step3Explanation,
    line: 9,
    variables: { deleteValue, successor: "11" },
    tree: {
      explanation: step3Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "8",
    },
  });

  // Delete old successor leaf
  const step4Explanation = "Delete successor node 11 from the leaf position.";
  nodes["8"].rightChildId = null;
  delete nodes["11"];

  steps.push({
    explanation: step4Explanation,
    line: 10,
    variables: { deleteValue },
    tree: {
      explanation: step4Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "8",
    },
  });

  return steps;
}

/**
 * 4. AVL Tree Insertion & Rotations Step Generator (Left-Left / Right Rotation case)
 */
export function insertAVL(insertValue: number = 5): State[] {
  const steps: State[] = [];
  
  // AVL initial state (Balanced BST):
  //       15
  //      /  \
  //     8    25
  const nodes: Record<string, TreeNode> = {
    "15": { id: "15", value: 15, leftChildId: "8", rightChildId: "25" },
    "8": { id: "8", value: 8, leftChildId: null, rightChildId: null },
    "25": { id: "25", value: 25, leftChildId: null, rightChildId: null },
  };

  const initialExplanation = `Initializing AVL Insertion. Inserting ${insertValue}.`;
  steps.push({
    explanation: initialExplanation,
    line: 1,
    variables: { insertValue, action: "Inserting node" },
    tree: {
      explanation: initialExplanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "15",
    },
  });

  // Go Left to 8
  const step1Explanation = `Since ${insertValue} < 15, go left to 8.`;
  steps.push({
    explanation: step1Explanation,
    line: 2,
    variables: { insertValue, current: "8" },
    tree: {
      explanation: step1Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "8",
      activeEdge: ["15", "8"],
    },
  });

  // Insert 5
  nodes["5"] = { id: "5", value: 5, leftChildId: null, rightChildId: null };
  nodes["8"].leftChildId = "5";

  const step2Explanation = `Inserted node 5. Balance factors must be verified.`;
  steps.push({
    explanation: step2Explanation,
    line: 3,
    variables: { insertValue, current: "5" },
    tree: {
      explanation: step2Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "5",
      activeEdge: ["8", "5"],
    },
  });

  // Check heights:
  // Node 5 height: 0
  // Node 8 height: 1 (left=5, right=null) -> balance = 1
  // Node 15 height: 2 (left=8, right=25) -> left height=2, right height=1 -> balance = 2 (Unbalanced!)
  const step3Explanation = "Verify balance at Node 15. Balance factor = Height(Left) - Height(Right) = 2 - 1 = 2 (Unbalanced!). LL case.";
  steps.push({
    explanation: step3Explanation,
    line: 4,
    variables: { balanceFactor: 2, unbalanceNode: "15" },
    tree: {
      explanation: step3Explanation,
      nodes: cloneNodes(nodes),
      rootId: "15",
      activeNodeId: "15",
    },
  });

  // Perform Right Rotation around 15:
  // 8 becomes new root.
  // 15 becomes right child of 8.
  // 25 remains right child of 15.
  // 5 remains left child of 8.
  const step4Explanation = "Perform Right Rotation around node 15 to restore balance.";
  const rotatedNodes: Record<string, TreeNode> = {
    "8": { id: "8", value: 8, leftChildId: "5", rightChildId: "15" },
    "15": { id: "15", value: 15, leftChildId: null, rightChildId: "25" },
    "25": { id: "25", value: 25, leftChildId: null, rightChildId: null },
    "5": { id: "5", value: 5, leftChildId: null, rightChildId: null },
  };

  steps.push({
    explanation: step4Explanation,
    line: 5,
    variables: { action: "Right Rotation", rootNode: "8" },
    tree: {
      explanation: step4Explanation,
      nodes: cloneNodes(rotatedNodes),
      rootId: "8",
      activeNodeId: "8",
    },
  });

  return steps;
}

/**
 * 5. Max Heap Insertion & Heapify Step Generator
 */
export function insertHeap(insertValue: number = 35): State[] {
  const steps: State[] = [];
  
  // Starting Max Heap representing array: [30, 20, 25, 10, 15]
  // Node relationships:
  //       30 (0)
  //      /    \
  //   20 (1)  25 (2)
  //   /   \
  // 10(3) 15(4)
  const nodes: Record<string, TreeNode> = {
    "0": { id: "0", value: 30, leftChildId: "1", rightChildId: "2" },
    "1": { id: "1", value: 20, leftChildId: "3", rightChildId: "4" },
    "2": { id: "2", value: 25, leftChildId: null, rightChildId: null },
    "3": { id: "3", value: 10, leftChildId: null, rightChildId: null },
    "4": { id: "4", value: 15, leftChildId: null, rightChildId: null },
  };

  const initialExplanation = `Initializing Heap Insertion. Inserting value ${insertValue} at index 5.`;
  steps.push({
    explanation: initialExplanation,
    line: 1,
    variables: { insertValue, array: "[30, 20, 25, 10, 15]" },
    tree: {
      explanation: initialExplanation,
      nodes: cloneNodes(nodes),
      rootId: "0",
      activeNodeId: "0",
    },
  });

  // Step 1: Insert at index 5 (left child of index 2 which is node 25)
  nodes["5"] = { id: "5", value: insertValue, leftChildId: null, rightChildId: null };
  nodes["2"].leftChildId = "5";

  const step1Explanation = `Insert node ${insertValue} at bottom-left position to preserve complete tree property.`;
  steps.push({
    explanation: step1Explanation,
    line: 2,
    variables: { insertValue, array: `[30, 20, 25, 10, 15, ${insertValue}]` },
    tree: {
      explanation: step1Explanation,
      nodes: cloneNodes(nodes),
      rootId: "0",
      activeNodeId: "5",
      activeEdge: ["2", "5"],
    },
  });

  // Step 2: Compare 35 with parent 25 (node 2) -> Swap!
  const step2Explanation = `Compare index 5 (${insertValue}) with parent index 2 (25). Since ${insertValue} > 25, swap!`;
  steps.push({
    explanation: step2Explanation,
    line: 4,
    variables: { compare: `${insertValue} vs 25`, status: "Unbalanced" },
    tree: {
      explanation: step2Explanation,
      nodes: cloneNodes(nodes),
      rootId: "0",
      activeNodeId: "5",
      activeEdge: ["2", "5"],
    },
  });

  // Perform swap
  nodes["5"].value = 25;
  nodes["2"].value = insertValue;

  const swap1Explanation = `Swapped 35 and 25. Now compare index 2 (35) with parent index 0 (30).`;
  steps.push({
    explanation: swap1Explanation,
    line: 5,
    variables: { compare: "35 vs 30" },
    tree: {
      explanation: swap1Explanation,
      nodes: cloneNodes(nodes),
      rootId: "0",
      activeNodeId: "2",
      activeEdge: ["0", "2"],
    },
  });

  // Swap 35 with root 30
  nodes["2"].value = 30;
  nodes["0"].value = insertValue;

  const swap2Explanation = `Since 35 > 30, swap again. Target reached root position. Max Heap restored!`;
  steps.push({
    explanation: swap2Explanation,
    line: 5,
    variables: { array: "[35, 20, 30, 10, 15, 25]" },
    tree: {
      explanation: swap2Explanation,
      nodes: cloneNodes(nodes),
      rootId: "0",
      activeNodeId: "0",
    },
  });

  return steps;
}
