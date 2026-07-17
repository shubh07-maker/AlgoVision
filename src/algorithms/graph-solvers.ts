import { State, GraphNode, GraphEdge } from "@/types/visualizer";

// Standard nodes and edges matching visualizer defaults
const NODES: GraphNode[] = [
  { id: "A", label: "A" },
  { id: "B", label: "B" },
  { id: "C", label: "C" },
  { id: "D", label: "D" },
  { id: "E", label: "E" },
];

const EDGES: GraphEdge[] = [
  { from: "A", to: "B", weight: 4 },
  { from: "A", to: "C", weight: 2 },
  { from: "B", to: "C", weight: 1 },
  { from: "B", to: "D", weight: 5 },
  { from: "C", to: "E", weight: 3 },
  { from: "D", to: "E", weight: 2 },
];

/**
 * 1. Breadth First Search (BFS)
 */
export function bfsGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initializing BFS. Queue contains starting node A.",
    line: 1,
    variables: { queue: "[A]", visited: "A" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A"],
      activeNode: "A",
    },
  });

  // Step 2: Visit A neighbors
  steps.push({
    explanation: "Explore neighbors of A. Add B and C to Queue and mark them as visited.",
    line: 3,
    variables: { queue: "[B, C]", visited: "A, B, C" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C"],
      activeNode: "A",
      activeEdge: ["A", "B"],
    },
  });

  // Step 3: Dequeue B
  steps.push({
    explanation: "Dequeue B. Explore neighbors of B (C is visited, D is unvisited). Add D to Queue.",
    line: 4,
    variables: { queue: "[C, D]", visited: "A, B, C, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D"],
      activeNode: "B",
      activeEdge: ["B", "D"],
    },
  });

  // Step 4: Dequeue C
  steps.push({
    explanation: "Dequeue C. Explore neighbors of C (B is visited, E is unvisited). Add E to Queue.",
    line: 4,
    variables: { queue: "[D, E]", visited: "A, B, C, D, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeNode: "C",
      activeEdge: ["C", "E"],
    },
  });

  // Step 5: Dequeue D
  steps.push({
    explanation: "Dequeue D. All neighbors of D are already visited.",
    line: 4,
    variables: { queue: "[E]", visited: "A, B, C, D, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeNode: "D",
    },
  });

  // Step 6: Dequeue E
  steps.push({
    explanation: "Dequeue E. All neighbors of E are visited. BFS Traversal complete.",
    line: 5,
    variables: { queue: "[]", visited: "A, B, C, D, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeNode: "E",
    },
  });

  return steps;
}

/**
 * 2. Depth First Search (DFS)
 */
export function dfsGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initializing DFS. Stack contains starting node A.",
    line: 1,
    variables: { stack: "[A]", visited: "A" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A"],
      activeNode: "A",
    },
  });

  // Step 2: Visit C (depth path)
  steps.push({
    explanation: "Traverse to node C. Push C to Stack and mark it visited.",
    line: 3,
    variables: { stack: "[A, C]", visited: "A, C" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C"],
      activeNode: "C",
      activeEdge: ["A", "C"],
    },
  });

  // Step 3: Visit E
  steps.push({
    explanation: "Traverse to node E. Push E to Stack and mark it visited.",
    line: 3,
    variables: { stack: "[A, C, E]", visited: "A, C, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E"],
      activeNode: "E",
      activeEdge: ["C", "E"],
    },
  });

  // Step 4: Visit D
  steps.push({
    explanation: "Traverse to node D. Push D to Stack and mark it visited.",
    line: 3,
    variables: { stack: "[A, C, E, D]", visited: "A, C, E, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D"],
      activeNode: "D",
      activeEdge: ["E", "D"],
    },
  });

  // Step 5: Visit B
  steps.push({
    explanation: "Traverse to node B. Push B to Stack and mark it visited.",
    line: 3,
    variables: { stack: "[A, C, E, D, B]", visited: "A, C, E, D, B" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D", "B"],
      activeNode: "B",
      activeEdge: ["D", "B"],
    },
  });

  // Step 6: Backtrack
  steps.push({
    explanation: "Pop B, D, E, C, A. All reachable nodes are explored. DFS complete.",
    line: 4,
    variables: { stack: "[]", visited: "A, B, C, D, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeNode: "A",
    },
  });

  return steps;
}

/**
 * 3. Dijkstra's Shortest Path
 */
export function dijkstraGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initialize Dijkstra. Set distance to A = 0, others = Infinity.",
    line: 1,
    variables: { pq: "[A(0)]", visited: "" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: [],
      activeNode: "A",
      distances: { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity },
    },
  });

  // Step 2: Relax from A
  steps.push({
    explanation: "Extract min node A. Relax neighbors: B becomes 4, C becomes 2.",
    line: 3,
    variables: { pq: "[C(2), B(4)]", visited: "A" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A"],
      activeNode: "A",
      activeEdge: ["A", "C"],
      distances: { A: 0, B: 4, C: 2, D: Infinity, E: Infinity },
    },
  });

  // Step 3: Extract C
  steps.push({
    explanation: "Extract min node C. Relax neighbors: B (alt 2+1=3 < 4, update to 3!), E becomes 5.",
    line: 3,
    variables: { pq: "[B(3), E(5)]", visited: "A, C" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C"],
      activeNode: "C",
      activeEdge: ["C", "B"],
      distances: { A: 0, B: 3, C: 2, D: Infinity, E: 5 },
    },
  });

  // Step 4: Extract B
  steps.push({
    explanation: "Extract min node B. Relax neighbors: D becomes 8 (3+5).",
    line: 3,
    variables: { pq: "[E(5), D(8)]", visited: "A, C, B" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B"],
      activeNode: "B",
      activeEdge: ["B", "D"],
      distances: { A: 0, B: 3, C: 2, D: 8, E: 5 },
    },
  });

  // Step 5: Extract E
  steps.push({
    explanation: "Extract min node E. Relax neighbors: D (alt 5+2=7 < 8, update to 7!).",
    line: 3,
    variables: { pq: "[D(7)]", visited: "A, C, B, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B", "E"],
      activeNode: "E",
      activeEdge: ["E", "D"],
      distances: { A: 0, B: 3, C: 2, D: 7, E: 5 },
    },
  });

  // Step 6: Complete
  steps.push({
    explanation: "Extract D. Shortest paths found! Shortest path to D is 7 (A -> C -> E -> D).",
    line: 5,
    variables: { pq: "[]", visited: "A, C, B, E, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B", "E", "D"],
      activeNode: "D",
      distances: { A: 0, B: 3, C: 2, D: 7, E: 5 },
    },
  });

  return steps;
}

/**
 * 4. Prim's Minimum Spanning Tree
 */
export function primGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initialize Prim's. Select starting node A. Set keys of neighbors.",
    line: 1,
    variables: { mst: "[]", nextCheapest: "C (weight 2)" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A"],
      activeNode: "A",
    },
  });

  // Step 2: Add C
  steps.push({
    explanation: "Add C to MST. Cheapest outgoing connection is now (C, B) with weight 1.",
    line: 3,
    variables: { mst: "[A-C]", nextCheapest: "B (weight 1)" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C"],
      activeNode: "C",
      activeEdge: ["C", "B"],
    },
  });

  // Step 3: Add B
  steps.push({
    explanation: "Add B to MST. Cheapest outgoing connection is now (C, E) with weight 3.",
    line: 3,
    variables: { mst: "[A-C, C-B]", nextCheapest: "E (weight 3)" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B"],
      activeNode: "B",
      activeEdge: ["C", "E"],
    },
  });

  // Step 4: Add E
  steps.push({
    explanation: "Add E to MST. Cheapest outgoing connection is (E, D) with weight 2.",
    line: 3,
    variables: { mst: "[A-C, C-B, C-E]", nextCheapest: "D (weight 2)" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B", "E"],
      activeNode: "E",
      activeEdge: ["E", "D"],
    },
  });

  // Step 5: Complete
  steps.push({
    explanation: "Add D to MST. All nodes connected. MST constructed successfully!",
    line: 4,
    variables: { mst: "[A-C, C-B, C-E, E-D]", totalWeight: 8 },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "B", "E", "D"],
      activeNode: "D",
    },
  });

  return steps;
}

/**
 * 5. Kruskal's Minimum Spanning Tree
 */
export function kruskalGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initialize Kruskal's. Sort edges by weight: (B-C:1), (A-C:2), (D-E:2), (C-E:3), (A-B:4), (B-D:5).",
    line: 1,
    variables: { edgeList: "Sorted", added: "[]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: [],
    },
  });

  // Step 2: Add B-C
  steps.push({
    explanation: "Process edge B-C (weight 1). No cycle formed. Add to MST.",
    line: 3,
    variables: { currentEdge: "B-C", added: "[B-C]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["B", "C"],
      activeEdge: ["B", "C"],
    },
  });

  // Step 3: Add A-C
  steps.push({
    explanation: "Process edge A-C (weight 2). No cycle formed. Add to MST.",
    line: 3,
    variables: { currentEdge: "A-C", added: "[B-C, A-C]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C"],
      activeEdge: ["A", "C"],
    },
  });

  // Step 4: Add D-E
  steps.push({
    explanation: "Process edge D-E (weight 2). No cycle formed. Add to MST.",
    line: 3,
    variables: { currentEdge: "D-E", added: "[B-C, A-C, D-E]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeEdge: ["D", "E"],
    },
  });

  // Step 5: Add C-E
  steps.push({
    explanation: "Process edge C-E (weight 3). No cycle formed. Add to MST.",
    line: 3,
    variables: { currentEdge: "C-E", added: "[B-C, A-C, D-E, C-E]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
      activeEdge: ["C", "E"],
    },
  });

  // Step 6: Complete
  steps.push({
    explanation: "Kruskal complete. Edge A-B and B-D would form cycles, so they are discarded. MST constructed!",
    line: 5,
    variables: { added: "[B-C, A-C, D-E, C-E]", totalWeight: 8 },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "B", "C", "D", "E"],
    },
  });

  return steps;
}

/**
 * 6. Topological Sort
 */
export function topoSortGraph(): State[] {
  const steps: State[] = [];

  // Step 1: Initial state
  steps.push({
    explanation: "Initialize Topological Sort on Directed Acyclic Graph (DAG). Start DFS from A.",
    line: 1,
    variables: { stack: "[]", visited: "" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: [],
      activeNode: "A",
    },
  });

  // Step 2: DFS C
  steps.push({
    explanation: "Traverse C from A.",
    line: 3,
    variables: { stack: "[]", visited: "A, C" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C"],
      activeNode: "C",
      activeEdge: ["A", "C"],
    },
  });

  // Step 3: DFS E
  steps.push({
    explanation: "Traverse E from C.",
    line: 3,
    variables: { stack: "[]", visited: "A, C, E" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E"],
      activeNode: "E",
      activeEdge: ["C", "E"],
    },
  });

  // Step 4: DFS D
  steps.push({
    explanation: "Traverse D from E. Node D has no outgoing directed edges. Push D to Stack.",
    line: 4,
    variables: { stack: "[D]", visited: "A, C, E, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D"],
      activeNode: "D",
      activeEdge: ["E", "D"],
    },
  });

  // Step 5: Backtrack E
  steps.push({
    explanation: "E has no unvisited neighbors. Push E to Stack.",
    line: 4,
    variables: { stack: "[D, E]", visited: "A, C, E, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D"],
      activeNode: "E",
    },
  });

  // Step 6: DFS B
  steps.push({
    explanation: "Backtrack to C, then traverse B. B's neighbor D is visited. Push B to Stack.",
    line: 4,
    variables: { stack: "[D, E, B]", visited: "A, C, E, D, B" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D", "B"],
      activeNode: "B",
    },
  });

  // Step 7: Push C and A
  steps.push({
    explanation: "Push C, then push A. All DFS paths explored.",
    line: 4,
    variables: { stack: "[D, E, B, C, A]" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D", "B"],
      activeNode: "A",
    },
  });

  // Step 8: Topological Sort output
  steps.push({
    explanation: "Invert stack to output Topological Order: A -> C -> B -> E -> D.",
    line: 5,
    variables: { topologicalOrder: "A, C, B, E, D" },
    graphState: {
      nodes: NODES,
      edges: EDGES,
      visitedNodes: ["A", "C", "E", "D", "B"],
    },
  });

  return steps;
}
