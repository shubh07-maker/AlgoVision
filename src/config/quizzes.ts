export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  hint: string;
  solution: string;
}

// Custom questions for key algorithms
const CUSTOM_QUIZZES: Record<string, QuizQuestion[]> = {
  "quick-sort": [
    {
      id: "qs-1",
      question: "What is the worst-case time complexity of Quick Sort?",
      options: ["O(N log N)", "O(N)", "O(N²)", "O(1)"],
      correctAnswerIndex: 2,
      hint: "Think about when the chosen pivot is always the smallest or largest element (skewed partitions).",
      solution: "In the worst-case, one partition contains 0 elements and the other contains N-1 elements. This happens when the array is already sorted and we pick the first/last element as pivot, resulting in O(N²) complexity.",
    },
    {
      id: "qs-2",
      question: "Is Quick Sort a stable sorting algorithm?",
      options: ["Yes, always", "No, it is unstable", "Only when sorting integers", "Only when using a randomized pivot"],
      correctAnswerIndex: 1,
      hint: "Stable algorithms preserve the relative order of duplicate elements. Quick Sort swaps distant items over the pivot.",
      solution: "Quick Sort is unstable because it swaps elements over large distances, which can scramble the relative order of equal keys.",
    },
    {
      id: "qs-3",
      question: "What is the space complexity of in-place Quick Sort?",
      options: ["O(1) auxiliary", "O(log N) auxiliary (recursion stack)", "O(N) auxiliary", "O(N²)"],
      correctAnswerIndex: 1,
      hint: "Even though sorting is in-place, the recursive calls consume space on the execution call stack.",
      solution: "While it does not allocate new arrays (in-place), Quick Sort requires O(log N) call stack space for recursion levels on average.",
    },
    {
      id: "qs-4",
      question: "Which pivot selection method helps avoid the worst-case O(N²) behavior of Quick Sort?",
      options: ["Always picking the first element", "Always picking the last element", "Median-of-three or randomized selection", "Picking the middle element without checking others"],
      correctAnswerIndex: 2,
      hint: "We want to pick a pivot that is close to the true median of the dataset.",
      solution: "Median-of-three or choosing a random index as pivot makes the worst-case O(N²) extremely unlikely in practice.",
    },
    {
      id: "qs-5",
      question: "During partitioning, what does the index 'i' (in Lomuto partition scheme) represent?",
      options: ["The pivot index", "The boundary index of elements smaller than or equal to the pivot", "The current index being evaluated", "The end of the array"],
      correctAnswerIndex: 1,
      hint: "Think of pointer 'i' starting at 'low - 1' and advancing whenever we swap elements smaller than the pivot.",
      solution: "The index 'i' tracks the boundary of elements <= pivot. Elements from 'low' to 'i' are guaranteed to be <= pivot.",
    },
  ],
  "dijkstra": [
    {
      id: "dj-1",
      question: "Under what condition does Dijkstra's algorithm fail to find the shortest path?",
      options: ["When the graph is directed", "When there are negative edge weights", "When the graph has cycles", "When the weights are float numbers"],
      correctAnswerIndex: 1,
      hint: "Dijkstra assumes that adding an edge to a path can never decrease its total length (greedy assumption).",
      solution: "Negative edge weights can decrease the path cost, violating the greedy assumption that visited nodes are already fully relaxed. Bellman-Ford must be used instead.",
    },
    {
      id: "dj-2",
      question: "What data structure is used to optimize the node selection step in Dijkstra's algorithm?",
      options: ["Stack", "Queue", "Min-Priority Queue", "Disjoint Set Union"],
      correctAnswerIndex: 2,
      hint: "We need to extract the unvisited node with the absolute minimum distance in each step.",
      solution: "A Min-Priority Queue (e.g., binary heap or Fibonacci heap) allows us to extract the closest node in O(log V) time.",
    },
    {
      id: "dj-3",
      question: "What is the time complexity of Dijkstra using a Binary Heap priority queue?",
      options: ["O(V²)", "O((V + E) log V)", "O(V + E)", "O(V log V)"],
      correctAnswerIndex: 1,
      hint: "ExtractMin takes O(log V) for V vertices, and DecreaseKey takes O(log V) for E edge relaxations.",
      solution: "Using a binary heap yields O((V + E) log V). Extracting min takes O(V log V) and relaxing edges takes O(E log V) in the worst case.",
    },
    {
      id: "dj-4",
      question: "In Dijkstra's algorithm, what does 'relaxing' an edge (u, v) mean?",
      options: ["Deleting the edge from the graph", "Marking node v as visited", "Updating the shortest path to v if going through u is cheaper", "Increasing the weight of edge (u, v)"],
      correctAnswerIndex: 2,
      hint: "If dist[u] + weight(u, v) < dist[v], what do we do?",
      solution: "Relaxing checks if traveling from u to v yields a shorter path to v than its current estimate, updating dist[v] = dist[u] + weight(u,v) if true.",
    },
    {
      id: "dj-5",
      question: "What is the initial distance value assigned to all nodes except the source node?",
      options: ["0", "-1", "Infinity", "The edge weight to the nearest node"],
      correctAnswerIndex: 2,
      hint: "We initialize other nodes with an unreachable state until we relax paths to them.",
      solution: "All destination nodes start with an initial distance of Infinity (or a very large placeholder), representing that they are initially unreachable.",
    },
  ],
};

// Generic category fallbacks to ensure 100% coverage
const CATEGORY_QUIZZES: Record<string, QuizQuestion[]> = {
  "sorting": [
    {
      id: "sort-1",
      question: "Which of the following sorting algorithms is stable and has O(N log N) worst-case time complexity?",
      options: ["Quick Sort", "Bubble Sort", "Merge Sort", "Selection Sort"],
      correctAnswerIndex: 2,
      hint: "Stability means duplicate keys preserve their original sequence. Merge Sort splits and merges order-safely.",
      solution: "Merge Sort guarantees O(N log N) worst-case performance and is stable because elements are merged preservation-safely.",
    },
    {
      id: "sort-2",
      question: "What is the space complexity of Selection Sort?",
      options: ["O(1)", "O(N)", "O(log N)", "O(N²)"],
      correctAnswerIndex: 0,
      hint: "Selection Sort performs in-place swaps without allocating additional lists.",
      solution: "Selection Sort requires only O(1) auxiliary space because it sorts in-place using a few coordinate pointers.",
    },
    {
      id: "sort-3",
      question: "What is the best-case time complexity of Insertion Sort on an already sorted array?",
      options: ["O(1)", "O(N)", "O(N log N)", "O(N²)"],
      correctAnswerIndex: 1,
      hint: "Insertion Sort scans from right-to-left. If the item is already greater, it stops immediately.",
      solution: "For a sorted array, Insertion Sort makes 1 check per element without moving any items, executing in linear O(N) time.",
    },
    {
      id: "sort-4",
      question: "Which sorting algorithm repeatedly passes through the list, compares adjacent elements, and swaps them if they are in the wrong order?",
      options: ["Quick Sort", "Bubble Sort", "Selection Sort", "Merge Sort"],
      correctAnswerIndex: 1,
      hint: "Think of elements 'bubbling' up to their correct positions.",
      solution: "Bubble Sort works by repeatedly swapping adjacent out-of-order elements.",
    },
    {
      id: "sort-5",
      question: "What divide-and-conquer strategy does Merge Sort use?",
      options: ["Partitions around a pivot", "Recursively halves the array, sorts the halves, and merges them", "Builds a heap and extracts elements", "Scans linearly and inserts elements"],
      correctAnswerIndex: 1,
      hint: "Think of dividing the list down to single elements and then combining them.",
      solution: "Merge Sort splits the array in half recursively, sorts each subtree, and merges the sorted sub-arrays.",
    },
  ],
  "searching": [
    {
      id: "search-1",
      question: "What is the prerequisite for running Binary Search on an array?",
      options: ["Array must be sorted", "Array must contain unique numbers", "Array must have less than 100 items", "Array must be dynamically allocated"],
      correctAnswerIndex: 0,
      hint: "We divide the search range based on value comparisons (greater/less). This only works if elements are ordered.",
      solution: "Binary Search requires a sorted array to correctly determine whether the target lies in the left or right sub-range.",
    },
    {
      id: "search-2",
      question: "What is the average-case time complexity of Interpolation Search on uniformly distributed data?",
      options: ["O(N)", "O(log N)", "O(log log N)", "O(1)"],
      correctAnswerIndex: 2,
      hint: "It is faster than standard Binary Search by estimating target positions.",
      solution: "For uniformly distributed data, Interpolation Search estimates locations directly, yielding O(log log N) time complexity.",
    },
    {
      id: "search-3",
      question: "What is the typical jump step size in Jump Search for an array of size N?",
      options: ["N / 2", "log N", "√N", "10"],
      correctAnswerIndex: 2,
      hint: "The optimal step size balances the number of block jumps and the size of the final linear scan.",
      solution: "The optimal jump step size is floor(sqrt(N)), which balances jumping overhead and linear search steps.",
    },
    {
      id: "search-4",
      question: "What is the worst-case time complexity of Interpolation Search?",
      options: ["O(log N)", "O(log log N)", "O(N)", "O(1)"],
      correctAnswerIndex: 2,
      hint: "Think about highly non-uniform distributions (e.g. exponential values) where estimations miss repeatedly.",
      solution: "If data is highly skewed, the formula estimates index coordinates poorly, degenerating to linear O(N) searches.",
    },
    {
      id: "search-5",
      question: "Which search algorithm checks every item sequentially from start to end?",
      options: ["Linear Search", "Binary Search", "Jump Search", "Interpolation Search"],
      correctAnswerIndex: 0,
      hint: "This is the most basic, brute-force search approach.",
      solution: "Linear Search checks every index in sequence, taking O(N) worst-case time.",
    },
  ],
  "linked-list": [
    {
      id: "list-1",
      question: "What is the time complexity of deleting a node at a given position in a singly linked list?",
      options: ["O(1)", "O(N)", "O(log N)", "O(1) auxiliary"],
      correctAnswerIndex: 1,
      hint: "We must traverse the list from the head to find the predecessor node before bypassing it.",
      solution: "Deleting a node at a specific index requires O(N) time to traverse and find the predecessor reference.",
    },
    {
      id: "list-2",
      question: "To reverse a singly linked list in-place, how many pointers do we typically maintain?",
      options: ["One (curr)", "Two (curr, next)", "Three (prev, curr, next)", "None"],
      correctAnswerIndex: 2,
      hint: "We need references to the predecessor node, the current node, and the successor node to avoid losing links.",
      solution: "We track 'prev', 'curr', and 'next' pointers to safely rewrite links without breaking the list chain.",
    },
    {
      id: "list-3",
      question: "What value does the 'next' pointer of the tail node in a non-circular singly linked list contain?",
      options: ["Head node address", "NULL", "0", "Its own address"],
      correctAnswerIndex: 1,
      hint: "It represents the end terminal of the list chain.",
      solution: "The last node (tail) points to NULL, indicating the end of the sequential list.",
    },
    {
      id: "list-4",
      question: "Which linked list operation takes O(1) constant time if we have a direct pointer reference to the node?",
      options: ["Finding the middle node", "Inserting a node immediately after the referenced node", "Deleting the referenced node in a singly list without copying", "Searching for a target value"],
      correctAnswerIndex: 1,
      hint: "If we already hold the reference, we can link its next pointer immediately.",
      solution: "Inserting a node after a known reference takes O(1) because no traversal is required to link the pointer.",
    },
    {
      id: "list-5",
      question: "What is the main advantage of a Linked List over a standard Array?",
      options: ["Constant-time random access", "Lower memory overhead per element", "Dynamic size allocation and O(1) head insertion", "Better cache locality"],
      correctAnswerIndex: 2,
      hint: "Arrays have fixed bounds and shifting overhead, whereas lists dynamically link node memory.",
      solution: "Linked lists allocate nodes dynamically and can insert/delete at the head in O(1) time without shifting elements.",
    },
  ],
  "tree": [
    {
      id: "tree-1",
      question: "What constraint defines a Binary Search Tree (BST)?",
      options: [
        "All nodes must have exactly two children",
        "Left subtree values are smaller, right subtree values are larger than the root",
        "The tree must be perfectly balanced at all levels",
        "Leaves must be at the same depth level",
      ],
      correctAnswerIndex: 1,
      hint: "Think about how we navigate left for smaller values and right for larger values.",
      solution: "A BST enforces that all left subtree values are < root, and all right subtree values are > root.",
    },
    {
      id: "tree-2",
      question: "What is the worst-case height of a skewed BST with N nodes?",
      options: ["O(log N)", "O(√N)", "O(N)", "O(1)"],
      correctAnswerIndex: 2,
      hint: "If we insert values in sorted order (1, 2, 3...), the tree forms a straight line.",
      solution: "A skewed BST degenerates into a linear list, giving it a height of O(N) and linear time operations.",
    },
    {
      id: "tree-3",
      question: "What is the balance factor constraint for an AVL Tree?",
      options: [
        "Balance factor must be exactly 0",
        "Balance factor of every node must be -1, 0, or 1",
        "Left height must always exceed right height",
        "Height difference must be less than log N",
      ],
      correctAnswerIndex: 1,
      hint: "AVL is a self-balancing BST where the height difference of subtrees is kept very tight.",
      solution: "For every node in an AVL tree, the height difference between left and right subtrees must be in [-1, 0, 1].",
    },
    {
      id: "tree-4",
      question: "In a Max Heap, where is the largest element located?",
      options: ["At the left-most leaf", "At the root node", "At the right-most leaf", "In the middle level"],
      correctAnswerIndex: 1,
      hint: "The heap property mandates that parents are always greater than or equal to their children.",
      solution: "The Max Heap property guarantees that the root contains the maximum element.",
    },
    {
      id: "tree-5",
      question: "Which traversal of a BST yields elements in sorted ascending order?",
      options: ["Preorder", "Inorder", "Postorder", "Level-order"],
      correctAnswerIndex: 1,
      hint: "This traversal visits left, root, then right subtrees.",
      solution: "Inorder traversal (Left, Root, Right) visits BST elements in sorted ascending order.",
    },
  ],
  "graph": [
    {
      id: "graph-1",
      question: "Which traversal uses a Queue to explore adjacent neighbor vertices first?",
      options: ["DFS", "BFS", "Dijkstra", "Kruskal"],
      correctAnswerIndex: 1,
      hint: "Think of level-by-level exploration (First-In, First-Out).",
      solution: "BFS uses a Queue to explore all direct neighbors at the current level before moving deeper.",
    },
    {
      id: "graph-2",
      question: "Which algorithm finds the Minimum Spanning Tree by sorting edges and adding them using a Disjoint Set Union?",
      options: ["Prim's Algorithm", "Dijkstra's Algorithm", "Kruskal's Algorithm", "BFS"],
      correctAnswerIndex: 2,
      hint: "This algorithm works edge-by-edge, sorting them globally.",
      solution: "Kruskal's algorithm sorts all edges by weight and uses DSU to prevent cycles when adding them.",
    },
    {
      id: "graph-3",
      question: "What is the time complexity of BFS or DFS on a graph with V vertices and E edges?",
      options: ["O(V)", "O(E)", "O(V + E)", "O(V * E)"],
      correctAnswerIndex: 2,
      hint: "We visit each vertex once and examine all its outgoing connections.",
      solution: "BFS and DFS visit all vertices and traverse all edges, resulting in O(V + E) complexity.",
    },
    {
      id: "graph-4",
      question: "What does Topological Sort produce for a Directed Acyclic Graph?",
      options: [
        "A minimum spanning tree",
        "A linear ordering of vertices representing dependencies",
        "The shortest paths from a single source",
        "A cycle path",
      ],
      correctAnswerIndex: 1,
      hint: "If task A must be done before task B, A comes before B in the ordering.",
      solution: "Topological Sort yields a linear ordering of tasks/vertices where every directed edge u -> v implies u comes before v.",
    },
    {
      id: "graph-5",
      question: "What is the key difference between Dijkstra's and Prim's algorithms?",
      options: [
        "Dijkstra uses a Stack, Prim uses a Queue",
        "Dijkstra finds shortest path from source, Prim finds minimum total tree weight",
        "Dijkstra only works on undirected graphs",
        "Prim fails on negative weights while Dijkstra succeeds",
      ],
      correctAnswerIndex: 1,
      hint: "Dijkstra minimizes accumulated distance from root; Prim minimizes the cost to hook the next unvisited vertex.",
      solution: "Dijkstra minimizes root distance (path sum), whereas Prim minimizes the edge cost to join the tree.",
    },
  ],
  "default": [
    {
      id: "def-1",
      question: "What is the main benefit of analyzing algorithm complexity?",
      options: [
        "It guarantees that code has no bugs",
        "It predicts how code scales as the input size grows",
        "It optimizes user interfaces automatically",
        "It compiles code faster",
      ],
      correctAnswerIndex: 1,
      hint: "Asymptotic complexity (like Big O) describes running time scaling factors.",
      solution: "Big O complexity measures how computation resource requirements scale as the dataset size N increases.",
    },
    {
      id: "def-2",
      question: "What does Space Complexity measure?",
      options: [
        "The physical disk space of code files",
        "The auxiliary memory allocated during execution",
        "The screen area used to render the visualizer",
        "The CPU register count",
      ],
      correctAnswerIndex: 1,
      hint: "It represents extra RAM consumed during execution beyond the input size.",
      solution: "Space complexity tracks auxiliary memory/RAM allocated by the algorithm during runtime.",
    },
    {
      id: "def-3",
      question: "What is the average time complexity of a binary search tree lookup?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
      correctAnswerIndex: 1,
      hint: "A balanced BST halves the search space at each branch decision.",
      solution: "In a balanced binary tree, lookup takes O(log N) since we divide search bounds in half at each depth level.",
    },
    {
      id: "def-4",
      question: "Which asymptotic notation represents the tight bound on running time?",
      options: ["Big O", "Big Omega (Ω)", "Big Theta (Θ)", "Little o"],
      correctAnswerIndex: 2,
      hint: "Tight bounds represent both upper and lower scaling limits.",
      solution: "Big Theta (Θ) notation represents the tight asymptotic bound, defining both lower and upper complexity limits.",
    },
    {
      id: "def-5",
      question: "A recursive function without a proper base case will result in what error?",
      options: ["Out of Memory", "Stack Overflow", "Syntax Error", "Null Pointer Reference"],
      correctAnswerIndex: 1,
      hint: "Infinite recursive calls push activation frames onto the call stack continuously.",
      solution: "Infinite recursion fills the system execution call stack, triggering a Stack Overflow error.",
    },
  ],
};

/**
 * Retrieve the 5-question quiz for a given algorithm.
 * Cascades from algorithm-specific questions to category fallbacks, and finally global defaults.
 */
export function getQuizForAlgo(algoKey: string, category: string): QuizQuestion[] {
  if (CUSTOM_QUIZZES[algoKey]) {
    return CUSTOM_QUIZZES[algoKey];
  }
  if (CATEGORY_QUIZZES[category]) {
    return CATEGORY_QUIZZES[category];
  }
  return CUSTOM_QUIZZES["quick-sort"]; // Default fallback
}
