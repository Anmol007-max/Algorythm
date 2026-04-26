const express = require('express')
const router = express.Router()

const PROBLEMS = [
  { id: 'two-sum', title: 'Two Sum', difficulty: 'Easy', category: 'searching', algorithmId: 'linear-search', tags: ['Array', 'Hash Map'], likes: 2847 },
  { id: 'binary-search-problem', title: 'Binary Search', difficulty: 'Easy', category: 'searching', algorithmId: 'binary-search', tags: ['Array', 'Binary Search'], likes: 1923 },
  { id: 'sort-colors', title: 'Sort Colors', difficulty: 'Medium', category: 'sorting', algorithmId: 'quick-sort', tags: ['Array', 'Sorting'], likes: 1654 },
  { id: 'number-of-islands', title: 'Number of Islands', difficulty: 'Medium', category: 'graphs', algorithmId: 'dfs', tags: ['DFS', 'BFS', 'Grid'], likes: 2341 },
  { id: 'climbing-stairs', title: 'Climbing Stairs', difficulty: 'Easy', category: 'dp', algorithmId: 'fibonacci', tags: ['Dynamic Programming'], likes: 3012 },
  { id: 'validate-bst', title: 'Validate Binary Search Tree', difficulty: 'Medium', category: 'trees', algorithmId: 'inorder', tags: ['Tree', 'DFS'], likes: 1789 },
  { id: 'course-schedule', title: 'Course Schedule', difficulty: 'Medium', category: 'graphs', algorithmId: 'bfs', tags: ['Graph', 'BFS'], likes: 2156 },
  { id: 'longest-common-subsequence', title: 'Longest Common Subsequence', difficulty: 'Medium', category: 'dp', algorithmId: 'knapsack', tags: ['Dynamic Programming'], likes: 1987 },
]

// GET /api/problems
router.get('/', (req, res) => {
  const { category, difficulty, search } = req.query
  let filtered = [...PROBLEMS]
  if (category) filtered = filtered.filter(p => p.category === category)
  if (difficulty) filtered = filtered.filter(p => p.difficulty === difficulty)
  if (search) filtered = filtered.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )
  res.json({ problems: filtered, total: filtered.length })
})

// GET /api/problems/:id
router.get('/:id', (req, res) => {
  const problem = PROBLEMS.find(p => p.id === req.params.id)
  if (!problem) return res.status(404).json({ error: 'Problem not found' })
  res.json(problem)
})

module.exports = router
