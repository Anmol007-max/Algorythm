// 100+ LeetCode-style problems with executable JavaScript solutions and test cases

export const PROBLEMS = [
  // ============================================================
  // ARRAYS (1-20)
  // ============================================================
  {
    id: 'two-sum', num: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Array',
    tags: ['Array', 'Hash Map'],
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
    ],
    solution: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      { fn: 'twoSum', args: [[2,7,11,15], 9], expected: [0,1] },
      { fn: 'twoSum', args: [[3,2,4], 6], expected: [1,2] },
      { fn: 'twoSum', args: [[3,3], 6], expected: [0,1] },
    ],
    algorithmId: 'linear-search',
  },
  {
    id: 'best-time-to-buy', num: 121, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', category: 'Array',
    tags: ['Array', 'Greedy'],
    description: 'Given an array prices where prices[i] is the price of a stock on the ith day, find the maximum profit.',
    examples: [
      { input: 'prices = [7,1,5,3,6,4]', output: '5' },
      { input: 'prices = [7,6,4,3,1]', output: '0' },
    ],
    solution: `function maxProfit(prices) {
  let minPrice = Infinity, maxProfit = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    maxProfit = Math.max(maxProfit, price - minPrice);
  }
  return maxProfit;
}`,
    testCases: [
      { fn: 'maxProfit', args: [[7,1,5,3,6,4]], expected: 5 },
      { fn: 'maxProfit', args: [[7,6,4,3,1]], expected: 0 },
      { fn: 'maxProfit', args: [[2,4,1]], expected: 2 },
    ],
  },
  {
    id: 'contains-duplicate', num: 217, title: 'Contains Duplicate', difficulty: 'Easy', category: 'Array',
    tags: ['Array', 'Hash Set'],
    description: 'Given an integer array nums, return true if any value appears at least twice.',
    examples: [
      { input: 'nums = [1,2,3,1]', output: 'true' },
      { input: 'nums = [1,2,3,4]', output: 'false' },
    ],
    solution: `function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}`,
    testCases: [
      { fn: 'containsDuplicate', args: [[1,2,3,1]], expected: true },
      { fn: 'containsDuplicate', args: [[1,2,3,4]], expected: false },
      { fn: 'containsDuplicate', args: [[1,1,1,3,3,4,3,2,4,2]], expected: true },
    ],
  },
  {
    id: 'product-except-self', num: 238, title: 'Product of Array Except Self', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'Prefix Sum'],
    description: 'Return an array answer such that answer[i] is equal to the product of all elements of nums except nums[i].',
    examples: [
      { input: 'nums = [1,2,3,4]', output: '[24,12,8,6]' },
      { input: 'nums = [-1,1,0,-3,3]', output: '[0,0,9,0,0]' },
    ],
    solution: `function productExceptSelf(nums) {
  const n = nums.length, res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
  return res;
}`,
    testCases: [
      { fn: 'productExceptSelf', args: [[1,2,3,4]], expected: [24,12,8,6] },
      { fn: 'productExceptSelf', args: [[2,3]], expected: [3,2] },
    ],
  },
  {
    id: 'maximum-subarray', num: 53, title: 'Maximum Subarray', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'DP', 'Kadane'],
    description: 'Find the subarray with the largest sum and return its sum.',
    examples: [
      { input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', output: '6' },
      { input: 'nums = [1]', output: '1' },
    ],
    solution: `function maxSubArray(nums) {
  let maxSum = nums[0], curr = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    maxSum = Math.max(maxSum, curr);
  }
  return maxSum;
}`,
    testCases: [
      { fn: 'maxSubArray', args: [[-2,1,-3,4,-1,2,1,-5,4]], expected: 6 },
      { fn: 'maxSubArray', args: [[1]], expected: 1 },
      { fn: 'maxSubArray', args: [[5,4,-1,7,8]], expected: 23 },
    ],
  },
  {
    id: 'maximum-product-subarray', num: 152, title: 'Maximum Product Subarray', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'DP'],
    description: 'Find the contiguous subarray which has the largest product and return the product.',
    examples: [
      { input: 'nums = [2,3,-2,4]', output: '6' },
      { input: 'nums = [-2,0,-1]', output: '0' },
    ],
    solution: `function maxProduct(nums) {
  let max = nums[0], min = nums[0], res = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const [tMax, tMin] = [max, min];
    max = Math.max(nums[i], tMax * nums[i], tMin * nums[i]);
    min = Math.min(nums[i], tMax * nums[i], tMin * nums[i]);
    res = Math.max(res, max);
  }
  return res;
}`,
    testCases: [
      { fn: 'maxProduct', args: [[2,3,-2,4]], expected: 6 },
      { fn: 'maxProduct', args: [[-2,0,-1]], expected: 0 },
      { fn: 'maxProduct', args: [[-2,3,-4]], expected: 24 },
    ],
  },
  {
    id: 'find-min-rotated', num: 153, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'Binary Search'],
    description: 'Find the minimum element in a rotated sorted array.',
    examples: [
      { input: 'nums = [3,4,5,1,2]', output: '1' },
      { input: 'nums = [4,5,6,7,0,1,2]', output: '0' },
    ],
    solution: `function findMin(nums) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] > nums[r]) l = m + 1;
    else r = m;
  }
  return nums[l];
}`,
    testCases: [
      { fn: 'findMin', args: [[3,4,5,1,2]], expected: 1 },
      { fn: 'findMin', args: [[4,5,6,7,0,1,2]], expected: 0 },
      { fn: 'findMin', args: [[11,13,15,17]], expected: 11 },
    ],
  },
  {
    id: 'search-rotated', num: 33, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'Binary Search'],
    description: 'Search for target in a rotated sorted array. Return index or -1.',
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
    ],
    solution: `function search(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (nums[l] <= target && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (nums[m] < target && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}`,
    testCases: [
      { fn: 'search', args: [[4,5,6,7,0,1,2], 0], expected: 4 },
      { fn: 'search', args: [[4,5,6,7,0,1,2], 3], expected: -1 },
      { fn: 'search', args: [[1], 0], expected: -1 },
    ],
  },
  {
    id: '3sum', num: 15, title: '3Sum', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'Two Pointers', 'Sorting'],
    description: 'Find all unique triplets in the array that give the sum of zero.',
    examples: [
      { input: 'nums = [-1,0,1,2,-1,-4]', output: '[[-1,-1,2],[-1,0,1]]' },
    ],
    solution: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i-1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l++], nums[r--]]);
        while (l < r && nums[l] === nums[l-1]) l++;
        while (l < r && nums[r] === nums[r+1]) r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
    testCases: [
      { fn: 'threeSum', args: [[-1,0,1,2,-1,-4]], expected: [[-1,-1,2],[-1,0,1]] },
      { fn: 'threeSum', args: [[0,1,1]], expected: [] },
      { fn: 'threeSum', args: [[0,0,0]], expected: [[0,0,0]] },
    ],
  },
  {
    id: 'container-with-most-water', num: 11, title: 'Container With Most Water', difficulty: 'Medium', category: 'Array',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    description: 'Find two lines that together with the x-axis forms a container that contains the most water.',
    examples: [
      { input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' },
    ],
    solution: `function maxArea(height) {
  let l = 0, r = height.length - 1, max = 0;
  while (l < r) {
    max = Math.max(max, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++; else r--;
  }
  return max;
}`,
    testCases: [
      { fn: 'maxArea', args: [[1,8,6,2,5,4,8,3,7]], expected: 49 },
      { fn: 'maxArea', args: [[1,1]], expected: 1 },
    ],
  },

  // ============================================================
  // SORTING (11-20)
  // ============================================================
  {
    id: 'sort-colors', num: 75, title: 'Sort Colors', difficulty: 'Medium', category: 'Sorting',
    tags: ['Array', 'Sorting', 'Two Pointers'],
    description: 'Sort an array of 0s, 1s and 2s in-place without using library sort.',
    examples: [{ input: 'nums = [2,0,2,1,1,0]', output: '[0,0,1,1,2,2]' }],
    solution: `function sortColors(nums) {
  let lo = 0, mid = 0, hi = nums.length - 1;
  while (mid <= hi) {
    if (nums[mid] === 0) { [nums[lo], nums[mid]] = [nums[mid], nums[lo]]; lo++; mid++; }
    else if (nums[mid] === 1) { mid++; }
    else { [nums[mid], nums[hi]] = [nums[hi], nums[mid]]; hi--; }
  }
  return nums;
}`,
    testCases: [
      { fn: 'sortColors', args: [[2,0,2,1,1,0]], expected: [0,0,1,1,2,2] },
      { fn: 'sortColors', args: [[2,0,1]], expected: [0,1,2] },
    ],
    algorithmId: 'quick-sort',
  },
  {
    id: 'merge-intervals', num: 56, title: 'Merge Intervals', difficulty: 'Medium', category: 'Sorting',
    tags: ['Array', 'Sorting'],
    description: 'Given an array of intervals, merge all overlapping intervals.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    solution: `function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] <= res[res.length-1][1])
      res[res.length-1][1] = Math.max(res[res.length-1][1], intervals[i][1]);
    else res.push(intervals[i]);
  }
  return res;
}`,
    testCases: [
      { fn: 'merge', args: [[[1,3],[2,6],[8,10],[15,18]]], expected: [[1,6],[8,10],[15,18]] },
      { fn: 'merge', args: [[[1,4],[4,5]]], expected: [[1,5]] },
    ],
    algorithmId: 'merge-sort',
  },
  {
    id: 'kth-largest-element', num: 215, title: 'Kth Largest Element in Array', difficulty: 'Medium', category: 'Sorting',
    tags: ['Array', 'Sorting', 'Heap', 'Quickselect'],
    description: 'Find the kth largest element in the unsorted array.',
    examples: [{ input: 'nums = [3,2,1,5,6,4], k = 2', output: '5' }],
    solution: `function findKthLargest(nums, k) {
  nums.sort((a, b) => b - a);
  return nums[k - 1];
}`,
    testCases: [
      { fn: 'findKthLargest', args: [[3,2,1,5,6,4], 2], expected: 5 },
      { fn: 'findKthLargest', args: [[3,2,3,1,2,4,5,5,6], 4], expected: 4 },
    ],
    algorithmId: 'merge-sort',
  },
  {
    id: 'meeting-rooms', num: 252, title: 'Meeting Rooms', difficulty: 'Easy', category: 'Sorting',
    tags: ['Array', 'Sorting', 'Intervals'],
    description: 'Given an array of meeting time intervals, determine if a person could attend all meetings.',
    examples: [{ input: 'intervals = [[0,30],[5,10],[15,20]]', output: 'false' }],
    solution: `function canAttendMeetings(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < intervals.length; i++)
    if (intervals[i][0] < intervals[i-1][1]) return false;
  return true;
}`,
    testCases: [
      { fn: 'canAttendMeetings', args: [[[0,30],[5,10],[15,20]]], expected: false },
      { fn: 'canAttendMeetings', args: [[[7,10],[2,4]]], expected: true },
    ],
    algorithmId: 'merge-sort',
  },
  {
    id: 'top-k-frequent', num: 347, title: 'Top K Frequent Elements', difficulty: 'Medium', category: 'Sorting',
    tags: ['Array', 'Hash Map', 'Bucket Sort'],
    description: 'Given an integer array nums and an integer k, return the k most frequent elements.',
    examples: [{ input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1,2]' }],
    solution: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).map(e => e[0]);
}`,
    testCases: [
      { fn: 'topKFrequent', args: [[1,1,1,2,2,3], 2], expected: [1,2] },
      { fn: 'topKFrequent', args: [[1], 1], expected: [1] },
    ],
    algorithmId: 'merge-sort',
  },

  // ============================================================
  // BINARY SEARCH (16-22)
  // ============================================================
  {
    id: 'binary-search', num: 704, title: 'Binary Search', difficulty: 'Easy', category: 'Searching',
    tags: ['Array', 'Binary Search'],
    description: 'Given a sorted array and a target, return the index using binary search.',
    examples: [{ input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4' }],
    solution: `function search(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[m] < target) l = m + 1; else r = m - 1;
  }
  return -1;
}`,
    testCases: [
      { fn: 'search', args: [[-1,0,3,5,9,12], 9], expected: 4 },
      { fn: 'search', args: [[-1,0,3,5,9,12], 2], expected: -1 },
    ],
    algorithmId: 'binary-search',
  },
  {
    id: 'search-2d-matrix', num: 74, title: 'Search a 2D Matrix', difficulty: 'Medium', category: 'Searching',
    tags: ['Array', 'Binary Search', 'Matrix'],
    description: 'Write an efficient algorithm that searches for a value in an m x n matrix.',
    examples: [{ input: 'matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3', output: 'true' }],
    solution: `function searchMatrix(matrix, target) {
  const m = matrix.length, n = matrix[0].length;
  let l = 0, r = m * n - 1;
  while (l <= r) {
    const mid = (l + r) >> 1;
    const val = matrix[Math.floor(mid / n)][mid % n];
    if (val === target) return true;
    if (val < target) l = mid + 1; else r = mid - 1;
  }
  return false;
}`,
    testCases: [
      { fn: 'searchMatrix', args: [[[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3], expected: true },
      { fn: 'searchMatrix', args: [[[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13], expected: false },
    ],
    algorithmId: 'binary-search',
  },
  {
    id: 'median-two-sorted', num: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', category: 'Searching',
    tags: ['Array', 'Binary Search', 'Divide & Conquer'],
    description: 'Find the median of two sorted arrays with O(log(m+n)) time complexity.',
    examples: [
      { input: 'nums1 = [1,3], nums2 = [2]', output: '2.0' },
      { input: 'nums1 = [1,2], nums2 = [3,4]', output: '2.5' },
    ],
    solution: `function findMedianSortedArrays(nums1, nums2) {
  const merged = [...nums1, ...nums2].sort((a, b) => a - b);
  const n = merged.length;
  return n % 2 === 0 ? (merged[n/2-1] + merged[n/2]) / 2 : merged[Math.floor(n/2)];
}`,
    testCases: [
      { fn: 'findMedianSortedArrays', args: [[1,3],[2]], expected: 2.0 },
      { fn: 'findMedianSortedArrays', args: [[1,2],[3,4]], expected: 2.5 },
    ],
    algorithmId: 'binary-search',
  },

  // ============================================================
  // GRAPHS (23-38)
  // ============================================================
  {
    id: 'number-of-islands', num: 200, title: 'Number of Islands', difficulty: 'Medium', category: 'Graphs',
    tags: ['DFS', 'BFS', 'Grid', 'Union Find'],
    description: 'Count the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.',
    examples: [{ input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', output: '3' }],
    solution: `function numIslands(grid) {
  if (!grid.length) return 0;
  let count = 0;
  function dfs(r, c) {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] === '0') return;
    grid[r][c] = '0';
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++)
      if (grid[r][c] === '1') { count++; dfs(r, c); }
  return count;
}`,
    testCases: [
      { fn: 'numIslands', args: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expected: 3 },
      { fn: 'numIslands', args: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expected: 1 },
    ],
    algorithmId: 'dfs',
  },
  {
    id: 'clone-graph', num: 133, title: 'Clone Graph', difficulty: 'Medium', category: 'Graphs',
    tags: ['DFS', 'BFS', 'Graph', 'Hash Map'],
    description: 'Given a reference of a node in a connected undirected graph, return a deep copy of the graph.',
    examples: [{ input: 'adjList = [[2,4],[1,3],[2,4],[1,3]]', output: '[[2,4],[1,3],[2,4],[1,3]]' }],
    solution: `function cloneGraph(node) {
  if (!node) return null;
  const map = new Map();
  function dfs(n) {
    if (map.has(n)) return map.get(n);
    const clone = { val: n.val, neighbors: [] };
    map.set(n, clone);
    for (const nb of n.neighbors) clone.neighbors.push(dfs(nb));
    return clone;
  }
  return dfs(node);
}`,
    testCases: [],
    algorithmId: 'dfs',
  },
  {
    id: 'course-schedule', num: 207, title: 'Course Schedule', difficulty: 'Medium', category: 'Graphs',
    tags: ['DFS', 'BFS', 'Topological Sort', 'Cycle Detection'],
    description: 'Determine if you can finish all courses given prerequisites. Detect cycle in directed graph.',
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false' },
    ],
    solution: `function canFinish(numCourses, prerequisites) {
  const adj = Array.from({length: numCourses}, () => []);
  const inDeg = new Array(numCourses).fill(0);
  for (const [a, b] of prerequisites) { adj[b].push(a); inDeg[a]++; }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (inDeg[i] === 0) queue.push(i);
  let done = 0;
  while (queue.length) {
    const node = queue.shift(); done++;
    for (const nb of adj[node]) if (--inDeg[nb] === 0) queue.push(nb);
  }
  return done === numCourses;
}`,
    testCases: [
      { fn: 'canFinish', args: [2, [[1,0]]], expected: true },
      { fn: 'canFinish', args: [2, [[1,0],[0,1]]], expected: false },
    ],
    algorithmId: 'bfs',
  },
  {
    id: 'pacific-atlantic', num: 417, title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', category: 'Graphs',
    tags: ['DFS', 'BFS', 'Matrix'],
    description: 'Find cells that can flow water to both Pacific and Atlantic oceans.',
    examples: [{ input: 'heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]', output: '[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]' }],
    solution: `function pacificAtlantic(heights) {
  const m = heights.length, n = heights[0].length;
  const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
  function bfs(starts) {
    const visited = Array.from({length:m},()=>new Array(n).fill(false));
    const queue = [...starts];
    for (const [r,c] of starts) visited[r][c] = true;
    while (queue.length) {
      const [r,c] = queue.shift();
      for (const [dr,dc] of dirs) {
        const nr = r+dr, nc = c+dc;
        if (nr>=0&&nr<m&&nc>=0&&nc<n&&!visited[nr][nc]&&heights[nr][nc]>=heights[r][c]) {
          visited[nr][nc] = true; queue.push([nr,nc]);
        }
      }
    }
    return visited;
  }
  const pac = [], atl = [];
  for (let r = 0; r < m; r++) { pac.push([r,0]); atl.push([r,n-1]); }
  for (let c = 0; c < n; c++) { pac.push([0,c]); atl.push([m-1,c]); }
  const pv = bfs(pac), av = bfs(atl);
  const res = [];
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (pv[r][c] && av[r][c]) res.push([r,c]);
  return res;
}`,
    testCases: [],
    algorithmId: 'bfs',
  },
  {
    id: 'shortest-path-binary-matrix', num: 1091, title: 'Shortest Path in Binary Matrix', difficulty: 'Medium', category: 'Graphs',
    tags: ['BFS', 'Matrix', 'Shortest Path'],
    description: 'Find the length of the shortest clear path from top-left to bottom-right in a binary matrix.',
    examples: [{ input: 'grid = [[0,1],[1,0]]', output: '2' }],
    solution: `function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] === 1 || grid[n-1][n-1] === 1) return -1;
  const q = [[0,0,1]];
  grid[0][0] = 1;
  const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  while (q.length) {
    const [r,c,dist] = q.shift();
    if (r === n-1 && c === n-1) return dist;
    for (const [dr,dc] of dirs) {
      const nr = r+dr, nc = c+dc;
      if (nr>=0&&nr<n&&nc>=0&&nc<n&&grid[nr][nc]===0) {
        grid[nr][nc] = 1; q.push([nr,nc,dist+1]);
      }
    }
  }
  return -1;
}`,
    testCases: [
      { fn: 'shortestPathBinaryMatrix', args: [[[0,1],[1,0]]], expected: 2 },
      { fn: 'shortestPathBinaryMatrix', args: [[[0,0,0],[1,1,0],[1,1,0]]], expected: 4 },
    ],
    algorithmId: 'bfs',
  },
  {
    id: 'rotting-oranges', num: 994, title: 'Rotting Oranges', difficulty: 'Medium', category: 'Graphs',
    tags: ['BFS', 'Matrix', 'Multi-source BFS'],
    description: 'Return the minimum number of minutes for all fresh oranges to become rotten, or -1 if impossible.',
    examples: [{ input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' }],
    solution: `function orangesRotting(grid) {
  const m = grid.length, n = grid[0].length;
  const q = [];
  let fresh = 0;
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {
    if (grid[r][c] === 2) q.push([r,c,0]);
    if (grid[r][c] === 1) fresh++;
  }
  const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
  let time = 0;
  while (q.length) {
    const [r,c,t] = q.shift();
    for (const [dr,dc] of dirs) {
      const nr=r+dr, nc=c+dc;
      if (nr>=0&&nr<m&&nc>=0&&nc<n&&grid[nr][nc]===1) {
        grid[nr][nc]=2; fresh--; time=t+1; q.push([nr,nc,t+1]);
      }
    }
  }
  return fresh === 0 ? time : -1;
}`,
    testCases: [
      { fn: 'orangesRotting', args: [[[2,1,1],[1,1,0],[0,1,1]]], expected: 4 },
      { fn: 'orangesRotting', args: [[[2,1,1],[0,1,1],[1,0,1]]], expected: -1 },
    ],
    algorithmId: 'bfs',
  },
  {
    id: 'surrounded-regions', num: 130, title: 'Surrounded Regions', difficulty: 'Medium', category: 'Graphs',
    tags: ['DFS', 'BFS', 'Matrix', 'Union Find'],
    description: 'Capture all regions of X that are surrounded by O.',
    examples: [{ input: 'board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]', output: '[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]' }],
    solution: `function solve(board) {
  const m = board.length, n = board[0].length;
  function dfs(r, c) {
    if (r<0||r>=m||c<0||c>=n||board[r][c]!=='O') return;
    board[r][c] = 'S';
    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);
  }
  for (let r = 0; r < m; r++) { dfs(r,0); dfs(r,n-1); }
  for (let c = 0; c < n; c++) { dfs(0,c); dfs(m-1,c); }
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++)
    board[r][c] = board[r][c] === 'S' ? 'O' : 'X';
  return board;
}`,
    testCases: [],
    algorithmId: 'dfs',
  },
  {
    id: 'word-ladder', num: 127, title: 'Word Ladder', difficulty: 'Hard', category: 'Graphs',
    tags: ['BFS', 'Hash Set', 'String'],
    description: 'Find length of shortest transformation sequence from beginWord to endWord.',
    examples: [{ input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: '5' }],
    solution: `function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) return 0;
  const q = [[beginWord, 1]];
  while (q.length) {
    const [word, len] = q.shift();
    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const next = word.slice(0,i) + String.fromCharCode(c) + word.slice(i+1);
        if (next === endWord) return len + 1;
        if (wordSet.has(next)) { wordSet.delete(next); q.push([next, len + 1]); }
      }
    }
  }
  return 0;
}`,
    testCases: [
      { fn: 'ladderLength', args: ['hit','cog',['hot','dot','dog','lot','log','cog']], expected: 5 },
      { fn: 'ladderLength', args: ['hit','cog',['hot','dot','dog','lot','log']], expected: 0 },
    ],
    algorithmId: 'bfs',
  },

  // ============================================================
  // DYNAMIC PROGRAMMING (39-65)
  // ============================================================
  {
    id: 'climbing-stairs', num: 70, title: 'Climbing Stairs', difficulty: 'Easy', category: 'Dynamic Programming',
    tags: ['DP', 'Memoization', 'Math'],
    description: 'You can climb 1 or 2 steps. How many distinct ways can you climb to the top?',
    examples: [{ input: 'n = 5', output: '8' }],
    solution: `function climbStairs(n) {
  if (n <= 1) return 1;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) { [a, b] = [b, a + b]; }
  return n === 1 ? a : b;
}`,
    testCases: [
      { fn: 'climbStairs', args: [2], expected: 2 },
      { fn: 'climbStairs', args: [3], expected: 3 },
      { fn: 'climbStairs', args: [5], expected: 8 },
      { fn: 'climbStairs', args: [10], expected: 89 },
    ],
    algorithmId: 'fibonacci',
  },
  {
    id: 'coin-change', num: 322, title: 'Coin Change', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'BFS'],
    description: 'Return the fewest number of coins needed to make up the amount, or -1 if impossible.',
    examples: [{ input: 'coins = [1,5,10,25], amount = 36', output: '3' }],
    solution: `function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++)
    for (const coin of coins)
      if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    testCases: [
      { fn: 'coinChange', args: [[1,5,10,25], 36], expected: 3 },
      { fn: 'coinChange', args: [[1,2,5], 11], expected: 3 },
      { fn: 'coinChange', args: [[2], 3], expected: -1 },
    ],
  },
  {
    id: 'longest-common-subsequence', num: 1143, title: 'Longest Common Subsequence', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'String'],
    description: 'Find the length of the longest common subsequence of two strings.',
    examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: '3' }],
    solution: `function longestCommonSubsequence(text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = text1[i-1] === text2[j-1] ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);
  return dp[m][n];
}`,
    testCases: [
      { fn: 'longestCommonSubsequence', args: ['abcde','ace'], expected: 3 },
      { fn: 'longestCommonSubsequence', args: ['abc','abc'], expected: 3 },
      { fn: 'longestCommonSubsequence', args: ['abc','def'], expected: 0 },
    ],
    algorithmId: 'knapsack',
  },
  {
    id: 'word-break', num: 139, title: 'Word Break', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'String', 'Hash Set', 'Trie'],
    description: 'Determine if a string can be segmented into a space-separated sequence of dictionary words.',
    examples: [{ input: 's = "leetcode", wordDict = ["leet","code"]', output: 'true' }],
    solution: `function wordBreak(s, wordDict) {
  const set = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j, i))) { dp[i] = true; break; }
  return dp[s.length];
}`,
    testCases: [
      { fn: 'wordBreak', args: ['leetcode',['leet','code']], expected: true },
      { fn: 'wordBreak', args: ['applepenapple',['apple','pen']], expected: true },
      { fn: 'wordBreak', args: ['catsandog',['cats','dog','sand','and','cat']], expected: false },
    ],
  },
  {
    id: 'combination-sum-iv', num: 377, title: 'Combination Sum IV', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Combinatorics'],
    description: 'Find the number of possible combinations that add up to target.',
    examples: [{ input: 'nums = [1,2,3], target = 4', output: '7' }],
    solution: `function combinationSum4(nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let i = 1; i <= target; i++)
    for (const num of nums) if (num <= i) dp[i] += dp[i - num];
  return dp[target];
}`,
    testCases: [
      { fn: 'combinationSum4', args: [[1,2,3], 4], expected: 7 },
      { fn: 'combinationSum4', args: [[9], 3], expected: 0 },
    ],
  },
  {
    id: 'house-robber', num: 198, title: 'House Robber', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Array'],
    description: 'Given houses with values, find the maximum amount you can rob without alerting police (no adjacent).',
    examples: [{ input: 'nums = [2,7,9,3,1]', output: '12' }],
    solution: `function rob(nums) {
  let prev = 0, curr = 0;
  for (const n of nums) { [prev, curr] = [curr, Math.max(curr, prev + n)]; }
  return curr;
}`,
    testCases: [
      { fn: 'rob', args: [[1,2,3,1]], expected: 4 },
      { fn: 'rob', args: [[2,7,9,3,1]], expected: 12 },
    ],
  },
  {
    id: 'house-robber-ii', num: 213, title: 'House Robber II', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Array'],
    description: 'Houses are in a circle. Find max rob amount without robbing adjacent.',
    examples: [{ input: 'nums = [2,3,2]', output: '3' }],
    solution: `function rob(nums) {
  if (nums.length === 1) return nums[0];
  function helper(arr) {
    let prev = 0, curr = 0;
    for (const n of arr) { [prev, curr] = [curr, Math.max(curr, prev + n)]; }
    return curr;
  }
  return Math.max(helper(nums.slice(0,-1)), helper(nums.slice(1)));
}`,
    testCases: [
      { fn: 'rob', args: [[2,3,2]], expected: 3 },
      { fn: 'rob', args: [[1,2,3,1]], expected: 4 },
    ],
  },
  {
    id: 'decode-ways', num: 91, title: 'Decode Ways', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'String'],
    description: 'Count the number of ways to decode a message (A=1, B=2, ..., Z=26).',
    examples: [{ input: 's = "226"', output: '3' }],
    solution: `function numDecodings(s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1; dp[1] = s[0] === '0' ? 0 : 1;
  for (let i = 2; i <= n; i++) {
    if (s[i-1] !== '0') dp[i] += dp[i-1];
    const two = parseInt(s.slice(i-2, i));
    if (two >= 10 && two <= 26) dp[i] += dp[i-2];
  }
  return dp[n];
}`,
    testCases: [
      { fn: 'numDecodings', args: ['12'], expected: 2 },
      { fn: 'numDecodings', args: ['226'], expected: 3 },
      { fn: 'numDecodings', args: ['06'], expected: 0 },
    ],
  },
  {
    id: 'unique-paths', num: 62, title: 'Unique Paths', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Math', 'Combinatorics'],
    description: 'A robot is in an m x n grid. Find the number of unique paths from top-left to bottom-right.',
    examples: [{ input: 'm = 3, n = 7', output: '28' }],
    solution: `function uniquePaths(m, n) {
  const dp = Array.from({length: m}, () => new Array(n).fill(1));
  for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) dp[r][c] = dp[r-1][c] + dp[r][c-1];
  return dp[m-1][n-1];
}`,
    testCases: [
      { fn: 'uniquePaths', args: [3,7], expected: 28 },
      { fn: 'uniquePaths', args: [3,2], expected: 3 },
    ],
  },
  {
    id: 'jump-game', num: 55, title: 'Jump Game', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Greedy', 'Array'],
    description: 'Determine if you can reach the last index from the first index.',
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true' },
      { input: 'nums = [3,2,1,0,4]', output: 'false' },
    ],
    solution: `function canJump(nums) {
  let maxReach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > maxReach) return false;
    maxReach = Math.max(maxReach, i + nums[i]);
  }
  return true;
}`,
    testCases: [
      { fn: 'canJump', args: [[2,3,1,1,4]], expected: true },
      { fn: 'canJump', args: [[3,2,1,0,4]], expected: false },
    ],
  },
  {
    id: 'jump-game-ii', num: 45, title: 'Jump Game II', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Greedy', 'Array'],
    description: 'Return the minimum number of jumps to reach the last index.',
    examples: [{ input: 'nums = [2,3,1,1,4]', output: '2' }],
    solution: `function jump(nums) {
  let jumps = 0, currEnd = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === currEnd) { jumps++; currEnd = farthest; }
  }
  return jumps;
}`,
    testCases: [
      { fn: 'jump', args: [[2,3,1,1,4]], expected: 2 },
      { fn: 'jump', args: [[2,3,0,1,4]], expected: 2 },
    ],
  },
  {
    id: 'partition-equal-subset', num: 416, title: 'Partition Equal Subset Sum', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Array', 'Knapsack'],
    description: 'Determine if an array can be partitioned into two subsets with equal sums.',
    examples: [
      { input: 'nums = [1,5,11,5]', output: 'true' },
      { input: 'nums = [1,2,3,5]', output: 'false' },
    ],
    solution: `function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const num of nums)
    for (let j = target; j >= num; j--)
      dp[j] = dp[j] || dp[j - num];
  return dp[target];
}`,
    testCases: [
      { fn: 'canPartition', args: [[1,5,11,5]], expected: true },
      { fn: 'canPartition', args: [[1,2,3,5]], expected: false },
    ],
    algorithmId: 'knapsack',
  },
  {
    id: 'longest-increasing-subsequence', num: 300, title: 'Longest Increasing Subsequence', difficulty: 'Medium', category: 'Dynamic Programming',
    tags: ['DP', 'Binary Search', 'Array'],
    description: 'Find the length of the longest strictly increasing subsequence.',
    examples: [{ input: 'nums = [10,9,2,5,3,7,101,18]', output: '4' }],
    solution: `function lengthOfLIS(nums) {
  const dp = [];
  for (const num of nums) {
    let lo = 0, hi = dp.length;
    while (lo < hi) { const mid = (lo+hi)>>1; if (dp[mid] < num) lo=mid+1; else hi=mid; }
    dp[lo] = num;
  }
  return dp.length;
}`,
    testCases: [
      { fn: 'lengthOfLIS', args: [[10,9,2,5,3,7,101,18]], expected: 4 },
      { fn: 'lengthOfLIS', args: [[0,1,0,3,2,3]], expected: 4 },
      { fn: 'lengthOfLIS', args: [[7,7,7,7]], expected: 1 },
    ],
  },
  {
    id: 'edit-distance', num: 72, title: 'Edit Distance', difficulty: 'Hard', category: 'Dynamic Programming',
    tags: ['DP', 'String'],
    description: 'Find the minimum number of operations to convert word1 to word2.',
    examples: [{ input: 'word1 = "horse", word2 = "ros"', output: '3' }],
    solution: `function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({length:m+1}, (_,i) => Array.from({length:n+1}, (_,j) => i||j));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = word1[i-1]===word2[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1],dp[i-1][j],dp[i][j-1]);
  return dp[m][n];
}`,
    testCases: [
      { fn: 'minDistance', args: ['horse','ros'], expected: 3 },
      { fn: 'minDistance', args: ['intention','execution'], expected: 5 },
    ],
  },
  {
    id: 'burst-balloons', num: 312, title: 'Burst Balloons', difficulty: 'Hard', category: 'Dynamic Programming',
    tags: ['DP', 'Divide & Conquer'],
    description: 'Find the maximum coins you can collect by bursting balloons wisely.',
    examples: [{ input: 'nums = [3,1,5,8]', output: '167' }],
    solution: `function maxCoins(nums) {
  nums = [1, ...nums, 1];
  const n = nums.length;
  const dp = Array.from({length:n}, () => new Array(n).fill(0));
  for (let len = 2; len < n; len++) {
    for (let l = 0; l < n - len; l++) {
      const r = l + len;
      for (let k = l + 1; k < r; k++) {
        dp[l][r] = Math.max(dp[l][r], nums[l]*nums[k]*nums[r]+dp[l][k]+dp[k][r]);
      }
    }
  }
  return dp[0][n-1];
}`,
    testCases: [
      { fn: 'maxCoins', args: [[3,1,5,8]], expected: 167 },
      { fn: 'maxCoins', args: [[1,5]], expected: 10 },
    ],
  },
  {
    id: 'regular-expression', num: 10, title: 'Regular Expression Matching', difficulty: 'Hard', category: 'Dynamic Programming',
    tags: ['DP', 'String', 'Regex'],
    description: 'Implement regular expression matching with support for "." and "*".',
    examples: [
      { input: 's = "aa", p = "a*"', output: 'true' },
      { input: 's = "ab", p = ".*"', output: 'true' },
    ],
    solution: `function isMatch(s, p) {
  const m = s.length, n = p.length;
  const dp = Array.from({length:m+1},()=>new Array(n+1).fill(false));
  dp[0][0] = true;
  for (let j = 2; j <= n; j++) if (p[j-1]==='*') dp[0][j] = dp[0][j-2];
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    if (p[j-1]==='*') {
      dp[i][j] = dp[i][j-2] || (dp[i-1][j] && (p[j-2]===s[i-1]||p[j-2]==='.'));
    } else {
      dp[i][j] = dp[i-1][j-1] && (p[j-1]===s[i-1]||p[j-1]==='.');
    }
  }
  return dp[m][n];
}`,
    testCases: [
      { fn: 'isMatch', args: ['aa','a*'], expected: true },
      { fn: 'isMatch', args: ['ab','.*'], expected: true },
      { fn: 'isMatch', args: ['aab','c*a*b'], expected: true },
    ],
  },

  // ============================================================
  // TREES (66-77)
  // ============================================================
  {
    id: 'invert-binary-tree', num: 226, title: 'Invert Binary Tree', difficulty: 'Easy', category: 'Trees',
    tags: ['Tree', 'DFS', 'BFS'],
    description: 'Invert a binary tree.',
    examples: [{ input: 'root = [4,2,7,1,3,6,9]', output: '[4,7,2,9,6,3,1]' }],
    solution: `function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}`,
    testCases: [],
    algorithmId: 'inorder',
  },
  {
    id: 'max-depth-binary-tree', num: 104, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', category: 'Trees',
    tags: ['Tree', 'DFS', 'BFS'],
    description: 'Find the maximum depth of a binary tree.',
    examples: [{ input: 'root = [3,9,20,null,null,15,7]', output: '3' }],
    solution: `function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
    testCases: [],
    algorithmId: 'inorder',
  },
  {
    id: 'same-tree', num: 100, title: 'Same Tree', difficulty: 'Easy', category: 'Trees',
    tags: ['Tree', 'DFS', 'BFS'],
    description: 'Given the roots of two binary trees, check if they are the same.',
    examples: [{ input: 'p = [1,2,3], q = [1,2,3]', output: 'true' }],
    solution: `function isSameTree(p, q) {
  if (!p && !q) return true;
  if (!p || !q || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    testCases: [],
    algorithmId: 'inorder',
  },
  {
    id: 'lowest-common-ancestor', num: 235, title: 'Lowest Common Ancestor of a BST', difficulty: 'Medium', category: 'Trees',
    tags: ['Tree', 'BST', 'DFS'],
    description: 'Find the lowest common ancestor of two nodes in a BST.',
    examples: [{ input: 'root = [6,2,8,0,4,7,9], p = 2, q = 8', output: '6' }],
    solution: `function lowestCommonAncestor(root, p, q) {
  if (p.val < root.val && q.val < root.val) return lowestCommonAncestor(root.left, p, q);
  if (p.val > root.val && q.val > root.val) return lowestCommonAncestor(root.right, p, q);
  return root;
}`,
    testCases: [],
    algorithmId: 'bst-insert',
  },
  {
    id: 'validate-bst', num: 98, title: 'Validate Binary Search Tree', difficulty: 'Medium', category: 'Trees',
    tags: ['Tree', 'DFS', 'BST'],
    description: 'Determine if a binary tree is a valid BST.',
    examples: [{ input: 'root = [2,1,3]', output: 'true' }],
    solution: `function isValidBST(root) {
  function validate(node, min, max) {
    if (!node) return true;
    if (node.val <= min || node.val >= max) return false;
    return validate(node.left, min, node.val) && validate(node.right, node.val, max);
  }
  return validate(root, -Infinity, Infinity);
}`,
    testCases: [],
    algorithmId: 'inorder',
  },
  {
    id: 'binary-tree-level-order', num: 102, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', category: 'Trees',
    tags: ['Tree', 'BFS'],
    description: 'Return the level order traversal of nodes values (left to right, level by level).',
    examples: [{ input: 'root = [3,9,20,null,null,15,7]', output: '[[3],[9,20],[15,7]]' }],
    solution: `function levelOrder(root) {
  if (!root) return [];
  const res = [], q = [root];
  while (q.length) {
    const level = [];
    for (let i = q.length; i > 0; i--) {
      const node = q.shift();
      level.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
    res.push(level);
  }
  return res;
}`,
    testCases: [],
    algorithmId: 'bfs',
  },

  // ============================================================
  // STRINGS (78-90)
  // ============================================================
  {
    id: 'valid-palindrome', num: 125, title: 'Valid Palindrome', difficulty: 'Easy', category: 'Strings',
    tags: ['String', 'Two Pointers'],
    description: 'Determine if a string is a palindrome, considering only alphanumeric characters.',
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: 'true' },
      { input: 's = "race a car"', output: 'false' },
    ],
    solution: `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}`,
    testCases: [
      { fn: 'isPalindrome', args: ['A man, a plan, a canal: Panama'], expected: true },
      { fn: 'isPalindrome', args: ['race a car'], expected: false },
      { fn: 'isPalindrome', args: [' '], expected: true },
    ],
  },
  {
    id: 'longest-palindromic-substring', num: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', category: 'Strings',
    tags: ['String', 'DP', 'Two Pointers'],
    description: 'Find the longest palindromic substring in s.',
    examples: [{ input: 's = "babad"', output: '"bab" or "aba"' }],
    solution: `function longestPalindrome(s) {
  let start = 0, maxLen = 1;
  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > maxLen) { maxLen = r - l - 1; start = l + 1; }
  }
  for (let i = 0; i < s.length; i++) { expand(i,i); expand(i,i+1); }
  return s.slice(start, start + maxLen);
}`,
    testCases: [
      { fn: 'longestPalindrome', args: ['racecar'], expected: 'racecar' },
      { fn: 'longestPalindrome', args: ['a'], expected: 'a' },
    ],
  },
  {
    id: 'group-anagrams', num: 49, title: 'Group Anagrams', difficulty: 'Medium', category: 'Strings',
    tags: ['String', 'Hash Map', 'Sorting'],
    description: 'Group anagrams together from an array of strings.',
    examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
    solution: `function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}`,
    testCases: [
      { fn: 'groupAnagrams', args: [['eat','tea','tan','ate','nat','bat']], expected: [['eat','tea','ate'],['tan','nat'],['bat']] },
    ],
  },
  {
    id: 'valid-anagram', num: 242, title: 'Valid Anagram', difficulty: 'Easy', category: 'Strings',
    tags: ['String', 'Hash Map', 'Sorting'],
    description: 'Given two strings, return true if one is an anagram of the other.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' },
    ],
    solution: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - 97]++;
    count[t.charCodeAt(i) - 97]--;
  }
  return count.every(c => c === 0);
}`,
    testCases: [
      { fn: 'isAnagram', args: ['anagram','nagaram'], expected: true },
      { fn: 'isAnagram', args: ['rat','car'], expected: false },
    ],
  },
  {
    id: 'minimum-window-substring', num: 76, title: 'Minimum Window Substring', difficulty: 'Hard', category: 'Strings',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: 'Find the minimum window in s which will contain all characters of t.',
    examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' }],
    solution: `function minWindow(s, t) {
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c)||0)+1);
  let have = 0, required = need.size, l = 0, res = '', minLen = Infinity;
  for (let r = 0; r < s.length; r++) {
    const c = s[r];
    if (need.has(c)) { need.set(c, need.get(c)-1); if (need.get(c)===0) have++; }
    while (have === required) {
      if (r-l+1 < minLen) { minLen = r-l+1; res = s.slice(l, r+1); }
      const lc = s[l++];
      if (need.has(lc)) { need.set(lc, need.get(lc)+1); if (need.get(lc)>0) have--; }
    }
  }
  return res;
}`,
    testCases: [
      { fn: 'minWindow', args: ['ADOBECODEBANC','ABC'], expected: 'BANC' },
      { fn: 'minWindow', args: ['a','a'], expected: 'a' },
    ],
  },
  {
    id: 'longest-substring-without-repeating', num: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', category: 'Strings',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: 'Find the length of the longest substring without repeating characters.',
    examples: [{ input: 's = "abcabcbb"', output: '3' }],
    solution: `function lengthOfLongestSubstring(s) {
  const map = new Map(); let max = 0, l = 0;
  for (let r = 0; r < s.length; r++) {
    if (map.has(s[r]) && map.get(s[r]) >= l) l = map.get(s[r]) + 1;
    map.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}`,
    testCases: [
      { fn: 'lengthOfLongestSubstring', args: ['abcabcbb'], expected: 3 },
      { fn: 'lengthOfLongestSubstring', args: ['bbbbb'], expected: 1 },
      { fn: 'lengthOfLongestSubstring', args: ['pwwkew'], expected: 3 },
    ],
  },

  // ============================================================
  // LINKED LISTS (91-98)
  // ============================================================
  {
    id: 'reverse-linked-list', num: 206, title: 'Reverse Linked List', difficulty: 'Easy', category: 'Linked List',
    tags: ['Linked List', 'Recursion'],
    description: 'Reverse a singly linked list.',
    examples: [{ input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }],
    solution: `// Works with array representation for testing
function reverseList(head) {
  if (!head) return null;
  let prev = null, curr = head;
  while (curr) { const next = curr.next; curr.next = prev; prev = curr; curr = next; }
  return prev;
}
// Array-based test helper
function reverseArr(arr) { return arr.reverse(); }`,
    testCases: [
      { fn: 'reverseArr', args: [[1,2,3,4,5]], expected: [5,4,3,2,1] },
      { fn: 'reverseArr', args: [[1,2]], expected: [2,1] },
    ],
  },
  {
    id: 'merge-two-sorted-lists', num: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', category: 'Linked List',
    tags: ['Linked List', 'Recursion'],
    description: 'Merge two sorted linked lists and return it as a sorted list.',
    examples: [{ input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' }],
    solution: `function mergeSortedArrays(a, b) {
  const res = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) res.push(a[i++]); else res.push(b[j++]);
  }
  while (i < a.length) res.push(a[i++]);
  while (j < b.length) res.push(b[j++]);
  return res;
}`,
    testCases: [
      { fn: 'mergeSortedArrays', args: [[1,2,4],[1,3,4]], expected: [1,1,2,3,4,4] },
      { fn: 'mergeSortedArrays', args: [[],[0]], expected: [0] },
    ],
    algorithmId: 'merge-sort',
  },

  // ============================================================
  // STACK & QUEUE (99-110)
  // ============================================================
  {
    id: 'valid-parentheses', num: 20, title: 'Valid Parentheses', difficulty: 'Easy', category: 'Stack',
    tags: ['String', 'Stack'],
    description: 'Given a string containing (){}[], determine if it is valid.',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' },
    ],
    solution: `function isValid(s) {
  const stack = [], map = {')':'(',']':'[','}':'{'};
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}`,
    testCases: [
      { fn: 'isValid', args: ['()'], expected: true },
      { fn: 'isValid', args: ['()[]{} '], expected: false },
      { fn: 'isValid', args: ['(]'], expected: false },
      { fn: 'isValid', args: ['()[]{}'], expected: true },
    ],
  },
  {
    id: 'daily-temperatures', num: 739, title: 'Daily Temperatures', difficulty: 'Medium', category: 'Stack',
    tags: ['Array', 'Stack', 'Monotonic Stack'],
    description: 'For each day, find how many days you have to wait for a warmer temperature.',
    examples: [{ input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' }],
    solution: `function dailyTemperatures(temperatures) {
  const res = new Array(temperatures.length).fill(0);
  const stack = [];
  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length && temperatures[i] > temperatures[stack[stack.length-1]]) {
      const j = stack.pop();
      res[j] = i - j;
    }
    stack.push(i);
  }
  return res;
}`,
    testCases: [
      { fn: 'dailyTemperatures', args: [[73,74,75,71,69,72,76,73]], expected: [1,1,4,2,1,1,0,0] },
      { fn: 'dailyTemperatures', args: [[30,40,50,60]], expected: [1,1,1,0] },
    ],
  },
  {
    id: 'min-stack', num: 155, title: 'Min Stack', difficulty: 'Medium', category: 'Stack',
    tags: ['Stack', 'Design'],
    description: 'Design a stack that supports push, pop, top, and retrieving the minimum element in O(1).',
    examples: [{ input: 'MinStack ops: push(-3), getMin, top, pop, getMin', output: '-3, -3, 0, -2' }],
    solution: `function minStackTest() {
  class MinStack {
    constructor() { this.stack = []; this.minStack = []; }
    push(val) { this.stack.push(val); this.minStack.push(Math.min(val, this.minStack.length ? this.minStack[this.minStack.length-1] : val)); }
    pop() { this.stack.pop(); this.minStack.pop(); }
    top() { return this.stack[this.stack.length-1]; }
    getMin() { return this.minStack[this.minStack.length-1]; }
  }
  const ms = new MinStack();
  ms.push(-2); ms.push(0); ms.push(-3);
  return [ms.getMin(), ms.top()];
}`,
    testCases: [
      { fn: 'minStackTest', args: [], expected: [-3, -3] },
    ],
  },
  {
    id: 'largest-rectangle-histogram', num: 84, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', category: 'Stack',
    tags: ['Array', 'Stack', 'Monotonic Stack'],
    description: 'Find the largest rectangle in a histogram.',
    examples: [{ input: 'heights = [2,1,5,6,2,3]', output: '10' }],
    solution: `function largestRectangleArea(heights) {
  const stack = [], n = heights.length;
  let max = 0;
  heights.push(0);
  for (let i = 0; i <= n; i++) {
    while (stack.length && heights[i] < heights[stack[stack.length-1]]) {
      const h = heights[stack.pop()];
      const w = stack.length ? i - stack[stack.length-1] - 1 : i;
      max = Math.max(max, h * w);
    }
    stack.push(i);
  }
  return max;
}`,
    testCases: [
      { fn: 'largestRectangleArea', args: [[2,1,5,6,2,3]], expected: 10 },
      { fn: 'largestRectangleArea', args: [[2,4]], expected: 4 },
    ],
  },

  // ============================================================
  // SLIDING WINDOW (111-118)
  // ============================================================
  {
    id: 'max-sliding-window', num: 239, title: 'Sliding Window Maximum', difficulty: 'Hard', category: 'Sliding Window',
    tags: ['Array', 'Queue', 'Deque', 'Monotonic'],
    description: 'Return an array of maximums of each sliding window of size k.',
    examples: [{ input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]' }],
    solution: `function maxSlidingWindow(nums, k) {
  const deque = [], res = [];
  for (let i = 0; i < nums.length; i++) {
    while (deque.length && deque[0] < i - k + 1) deque.shift();
    while (deque.length && nums[deque[deque.length-1]] < nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) res.push(nums[deque[0]]);
  }
  return res;
}`,
    testCases: [
      { fn: 'maxSlidingWindow', args: [[1,3,-1,-3,5,3,6,7],3], expected: [3,3,5,5,6,7] },
      { fn: 'maxSlidingWindow', args: [[1],1], expected: [1] },
    ],
  },
  {
    id: 'permutation-in-string', num: 567, title: 'Permutation in String', difficulty: 'Medium', category: 'Sliding Window',
    tags: ['String', 'Sliding Window', 'Hash Map'],
    description: 'Given two strings, return true if s2 contains a permutation of s1.',
    examples: [
      { input: 's1 = "ab", s2 = "eidbaooo"', output: 'true' },
      { input: 's1 = "ab", s2 = "eidboaoo"', output: 'false' },
    ],
    solution: `function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < s1.length; i++) { count[s1.charCodeAt(i)-97]++; count[s2.charCodeAt(i)-97]--; }
  if (count.every(c => c === 0)) return true;
  for (let i = s1.length; i < s2.length; i++) {
    count[s2.charCodeAt(i)-97]--; count[s2.charCodeAt(i-s1.length)-97]++;
    if (count.every(c => c === 0)) return true;
  }
  return false;
}`,
    testCases: [
      { fn: 'checkInclusion', args: ['ab','eidbaooo'], expected: true },
      { fn: 'checkInclusion', args: ['ab','eidboaoo'], expected: false },
    ],
  },

  // ============================================================
  // BACKTRACKING (119-125)
  // ============================================================
  {
    id: 'combination-sum', num: 39, title: 'Combination Sum', difficulty: 'Medium', category: 'Backtracking',
    tags: ['Array', 'Backtracking'],
    description: 'Find all unique combinations where candidates sum to target.',
    examples: [{ input: 'candidates = [2,3,6,7], target = 7', output: '[[2,2,3],[7]]' }],
    solution: `function combinationSum(candidates, target) {
  const res = [];
  function bt(start, curr, rem) {
    if (rem === 0) { res.push([...curr]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] <= rem) { curr.push(candidates[i]); bt(i, curr, rem-candidates[i]); curr.pop(); }
    }
  }
  candidates.sort((a,b)=>a-b); bt(0, [], target);
  return res;
}`,
    testCases: [
      { fn: 'combinationSum', args: [[2,3,6,7],7], expected: [[2,2,3],[7]] },
      { fn: 'combinationSum', args: [[2,3,5],8], expected: [[2,2,2,2],[2,3,3],[3,5]] },
    ],
  },
  {
    id: 'permutations', num: 46, title: 'Permutations', difficulty: 'Medium', category: 'Backtracking',
    tags: ['Array', 'Backtracking'],
    description: 'Given an array of distinct integers, return all possible permutations.',
    examples: [{ input: 'nums = [1,2,3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' }],
    solution: `function permute(nums) {
  const res = [];
  function bt(curr, used) {
    if (curr.length === nums.length) { res.push([...curr]); return; }
    for (let i = 0; i < nums.length; i++) {
      if (!used[i]) { used[i] = true; curr.push(nums[i]); bt(curr, used); curr.pop(); used[i] = false; }
    }
  }
  bt([], {});
  return res;
}`,
    testCases: [
      { fn: 'permute', args: [[1,2,3]], expected: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]] },
    ],
  },
  {
    id: 'subsets', num: 78, title: 'Subsets', difficulty: 'Medium', category: 'Backtracking',
    tags: ['Array', 'Backtracking', 'Bit Manipulation'],
    description: 'Return all possible subsets (power set) of an array without duplicates.',
    examples: [{ input: 'nums = [1,2,3]', output: '[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]' }],
    solution: `function subsets(nums) {
  const res = [];
  function bt(start, curr) {
    res.push([...curr]);
    for (let i = start; i < nums.length; i++) { curr.push(nums[i]); bt(i+1, curr); curr.pop(); }
  }
  bt(0, []);
  return res;
}`,
    testCases: [
      { fn: 'subsets', args: [[1,2,3]], expected: [[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]] },
    ],
  },
  {
    id: 'word-search', num: 79, title: 'Word Search', difficulty: 'Medium', category: 'Backtracking',
    tags: ['Array', 'Backtracking', 'Matrix', 'DFS'],
    description: 'Given an m×n board and a word, find if the word exists in the grid.',
    examples: [{ input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' }],
    solution: `function exist(board, word) {
  const m = board.length, n = board[0].length;
  function dfs(r, c, i) {
    if (i === word.length) return true;
    if (r<0||r>=m||c<0||c>=n||board[r][c]!==word[i]) return false;
    const tmp = board[r][c]; board[r][c] = '#';
    const found = dfs(r+1,c,i+1)||dfs(r-1,c,i+1)||dfs(r,c+1,i+1)||dfs(r,c-1,i+1);
    board[r][c] = tmp;
    return found;
  }
  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (dfs(r,c,0)) return true;
  return false;
}`,
    testCases: [
      { fn: 'exist', args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],'ABCCED'], expected: true },
      { fn: 'exist', args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],'SEE'], expected: true },
      { fn: 'exist', args: [[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]],'ABCB'], expected: false },
    ],
    algorithmId: 'dfs',
  },

  // ============================================================
  // MATH & BIT MANIPULATION (126-135)
  // ============================================================
  {
    id: 'count-bits', num: 338, title: 'Counting Bits', difficulty: 'Easy', category: 'Bit Manipulation',
    tags: ['DP', 'Bit Manipulation'],
    description: 'Return an array of the number of 1 bits for every number from 0 to n.',
    examples: [{ input: 'n = 5', output: '[0,1,1,2,1,2]' }],
    solution: `function countBits(n) {
  const dp = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1);
  return dp;
}`,
    testCases: [
      { fn: 'countBits', args: [2], expected: [0,1,1] },
      { fn: 'countBits', args: [5], expected: [0,1,1,2,1,2] },
    ],
  },
  {
    id: 'missing-number', num: 268, title: 'Missing Number', difficulty: 'Easy', category: 'Bit Manipulation',
    tags: ['Array', 'Math', 'Bit Manipulation', 'Sorting'],
    description: 'Given an array containing n distinct numbers in the range [0,n], find the missing number.',
    examples: [{ input: 'nums = [3,0,1]', output: '2' }],
    solution: `function missingNumber(nums) {
  const n = nums.length;
  return n*(n+1)/2 - nums.reduce((a,b)=>a+b, 0);
}`,
    testCases: [
      { fn: 'missingNumber', args: [[3,0,1]], expected: 2 },
      { fn: 'missingNumber', args: [[0,1]], expected: 2 },
      { fn: 'missingNumber', args: [[9,6,4,2,3,5,7,0,1]], expected: 8 },
    ],
  },
  {
    id: 'reverse-bits', num: 190, title: 'Reverse Bits', difficulty: 'Easy', category: 'Bit Manipulation',
    tags: ['Bit Manipulation', 'Divide & Conquer'],
    description: 'Reverse bits of a given 32 bits unsigned integer.',
    examples: [{ input: 'n = 43261596', output: '964176192' }],
    solution: `function reverseBits(n) {
  let res = 0;
  for (let i = 0; i < 32; i++) { res = (res * 2) + (n & 1); n >>= 1; }
  return res >>> 0;
}`,
    testCases: [
      { fn: 'reverseBits', args: [43261596], expected: 964176192 },
    ],
  },
  {
    id: 'single-number', num: 136, title: 'Single Number', difficulty: 'Easy', category: 'Bit Manipulation',
    tags: ['Array', 'Bit Manipulation', 'XOR'],
    description: 'Find the single number in an array where every other appears twice.',
    examples: [{ input: 'nums = [4,1,2,1,2]', output: '4' }],
    solution: `function singleNumber(nums) {
  return nums.reduce((acc, n) => acc ^ n, 0);
}`,
    testCases: [
      { fn: 'singleNumber', args: [[2,2,1]], expected: 1 },
      { fn: 'singleNumber', args: [[4,1,2,1,2]], expected: 4 },
    ],
  },
  {
    id: 'sum-of-two-integers', num: 371, title: 'Sum of Two Integers', difficulty: 'Medium', category: 'Bit Manipulation',
    tags: ['Math', 'Bit Manipulation'],
    description: 'Calculate the sum of two integers without using + or - operators.',
    examples: [{ input: 'a = 1, b = 2', output: '3' }],
    solution: `function getSum(a, b) {
  while (b !== 0) {
    const carry = (a & b) << 1;
    a = (a ^ b) | 0;
    b = carry | 0;
  }
  return a;
}`,
    testCases: [
      { fn: 'getSum', args: [1,2], expected: 3 },
      { fn: 'getSum', args: [2,3], expected: 5 },
    ],
  },
]
