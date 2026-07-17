export interface AlgorithmInfo {
  key: string;
  title: string;
  category: string;
  categoryTitle: string;
  difficulty: "Easy" | "Medium" | "Hard";
  timeComplexity: string;
  spaceComplexity: string;
  description: string;
  pseudocode: string;
  timeBest?: string;
  timeAvg?: string;
  timeWorst?: string;
  advantages?: string[];
  disadvantages?: string[];
  applications?: string[];
}

export const ALGORITHM_REGISTRY: Record<string, AlgorithmInfo> = {
  // --- SORTING ---
  "bubble-sort": {
    key: "bubble-sort",
    title: "Bubble Sort",
    category: "sorting",
    categoryTitle: "Sorting",
    difficulty: "Easy",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
    timeBest: "O(N)",
    timeAvg: "O(N²)",
    timeWorst: "O(N²)",
    advantages: [
      "Extremely simple to understand and implement.",
      "Requires only O(1) auxiliary memory space (in-place).",
      "Stable sorting algorithm (preserves relative order of duplicates)."
    ],
    disadvantages: [
      "O(N²) average and worst-case time complexity, making it highly inefficient on large lists.",
      "Performs a large number of swap operations compared to other O(N²) sorting methods."
    ],
    applications: [
      "Computer Science education (introducing sorting concepts).",
      "Checking if an array is already sorted in O(N) time.",
      "Sorting small arrays where execution time overhead is negligible."
    ],
    description: "A simple comparison-based sorting algorithm. It repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.",
    pseudocode: `function bubbleSort(arr):
  for i from 0 to arr.length - 1:
    for j from 0 to arr.length - i - 2:
      if arr[j] > arr[j + 1]:
        swap(arr[j], arr[j + 1])`
  },
  "selection-sort": {
    key: "selection-sort",
    title: "Selection Sort",
    category: "sorting",
    categoryTitle: "Sorting",
    difficulty: "Easy",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
    timeBest: "O(N²)",
    timeAvg: "O(N²)",
    timeWorst: "O(N²)",
    advantages: [
      "Extremely simple to understand and implement.",
      "Performs a maximum of O(N) swaps (highly memory-write efficient).",
      "Requires only O(1) auxiliary memory space (in-place)."
    ],
    disadvantages: [
      "O(N²) time complexity in all cases (no early exit).",
      "Unstable sorting algorithm by default.",
      "Does not take advantage of nearly-sorted lists (unlike Insertion Sort)."
    ],
    applications: [
      "Sorting arrays where write memory operations are very costly.",
      "Embedded microcontrollers with low memory constraints.",
      "Academic introduction to selection-based processes."
    ],
    description: "A comparison-based sorting algorithm that divides the array into a sorted and an unsorted region. It repeatedly selects the minimum element from the unsorted region and swaps it to the front.",
    pseudocode: `function selectionSort(arr):
  for i from 0 to arr.length - 1:
    minIndex = i
    for j from i + 1 to arr.length - 1:
      if arr[j] < arr[minIndex]:
        minIndex = j
    if minIndex != i:
      swap(arr[i], arr[minIndex])`
  },
  "insertion-sort": {
    key: "insertion-sort",
    title: "Insertion Sort",
    category: "sorting",
    categoryTitle: "Sorting",
    difficulty: "Easy",
    timeComplexity: "O(N²)",
    spaceComplexity: "O(1)",
    timeBest: "O(N)",
    timeAvg: "O(N²)",
    timeWorst: "O(N²)",
    advantages: [
      "Extremely efficient for nearly-sorted or small datasets.",
      "Requires only O(1) auxiliary memory space (in-place).",
      "Stable sorting algorithm (preserves relative order of duplicates).",
      "Online sorting (can sort a list as it receives it)."
    ],
    disadvantages: [
      "O(N²) average and worst-case time complexity, making it highly inefficient on large lists.",
      "Performs a high number of element shifts/writes compared to other sorting methods."
    ],
    applications: [
      "Sorting nearly-sorted streams of incoming numbers (online sorting).",
      "Hybrid sorting algorithms (like Timsort, which uses Insertion Sort for small subarrays).",
      "Educational introduction to insertion-based processes."
    ],
    description: "A comparison-based sorting algorithm that builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms.",
    pseudocode: `function insertionSort(arr):
  for i from 1 to arr.length:
    key = arr[i]
    j = i - 1
    while j >= 0 and arr[j] > key:
      arr[j + 1] = arr[j]
      j = j - 1
    arr[j + 1] = key`
  },
  "merge-sort": {
    key: "merge-sort",
    title: "Merge Sort",
    category: "sorting",
    categoryTitle: "Sorting",
    difficulty: "Medium",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(N)",
    timeBest: "O(N log N)",
    timeAvg: "O(N log N)",
    timeWorst: "O(N log N)",
    advantages: [
      "Guaranteed O(N log N) worst-case time complexity.",
      "Stable sorting algorithm (preserves relative order of duplicates).",
      "Highly parallelizable and suitable for external sorting (large datasets)."
    ],
    disadvantages: [
      "Requires O(N) additional auxiliary space for temporary arrays.",
      "Marginally slower in practice than Quick Sort for in-memory sorting of small arrays."
    ],
    applications: [
      "External sorting (sorting data too large to fit in RAM).",
      "Standard libraries sorting (e.g. Java's Arrays.sort, Python's Timsort).",
      "E-commerce catalog sorting where stability is critical."
    ],
    description: "A divide-and-conquer sorting algorithm. It recursively splits the input array in halves, sorts each half, and merges them back in order.",
    pseudocode: `function mergeSort(arr, left, right):
  if left < right:
    mid = (left + right) / 2
    mergeSort(arr, left, mid)
    mergeSort(arr, mid + 1, right)
    merge(arr, left, mid, right)

function merge(arr, left, mid, right):
  copy L = arr[left..mid], R = arr[mid+1..right]
  while i < L.length and j < R.length:
    if L[i] <= R[j]:
      arr[k] = L[i]; i++
    else:
      arr[k] = R[j]; j++
    k++`
  },
  "quick-sort": {
    key: "quick-sort",
    title: "Quick Sort",
    category: "sorting",
    categoryTitle: "Sorting",
    difficulty: "Medium",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(log N)",
    timeBest: "O(N log N)",
    timeAvg: "O(N log N)",
    timeWorst: "O(N²)",
    advantages: [
      "Extremely fast in practice (excellent cache locality).",
      "Requires only O(log N) auxiliary space (for call stack).",
      "In-place sorting (no temporary arrays required)."
    ],
    disadvantages: [
      "O(N²) worst-case time complexity (e.g., sorted arrays with bad pivot choice).",
      "Unstable sorting algorithm (may change relative order of duplicates)."
    ],
    applications: [
      "General-purpose sorting (e.g., C++'s std::sort, Go's sort.Slice).",
      "Systems programming where auxiliary memory is heavily constrained.",
      "Sorting small-to-medium memory buffers."
    ],
    description: "An in-place sorting algorithm that uses a divide-and-conquer strategy. It picks a pivot element, partitions the array around it, and recursively sorts the sub-partitions.",
    pseudocode: `function quickSort(arr, low, high):
  if low < high:
    pi = partition(arr, low, high)
    quickSort(arr, low, pi - 1)
    quickSort(arr, pi + 1, high)

function partition(arr, low, high):
  pivot = arr[high]
  i = low - 1
  for j from low to high - 1:
    if arr[j] < pivot:
      i++; swap(arr[i], arr[j])
  swap(arr[i + 1], arr[high])
  return i + 1`
  },

  // --- SEARCHING ---
  "linear-search": {
    key: "linear-search",
    title: "Linear Search",
    category: "searching",
    categoryTitle: "Searching",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "No pre-sorting of the dataset is required.",
      "Extremely simple to implement and understand.",
      "Efficient for small arrays or unsorted collections."
    ],
    disadvantages: [
      "Incredibly slow for large datasets (O(N) time complexity).",
      "High number of element comparisons in the worst-case."
    ],
    applications: [
      "Finding items in small unsorted logs/databases.",
      "Searching linear lists where elements are unsorted."
    ],
    description: "A simple search algorithm that checks every element of the list sequentially until a match is found or the whole list has been searched.",
    pseudocode: `function linearSearch(arr, target):
  for i from 0 to arr.length - 1:
    if arr[i] == target:
      return i
  return -1`
  },
  "binary-search": {
    key: "binary-search",
    title: "Binary Search",
    category: "searching",
    categoryTitle: "Searching",
    difficulty: "Easy",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(log N)",
    timeWorst: "O(log N)",
    advantages: [
      "Very fast search performance (O(log N)).",
      "Performs far fewer comparisons than Linear Search on large datasets."
    ],
    disadvantages: [
      "Dataset MUST be sorted beforehand (sorting adds O(N log N) overhead).",
      "Array elements must support random access index pointers."
    ],
    applications: [
      "Searching lookup indices in databases.",
      "Standard library implementations (e.g. binarySearch in Java, C++)."
    ],
    description: "A fast search algorithm that finds the position of a target value within a sorted array. It compares the target value to the middle element of the array repeatedly.",
    pseudocode: `function binarySearch(arr, target):
  low = 0, high = arr.length - 1
  while low <= high:
    mid = floor((low + high) / 2)
    if arr[mid] == target:
      return mid
    else if arr[mid] < target:
      low = mid + 1
    else:
      high = mid - 1
  return -1`
  },
  "jump-search": {
    key: "jump-search",
    title: "Jump Search",
    category: "searching",
    categoryTitle: "Searching",
    difficulty: "Medium",
    timeComplexity: "O(√N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(√N)",
    timeWorst: "O(√N)",
    advantages: [
      "Better performance than Linear Search (O(√N) vs O(N)).",
      "Requires fewer backward steps than Binary Search (ideal when moving backward is expensive)."
    ],
    disadvantages: [
      "Dataset must be pre-sorted.",
      "Slower than Binary Search (O(log N) average time complexity)."
    ],
    applications: [
      "Searching on systems where backward navigation is expensive (e.g., legacy tape drives).",
      "Sorted databases where jumps are highly optimized."
    ],
    description: "An algorithm for sorted arrays. It checks fewer elements by jumping ahead by fixed steps (typically √N) and then performing a linear search backwards.",
    pseudocode: `function jumpSearch(arr, target):
  n = arr.length, step = floor(sqrt(n))
  prev = 0
  while arr[min(step, n) - 1] < target:
    prev = step; step += floor(sqrt(n))
    if prev >= n: return -1
  while arr[prev] < target:
    prev++
    if prev == min(step, n): return -1
  if arr[prev] == target: return prev
  return -1`
  },
  "interpolation-search": {
    key: "interpolation-search",
    title: "Interpolation Search",
    category: "searching",
    categoryTitle: "Searching",
    difficulty: "Medium",
    timeComplexity: "O(log log N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(log log N)",
    timeWorst: "O(N)",
    advantages: [
      "Faster than Binary Search (O(log log N)) for uniformly distributed databases.",
      "Calculates the probable position of the target directly."
    ],
    disadvantages: [
      "Requires pre-sorted lists.",
      "Worst-case performance is O(N) if the distribution is highly non-uniform."
    ],
    applications: [
      "Looking up phone numbers in alphabetical directories.",
      "Searching uniformly distributed data in database tables."
    ],
    description: "An improved search algorithm for sorted, uniformly distributed arrays. It estimates the target's position based on its value relative to the array's extremes.",
    pseudocode: `function interpolationSearch(arr, target):
  low = 0, high = arr.length - 1
  while low <= high and target >= arr[low] and target <= arr[high]:
    pos = low + ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    if arr[pos] == target: return pos
    if arr[pos] < target: low = pos + 1
    else: high = pos - 1
  return -1`
  },

  // --- LINKED LIST ---
  "traverse-linked-list": {
    key: "traverse-linked-list",
    title: "Linked List Traversal",
    category: "linked-list",
    categoryTitle: "Linked List",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    timeBest: "O(N)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "Extremely simple traversal mechanic.",
      "Requires constant auxiliary memory space."
    ],
    disadvantages: [
      "Linear scan: O(N) access complexity (no index hashing or jumping)."
    ],
    applications: [
      "Printing/iterating elements of a sequential container.",
      "Accumulating sums or searching nodes in a list."
    ],
    description: "Iterates sequentially through each element of a singly linked list from the head node to the end null terminal.",
    pseudocode: `function traverseList(head):
  curr = head
  while curr != null:
    visit(curr.value)
    curr = curr.next`
  },
  "insert-linked-list": {
    key: "insert-linked-list",
    title: "Linked List Insertion",
    category: "linked-list",
    categoryTitle: "Linked List",
    difficulty: "Medium",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "Constant time insertion O(1) if the target reference is already held.",
      "Dynamic allocation: no resizing required (unlike standard arrays)."
    ],
    disadvantages: [
      "Linear scan O(N) required to find target position beforehand."
    ],
    applications: [
      "Implementing memory allocators and dynamic lists.",
      "Real-time processing buffers."
    ],
    description: "Inserts a new node at a given position in the list by altering the next pointers of predecessor and successor nodes.",
    pseudocode: `function insertAtPosition(head, val, pos):
  newNode = Node(val)
  if pos == 0:
    newNode.next = head
    return newNode
  curr = head
  for i from 0 to pos - 1:
    curr = curr.next
  newNode.next = curr.next
  curr.next = newNode
  return head`
  },
  "delete-linked-list": {
    key: "delete-linked-list",
    title: "Linked List Deletion",
    category: "linked-list",
    categoryTitle: "Linked List",
    difficulty: "Medium",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "Constant time deletion O(1) if predecessor references are already held."
    ],
    disadvantages: [
      "O(N) linear time search required to find target node predecessor."
    ],
    applications: [
      "LRU Cache eviction routines.",
      "Memory reclamation and buffer cleanup."
    ],
    description: "Removes a node at a given position from the list by bypassing its reference and freeing its memory.",
    pseudocode: `function deleteAtPosition(head, pos):
  if pos == 0:
    return head.next
  curr = head
  prev = null
  for i from 0 to pos:
    prev = curr
    curr = curr.next
  prev.next = curr.next
  return head`
  },
  "reverse-linked-list": {
    key: "reverse-linked-list",
    title: "Reverse Linked List",
    category: "linked-list",
    categoryTitle: "Linked List",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    timeBest: "O(N)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "Reverses in-place: requires O(1) auxiliary space.",
      "Extremely fast linear execution (O(N))."
    ],
    disadvantages: [
      "Must traverse the entire list sequentially."
    ],
    applications: [
      "Reversing print/history outputs.",
      "Foundation for palindromic checks and other list manipulates."
    ],
    description: "An algorithm to reverse a singly linked list. It updates each node's next pointer to point to its predecessor node.",
    pseudocode: `function reverseList(head):
  prev = null
  curr = head
  while curr != null:
    next_node = curr.next
    curr.next = prev
    prev = curr
    curr = next_node
  return prev`
  },

  // --- STACK ---
  "balanced-parentheses": {
    key: "balanced-parentheses",
    title: "Balanced Parentheses",
    category: "stack",
    categoryTitle: "Stack",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    description: "Evaluates whether parentheses, brackets, or braces in a given expression are properly nested and matched using a stack structure.",
    pseudocode: `function isValid(str):
  stack = Stack()
  for char in str:
    if char in ['(', '{', '[']:
      stack.push(char)
    else:
      if stack.isEmpty(): return false
      top = stack.pop()
      if not match(top, char): return false
  return stack.isEmpty()`
  },

  // --- QUEUE ---
  "circular-queue": {
    key: "circular-queue",
    title: "Circular Queue",
    category: "queue",
    categoryTitle: "Queue",
    difficulty: "Medium",
    timeComplexity: "O(1)",
    spaceComplexity: "O(N)",
    description: "A queue implementation based on a fixed-size array where the end is connected back to the start, optimizing index cycles and memory usage.",
    pseudocode: `class CircularQueue:
  function enqueue(val):
    if isFull(): error "Queue Full"
    rear = (rear + 1) % size
    arr[rear] = val
  function dequeue():
    if isEmpty(): error "Queue Empty"
    val = arr[front]
    front = (front + 1) % size
    return val`
  },

  // --- TREE ---
  "binary-tree-traversal": {
    key: "binary-tree-traversal",
    title: "Binary Tree Traversal",
    category: "tree",
    categoryTitle: "Tree",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(N)",
    timeBest: "O(N)",
    timeAvg: "O(N)",
    timeWorst: "O(N)",
    advantages: [
      "Visits every node exactly once.",
      "Inorder traversal of BST yields sorted values."
    ],
    disadvantages: [
      "Requires call stack depth proportional to tree height."
    ],
    applications: [
      "Inorder traversal for BST value sorting.",
      "Copying or deleting hierarchical structures (Preorder/Postorder)."
    ],
    description: "Traverses a binary tree recursively. Renders the left branch, visits the root node, and then renders the right branch.",
    pseudocode: `function inorder(node):
  if node == null: return
  inorder(node.left)
  visit(node)
  inorder(node.right)`
  },
  "bst-insert": {
    key: "bst-insert",
    title: "BST Insertion",
    category: "tree",
    categoryTitle: "Tree",
    difficulty: "Medium",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(log N)",
    timeBest: "O(log N)",
    timeAvg: "O(log N)",
    timeWorst: "O(N)",
    advantages: [
      "Highly efficient insertions on balanced trees.",
      "Keeps data sorted dynamically."
    ],
    disadvantages: [
      "Worst-case behavior degenerates to O(N) linear list on skewed entries."
    ],
    applications: [
      "Dynamic search sets and lookup indexing."
    ],
    description: "Inserts a new value into a Binary Search Tree (BST) maintaining the left-smaller, right-larger constraint property.",
    pseudocode: `function insert(root, val):
  if root == null:
    return Node(val)
  if val < root.val:
    root.left = insert(root.left, val)
  else:
    root.right = insert(root.right, val)
  return root`
  },
  "bst-delete": {
    key: "bst-delete",
    title: "BST Deletion",
    category: "tree",
    categoryTitle: "Tree",
    difficulty: "Medium",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(log N)",
    timeBest: "O(log N)",
    timeAvg: "O(log N)",
    timeWorst: "O(N)",
    advantages: [
      "Cleans up nodes dynamically while preserving relative ordering."
    ],
    disadvantages: [
      "Deletion with two children requires resolving successors or predecessors."
    ],
    applications: [
      "Memory managers and dynamic key tables."
    ],
    description: "Deletes a value from a Binary Search Tree (BST) and handles the three cases: leaf node, one child, or two children (replacing with successor).",
    pseudocode: `function deleteNode(root, key):
  if root == null: return null
  if key < root.val: root.left = deleteNode(root.left, key)
  else if key > root.val: root.right = deleteNode(root.right, key)
  else:
    if root.left == null: return root.right
    if root.right == null: return root.left
    temp = minValueNode(root.right)
    root.val = temp.val
    root.right = deleteNode(root.right, temp.val)
  return root`
  },
  "avl-insert": {
    key: "avl-insert",
    title: "AVL Tree Insertion",
    category: "tree",
    categoryTitle: "Tree",
    difficulty: "Hard",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(log N)",
    timeBest: "O(log N)",
    timeAvg: "O(log N)",
    timeWorst: "O(log N)",
    advantages: [
      "Guarantees O(log N) operations in all cases by maintaining strict height balance.",
      "Prevents tree skewing entirely."
    ],
    disadvantages: [
      "Insertions require balance calculations and potential rotations (L, R, LR, RL)."
    ],
    applications: [
      "High-frequency lookup tables and database indexes where worst-case O(N) is unacceptable."
    ],
    description: "Inserts into an AVL Tree, checking balance factors and applying single or double rotations where balance factors exceed [-1, 1].",
    pseudocode: `function insert(node, key):
  node = bstInsert(node, key)
  balance = getBalance(node)
  if balance > 1 and key < node.left.key:
    return rightRotate(node)
  if balance < -1 and key > node.right.key:
    return leftRotate(node)
  if balance > 1 and key > node.left.key:
    node.left = leftRotate(node.left)
    return rightRotate(node)
  if balance < -1 and key < node.right.key:
    node.right = rightRotate(node.right)
    return leftRotate(node)
  return node`
  },
  "heap-insert": {
    key: "heap-insert",
    title: "Heap Insertion",
    category: "tree",
    categoryTitle: "Tree",
    difficulty: "Medium",
    timeComplexity: "O(log N)",
    spaceComplexity: "O(1)",
    timeBest: "O(1)",
    timeAvg: "O(log N)",
    timeWorst: "O(log N)",
    advantages: [
      "Maintains priority properties in constant log-time.",
      "Can be laid out inside standard contiguous arrays without pointer overhead."
    ],
    disadvantages: [
      "Does not support quick sorting searches (non-priority elements)."
    ],
    applications: [
      "Priority Queue implementations.",
      "Heap Sort operations."
    ],
    description: "Inserts a new element at the bottom-left leaf of a binary heap, then bubbles it up recursively to restore heap order.",
    pseudocode: `function insert(heap, val):
  heap.add(val)
  i = heap.length - 1
  while i > 0 and heap[parent(i)] < heap[i]:
    swap(heap[parent(i)], heap[i])
    i = parent(i)`
  },

  // --- GRAPH ---
  "bfs": {
    key: "bfs",
    title: "Breadth First Search (BFS)",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Medium",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    advantages: [
      "Guarantees finding the shortest path in an unweighted graph.",
      "Visits nodes level-by-level (excellent for search limits)."
    ],
    disadvantages: [
      "High memory requirements (stores entire level frontier in Queue)."
    ],
    applications: [
      "GPS Navigation routing systems.",
      "Social network connection degree search."
    ],
    description: "Traverses or searches a graph starting from a root node, visiting all adjacent neighbor vertices at the current depth before moving deeper.",
    pseudocode: `function BFS(graph, start):
  queue = Queue()
  queue.enqueue(start)
  visited = Set(start)
  while not queue.isEmpty():
    v = queue.dequeue()
    for n in graph.neighbors(v):
      if n not in visited:
        visited.add(n)
        queue.enqueue(n)`
  },
  "dfs": {
    key: "dfs",
    title: "Depth First Search (DFS)",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Medium",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    advantages: [
      "Low memory overhead (only stores active backtrack stack path).",
      "Excellent for structural checks (e.g. cycle detection)."
    ],
    disadvantages: [
      "Can get lost down infinite depth branches on very large graphs."
    ],
    applications: [
      "Solving mazes and backtracking puzzles.",
      "Determining strongly connected components."
    ],
    description: "Explores a graph starting from a root node, traveling as deep as possible along each branch before backtracking.",
    pseudocode: `function DFS(graph, start):
  stack = Stack()
  stack.push(start)
  visited = Set()
  while not stack.isEmpty():
    v = stack.pop()
    if v not in visited:
      visited.add(v)
      for n in graph.neighbors(v):
        stack.push(n)`
  },
  "dijkstra": {
    key: "dijkstra",
    title: "Dijkstra's Shortest Path",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Hard",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    timeBest: "O((V + E) log V)",
    timeAvg: "O((V + E) log V)",
    timeWorst: "O((V + E) log V)",
    advantages: [
      "Guarantees finding the absolute shortest path on non-negative weighted graphs."
    ],
    disadvantages: [
      "Fails on graphs containing negative edge weights (requires Bellman-Ford)."
    ],
    applications: [
      "Mapping and navigation systems (Google Maps routing).",
      "Network routing protocols (OSPF link-state)."
    ],
    description: "Finds the shortest path from a starting source node to all other vertices in a weighted graph with non-negative edge costs.",
    pseudocode: `function dijkstra(graph, start):
  dist = Map() with default infinity, dist[start] = 0
  pq = PriorityQueue(nodes, sorted by dist)
  while not pq.isEmpty():
    u = pq.extractMin()
    for neighbor, weight in graph.neighbors(u):
      alt = dist[u] + weight
      if alt < dist[neighbor]:
        dist[neighbor] = alt
        pq.decreaseKey(neighbor, alt)`
  },
  "prim": {
    key: "prim",
    title: "Prim's MST Algorithm",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Hard",
    timeComplexity: "O((V + E) log V)",
    spaceComplexity: "O(V)",
    timeBest: "O((V + E) log V)",
    timeAvg: "O((V + E) log V)",
    timeWorst: "O((V + E) log V)",
    advantages: [
      "Highly efficient for dense graphs with many edges."
    ],
    disadvantages: [
      "Requires priority queue management to maintain fast key decrease lookups."
    ],
    applications: [
      "Designing laying networks (cabling, electricity pipelines).",
      "Cluster analysis and image segmentation."
    ],
    description: "Finds the Minimum Spanning Tree (MST) for a weighted undirected graph by starting from a node and greedily adding the cheapest outgoing connection.",
    pseudocode: `function prim(graph, start):
  mstSet = Set(), key = Map(default infinity), key[start] = 0
  pq = PriorityQueue(nodes, sorted by key)
  while not pq.isEmpty():
    u = pq.extractMin()
    mstSet.add(u)
    for neighbor, weight in graph.neighbors(u):
      if neighbor not in mstSet and weight < key[neighbor]:
        key[neighbor] = weight
        pq.decreaseKey(neighbor, weight)`
  },
  "kruskal": {
    key: "kruskal",
    title: "Kruskal's MST Algorithm",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Hard",
    timeComplexity: "O(E log E)",
    spaceComplexity: "O(V)",
    timeBest: "O(E log E)",
    timeAvg: "O(E log E)",
    timeWorst: "O(E log E)",
    advantages: [
      "Extremely simple DSU structure checks.",
      "Highly efficient for sparse graphs (fewer edges)."
    ],
    disadvantages: [
      "Sorting edges upfront takes O(E log E) time complexity."
    ],
    applications: [
      "LAN connections wiring designs.",
      "Spanning trees in communications networks."
    ],
    description: "Finds the Minimum Spanning Tree (MST) by sorting all graph edges by weight and adding them one by one if they do not create a cycle (using Disjoint Set Union).",
    pseudocode: `function kruskal(graph):
  mst = List(), uf = UnionFind(graph.nodes)
  edges = sort(graph.edges by weight)
  for edge in edges:
    if uf.find(edge.from) != uf.find(edge.to):
      uf.union(edge.from, edge.to)
      mst.add(edge)
  return mst`
  },
  "topo-sort": {
    key: "topo-sort",
    title: "Topological Sort",
    category: "graph",
    categoryTitle: "Graph",
    difficulty: "Medium",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    timeBest: "O(V + E)",
    timeAvg: "O(V + E)",
    timeWorst: "O(V + E)",
    advantages: [
      "Guarantees a valid sequence for dynamic dependency resolutions."
    ],
    disadvantages: [
      "Only works on Directed Acyclic Graphs (DAG). Loops prevent scheduling."
    ],
    applications: [
      "Resolving compiler dependencies (e.g. npm, make package downloads).",
      "Task scheduling and sequence charts."
    ],
    description: "Produces a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u -> v, u comes before v.",
    pseudocode: `function topoSort(graph):
  visited = Set(), stack = Stack()
  for node in graph.nodes:
    if node not in visited:
      dfsVisit(node, visited, stack)
  return stack.reverse()`
  },

  // --- DYNAMIC PROGRAMMING ---
  "fibonacci-dp": {
    key: "fibonacci-dp",
    title: "Fibonacci (DP)",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    difficulty: "Easy",
    timeComplexity: "O(N)",
    spaceComplexity: "O(1)",
    description: "Calculates the Nth Fibonacci number using bottom-up tabulating (DP) optimization to avoid recursive stack overheads.",
    pseudocode: `function fib(n):
  if n <= 1: return n
  prev2 = 0, prev1 = 1
  for i from 2 to n:
    curr = prev1 + prev2
    prev2 = prev1
    prev1 = curr
  return prev1`
  },
  "knapsack-problem": {
    key: "knapsack-problem",
    title: "0/1 Knapsack",
    category: "dynamic-programming",
    categoryTitle: "Dynamic Programming",
    difficulty: "Hard",
    timeComplexity: "O(N * W)",
    spaceComplexity: "O(N * W)",
    description: "Given weights and values of items, determines the maximum value subset that fits in a knapsack of capacity W.",
    pseudocode: `function knapsack(W, wt, val, n):
  dp = Matrix[n+1][W+1] initialized to 0
  for i from 1 to n:
    for w from 1 to W:
      if wt[i-1] <= w:
        dp[i][w] = max(val[i-1] + dp[i-1][w-wt[i-1]], dp[i-1][w])
      else:
        dp[i][w] = dp[i-1][w]
  return dp[n][W]`
  },

  // --- GREEDY ---
  "fractional-knapsack": {
    key: "fractional-knapsack",
    title: "Fractional Knapsack",
    category: "greedy",
    categoryTitle: "Greedy",
    difficulty: "Medium",
    timeComplexity: "O(N log N)",
    spaceComplexity: "O(1)",
    description: "Finds the maximum value subset of items fitting in a capacity W, allowing fractional quantities of items to be loaded.",
    pseudocode: `function fractionalKnapsack(W, items):
  sort items by ratio (value / weight) descending
  total_value = 0
  for item in items:
    if W >= item.weight:
      W -= item.weight
      total_value += item.value
    else:
      total_value += item.value * (W / item.weight)
      break
  return total_value`
  },

  // --- BACKTRACKING ---
  "n-queens": {
    key: "n-queens",
    title: "N-Queens Puzzle",
    category: "backtracking",
    categoryTitle: "Backtracking",
    difficulty: "Hard",
    timeComplexity: "O(N!)",
    spaceComplexity: "O(N²)",
    description: "Places N chess queens on an N×N chessboard such that no two queens threaten each other, utilizing backtracking trials.",
    pseudocode: `function solveNQueens(board, col):
  if col >= N: return true
  for row from 0 to N-1:
    if isSafe(board, row, col):
      board[row][col] = 1
      if solveNQueens(board, col + 1): return true
      board[row][col] = 0 // Backtrack
  return false`
  }
};
