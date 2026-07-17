/**
 * VariableState
 * Represents key-value local variables and counters tracked during execution.
 */
export interface VariableState {
  [key: string]: string | number | boolean | null | undefined;
}

/**
 * BaseState
 * The core structure that every single execution frame state inherits.
 */
export interface BaseState {
  explanation: string;
  line?: number;
  variables?: VariableState;
}

/**
 * SortingState
 * State schema representing sorting algorithm steps.
 */
export interface SortingState extends BaseState {
  array: number[];
  compare?: number[];
  swap?: number[];
  sorted?: number[];
}

/**
 * SearchingState
 * State schema representing searching algorithm steps.
 */
export interface SearchingState extends BaseState {
  array: number[];
  target: number;
  compare?: number[];
  low?: number;
  high?: number;
  foundIndex?: number;
}

/**
 * LinkedListNode
 * Element representing a node in a Linked List visualization.
 */
export interface LinkedListNode {
  id: string;
  value: number;
  nextId: string | null;
  prevId?: string | null;
}

/**
 * LinkedListState
 * State schema representing pointer adjustments on lists.
 */
export interface LinkedListState extends BaseState {
  nodes: LinkedListNode[];
  headId: string | null;
  tailId: string | null;
  activePointer?: string | null;
  pointerLabels?: Record<string, string>;
}

/**
 * TreeNode
 * Element representing a node in a binary tree hierarchy.
 */
export interface TreeNode {
  id: string;
  value: number;
  leftChildId: string | null;
  rightChildId: string | null;
}

/**
 * TreeState
 * State schema representing tree traversals.
 */
export interface TreeState extends BaseState {
  nodes: Record<string, TreeNode>;
  rootId: string | null;
  activeNodeId?: string | null;
  activeEdge?: [string, string] | null;
  highlightedNodes?: string[];
}

/**
 * GraphNode
 * Vertex inside a node-link diagram.
 */
export interface GraphNode {
  id: string;
  label: string;
}

/**
 * GraphEdge
 * Connection between vertices in a node-link diagram.
 */
export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
}

/**
 * GraphState
 * State schema representing relational graph traversal steps.
 */
export interface GraphState extends BaseState {
  nodes: GraphNode[];
  edges: GraphEdge[];
  visitedNodes?: string[];
  activeNode?: string | null;
  activeEdge?: [string, string] | null;
  distances?: Record<string, number>;
}

/**
 * AnimationState
 * Tracks player metrics, speed levels, and progress indexing.
 */
export interface AnimationState {
  currentIndex: number;
  isPlaying: boolean;
  speed: number;
  stepsCount: number;
  isFirstStep: boolean;
  isLastStep: boolean;
}

/**
 * State
 * Root state representing a single frame timeline step.
 * Every visualization extends or matches this schema for full rendering compatibility.
 */
export interface State extends BaseState {
  // --- Flat bridge parameters for standard visualizer rendering ---
  array?: number[];
  compare?: number[];
  swap?: number[];
  sorted?: number[];
  
  target?: number;
  low?: number;
  high?: number;
  foundIndex?: number;

  graphState?: {
    nodes?: GraphNode[];
    edges?: GraphEdge[];
    visitedNodes?: string[];
    activeNode?: string | null;
    activeEdge?: [string, string] | null;
    distances?: Record<string, number>;
  };

  // --- Domain structured attributes ---
  sorting?: SortingState;
  searching?: SearchingState;
  linkedList?: LinkedListState;
  tree?: TreeState;
  graph?: GraphState;
}
