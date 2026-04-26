const express = require('express')
const router = express.Router()

const ALGORITHMS = [
  { id: 'bubble-sort', name: 'Bubble Sort', category: 'sorting', complexity: { time: 'O(n²)', space: 'O(1)' } },
  { id: 'merge-sort', name: 'Merge Sort', category: 'sorting', complexity: { time: 'O(n log n)', space: 'O(n)' } },
  { id: 'quick-sort', name: 'Quick Sort', category: 'sorting', complexity: { time: 'O(n log n) avg', space: 'O(log n)' } },
  { id: 'linear-search', name: 'Linear Search', category: 'searching', complexity: { time: 'O(n)', space: 'O(1)' } },
  { id: 'binary-search', name: 'Binary Search', category: 'searching', complexity: { time: 'O(log n)', space: 'O(1)' } },
  { id: 'bfs', name: 'Breadth-First Search', category: 'graphs', complexity: { time: 'O(V+E)', space: 'O(V)' } },
  { id: 'dfs', name: 'Depth-First Search', category: 'graphs', complexity: { time: 'O(V+E)', space: 'O(V)' } },
  { id: 'dijkstra', name: "Dijkstra's Algorithm", category: 'graphs', complexity: { time: 'O((V+E) log V)', space: 'O(V)' } },
  { id: 'bst-insert', name: 'BST Insertion', category: 'trees', complexity: { time: 'O(h)', space: 'O(h)' } },
  { id: 'inorder', name: 'Inorder Traversal', category: 'trees', complexity: { time: 'O(n)', space: 'O(h)' } },
  { id: 'fibonacci', name: 'Fibonacci (DP)', category: 'dp', complexity: { time: 'O(n)', space: 'O(n)' } },
  { id: 'knapsack', name: '0/1 Knapsack', category: 'dp', complexity: { time: 'O(n×W)', space: 'O(n×W)' } },
]

// GET /api/algorithms
router.get('/', (req, res) => {
  const { category } = req.query
  const filtered = category
    ? ALGORITHMS.filter(a => a.category === category)
    : ALGORITHMS
  res.json({ algorithms: filtered, total: filtered.length })
})

// GET /api/algorithms/:id
router.get('/:id', (req, res) => {
  const algo = ALGORITHMS.find(a => a.id === req.params.id)
  if (!algo) return res.status(404).json({ error: 'Algorithm not found' })
  res.json(algo)
})

module.exports = router
