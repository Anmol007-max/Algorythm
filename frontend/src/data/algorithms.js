import { BarChart2, Search, GitBranch, TreePine, Layers } from 'lucide-react'

export const CATEGORIES = [
  { id: 'sorting', label: 'Sorting', icon: 'BarChart2', color: 'violet' },
  { id: 'searching', label: 'Searching', icon: 'Search', color: 'cyan' },
  { id: 'graphs', label: 'Graphs', icon: 'GitBranch', color: 'emerald' },
  { id: 'trees', label: 'Trees', icon: 'TreePine', color: 'orange' },
  { id: 'dp', label: 'Dynamic Programming', icon: 'Layers', color: 'pink' },
]

export const ALGORITHMS = [
  // Sorting
  {
    id: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    description: 'Build a sorted array one element at a time by comparisons.',
    difficulty: 'Easy',
    code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}`
  },
  {
    id: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    description: 'Find the minimum element and swap it with the beginning of the unsorted part.',
    difficulty: 'Easy',
    code: `function selectionSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    }
  }
}`
  },
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    description: 'Repeatedly swap adjacent elements if they are in the wrong order.',
    difficulty: 'Easy',
    pseudocode: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr[j], arr[j + 1]);
      }
    }
  }
  return arr;
}`,
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    description: 'Divide and conquer: split the array, sort recursively, then merge.',
    difficulty: 'Medium',
    code: `function mergeSort(arr, l, r) {
  if (l >= r) return;          // base case
  const mid = Math.floor((l+r)/2);
  mergeSort(arr, l, mid);      // sort left half
  mergeSort(arr, mid+1, r);    // sort right half
  // merge two sorted halves
  merge(arr, l, mid, r);
  // merged left chunk ready
  // merged right chunk ready
  // comparison step
  return arr; // fully sorted
}`,
    codeLines: 11,
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    complexity: { time: 'O(n log n) avg', space: 'O(log n)' },
    description: 'Pick a pivot, partition elements around it, recurse on both halves.',
    difficulty: 'Medium',
    code: `function quickSort(arr, low, high) {
  if (low < high) {
    const pivot = arr[high]; // choose pivot
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] <= pivot) {   // compare with pivot
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
      }
    }
    [arr[i+1], arr[high]] = [arr[high], arr[i+1]]; // place pivot
    quickSort(arr, low, i);       // recurse left
    quickSort(arr, i+2, high);    // recurse right
  }
}`,
    codeLines: 7,
  },

  // Searching
  {
    id: 'linear-search',
    name: 'Linear Search',
    category: 'searching',
    complexity: { time: 'O(n)', space: 'O(1)' },
    description: 'Check every element sequentially until the target is found.',
    difficulty: 'Easy',
    code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) { // iterate
    if (arr[i] === target) {   // check each element
      return i;                // found at index i
    }
    // not found, continue...
  }
  return -1; // not found
}`,
    codeLines: 8,
  },
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'searching',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    description: 'Repeatedly halve the search space (array must be sorted).',
    difficulty: 'Easy',
    code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {          // search range valid
    const mid = (left+right) >> 1; // find midpoint
    if (arr[mid] === target) return mid; // found!
    if (arr[mid] < target) left = mid + 1; // go right
    else right = mid - 1;          // go left
  }
  return -1; // not found
}`,
    codeLines: 9,
  },

  // Graphs
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graphs',
    complexity: { time: 'O(V+E)', space: 'O(V)' },
    description: 'Explore all neighbors level by level using a queue.',
    difficulty: 'Medium',
    code: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start]; // initialize queue
  while (queue.length > 0) {
    const node = queue.shift(); // dequeue
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) { // unvisited?
        visited.add(neighbor);
        queue.push(neighbor); // enqueue
      }
    }
  }
}`,
    codeLines: 12,
  },
  {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graphs',
    complexity: { time: 'O(V+E)', space: 'O(V)' },
    description: 'Explore as deep as possible before backtracking, using a stack.',
    difficulty: 'Medium',
    code: `function dfs(graph, node, visited = new Set()) {
  visited.add(node); // mark visited
  // process node here
  for (const neighbor of graph[node]) {
    if (!visited.has(neighbor)) { // explore unvisited
      dfs(graph, neighbor, visited); // recurse deeper
    }
  }
  // backtrack from node
}`,
    codeLines: 9,
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'graphs',
    complexity: { time: 'O((V+E) log V)', space: 'O(V)' },
    description: "Find shortest paths from a source node using greedy edge relaxation.",
    difficulty: 'Hard',
    code: `function dijkstra(graph, start) {
  const dist = {}; // initialize distances
  // set all dist = Infinity except start = 0
  const unvisited = new Set(nodes);
  while (unvisited.size > 0) {
    const u = getMinDistNode(unvisited, dist); // pick min
    unvisited.delete(u); // mark visited
    for (const [v, w] of graph[u]) { // check neighbors
      const newDist = dist[u] + w; // calculate new dist
      if (newDist < dist[v]) dist[v] = newDist; // relax
    }
  }
  return dist; // shortest paths
}`,
    codeLines: 12,
  },

  {
    id: 'topological-sort',
    name: "Topological Sort",
    category: 'graphs',
    complexity: { time: 'O(V+E)', space: 'O(V)' },
    description: "Linearly order vertices of a directed acyclic graph.",
    difficulty: 'Medium',
    code: `function topoSort(graph) {
  const inDegree = computeInDegrees(graph);
  const queue = Object.keys(graph).filter(n => inDegree[n] === 0);
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (--inDegree[neighbor] === 0) queue.push(neighbor);
    }
  }
  return order;
}`
  },
  {
    id: 'bellman-ford',
    name: "Bellman-Ford",
    category: 'graphs',
    complexity: { time: 'O(V×E)', space: 'O(V)' },
    description: "Find shortest paths from a source, handling negative weights.",
    difficulty: 'Medium',
    code: `function bellmanFord(graph, start) {
  const dist = initializeDistances(graph, start);
  const edges = flatEdges(graph);
  for (let i = 1; i < numNodes; i++) {
    let relaxed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        relaxed = true;
      }
    }
    if (!relaxed) break; // early exit
  }
}`
  },

  // Trees
  {
    id: 'bst-insert',
    name: 'BST Insertion',
    category: 'trees',
    complexity: { time: 'O(h)', space: 'O(h)' },
    description: 'Insert values into a Binary Search Tree maintaining BST property.',
    difficulty: 'Easy',
    code: `function insert(node, val) {
  if (!node) return new Node(val); // base: empty spot
  if (val < node.val)              // go left
    node.left = insert(node.left, val);
  else                             // go right
    node.right = insert(node.right, val);
  return node; // return updated tree
}`,
    codeLines: 7,
  },
  {
    id: 'inorder',
    name: 'Inorder Traversal',
    category: 'trees',
    complexity: { time: 'O(n)', space: 'O(h)' },
    description: 'Traverse Left → Root → Right; gives sorted output for BST.',
    difficulty: 'Easy',
    code: `function inorder(node) {
  if (!node) return; // base case
  inorder(node.left);  // visit left subtree
  visit(node);         // process current node
  inorder(node.right); // visit right subtree
}`,
    codeLines: 5,
  },

  // DP
  {
    id: 'fibonacci',
    name: 'Fibonacci (DP)',
    category: 'dp',
    complexity: { time: 'O(n)', space: 'O(n)' },
    description: 'Compute Fibonacci numbers bottom-up using a DP table.',
    difficulty: 'Easy',
    code: `function fibonacci(n) {
  const dp = new Array(n+1).fill(0);
  dp[0] = 0; // base case
  dp[1] = 1; // base case
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i-1] + dp[i-2]; // recurrence
  }
  return dp[n]; // answer
}`,
    codeLines: 8,
  },
  {
    id: 'knapsack',
    name: '0/1 Knapsack',
    category: 'dp',
    complexity: { time: 'O(n×W)', space: 'O(n×W)' },
    description: 'Maximize value of items fitting in a knapsack of given capacity.',
    difficulty: 'Hard',
    code: `function knapsack(w, v, W) {
  const dp = Array(n+1).fill(0)
               .map(() => Array(W+1).fill(0));
  for (let i = 1; i <= n; i++) {       // each item
    for (let c = 0; c <= W; c++) {     // each capacity
      if (w[i-1] > c)                  // can't include
        dp[i][c] = dp[i-1][c];
      else                             // include or skip
        dp[i][c] = Math.max(dp[i-1][c-w[i-1]]+v[i-1], dp[i-1][c]);
    }
  }
  return dp[n][W]; // max value
}`,
    codeLines: 12,
  },
  {
    id: 'lcs',
    name: 'Longest Common Subsequence',
    category: 'dp',
    complexity: { time: 'O(n×m)', space: 'O(n×m)' },
    description: 'Find longest subsequence common to two strings.',
    difficulty: 'Medium',
    code: `function lcs(s1, s2) {
  const m = s1.length, n = s2.length;
  const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i-1] === s2[j-1])
        dp[i][j] = dp[i-1][j-1] + 1;
      else
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
    }
  }
  return dp[m][n];
}`
  },
  {
    id: 'coin-change',
    name: 'Coin Change',
    category: 'dp',
    complexity: { time: 'O(amount × coins)', space: 'O(amount)' },
    description: 'Find min coins to make an amount.',
    difficulty: 'Medium',
    code: `function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`
  },
]
