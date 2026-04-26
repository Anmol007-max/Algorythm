// ── BFS ─────────────────────────────────────────────────────────────
export function bfsSteps(graph, startNode) {
  const steps = []
  const visited = new Set()
  const queue = [startNode]
  visited.add(startNode)
  const visitOrder = []

  steps.push({
    visited: [],
    queue: [startNode],
    current: null,
    description: `Starting BFS from node "${startNode}". Initialize queue with [${startNode}] and mark it visited.`,
    codeLine: 0,
  })

  while (queue.length > 0) {
    const node = queue.shift()
    visitOrder.push(node)

    steps.push({
      visited: [...visited],
      queue: [...queue],
      current: node,
      description: `Dequeue "${node}". Visit it. BFS order so far: [${visitOrder.join(' → ')}].`,
      codeLine: 2,
    })

    const neighbors = (graph[node] || []).slice().sort()
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
        steps.push({
          visited: [...visited],
          queue: [...queue],
          current: node,
          description: `Neighbor "${neighbor}" is unvisited — enqueue it. Queue: [${queue.join(', ')}].`,
          codeLine: 3,
        })
      } else {
        steps.push({
          visited: [...visited],
          queue: [...queue],
          current: node,
          description: `Neighbor "${neighbor}" already visited — skip.`,
          codeLine: 4,
        })
      }
    }
  }

  steps.push({
    visited: [...visited],
    queue: [],
    current: null,
    description: `BFS complete! Visited all reachable nodes: [${visitOrder.join(' → ')}].`,
    codeLine: 5,
  })

  return steps
}

// ── DFS ─────────────────────────────────────────────────────────────
export function dfsSteps(graph, startNode) {
  const steps = []
  const visited = new Set()
  const visitOrder = []
  const stack = []

  steps.push({
    visited: [],
    stack: [startNode],
    current: null,
    description: `Starting DFS from node "${startNode}". We'll explore as deeply as possible before backtracking.`,
    codeLine: 0,
  })

  function dfsHelper(node, parent) {
    visited.add(node)
    visitOrder.push(node)
    stack.push(node)

    steps.push({
      visited: [...visited],
      stack: [...stack],
      current: node,
      description: `Visit "${node}". DFS order: [${visitOrder.join(' → ')}]. Stack depth: ${stack.length}.`,
      codeLine: 2,
    })

    const neighbors = (graph[node] || []).slice().sort()
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        steps.push({
          visited: [...visited],
          stack: [...stack],
          current: node,
          description: `From "${node}" explore unvisited neighbor "${neighbor}".`,
          codeLine: 3,
        })
        dfsHelper(neighbor, node)
      }
    }

    stack.pop()
    steps.push({
      visited: [...visited],
      stack: [...stack],
      current: node,
      description: `Backtrack from "${node}". Stack: [${stack.join(', ') || 'empty'}].`,
      codeLine: 4,
    })
  }

  dfsHelper(startNode, null)

  steps.push({
    visited: [...visited],
    stack: [],
    current: null,
    description: `DFS complete! Traversal order: [${visitOrder.join(' → ')}].`,
    codeLine: 5,
  })

  return steps
}

// ── DIJKSTRA (weighted graph: { A:[['B',4],['C',2]], ... }) ─────────
export function dijkstraSteps(graph, startNode) {
  const steps = []
  const dist = {}
  const visited = new Set()
  const prev = {}

  const nodes = Object.keys(graph)
  for (const node of nodes) {
    dist[node] = Infinity
    prev[node] = null
  }
  dist[startNode] = 0

  steps.push({
    dist: { ...dist },
    visited: [],
    current: null,
    description: `Dijkstra from "${startNode}". Init distances: all = ∞ except ${startNode} = 0.`,
    codeLine: 0,
  })

  const unvisited = new Set(nodes)

  while (unvisited.size > 0) {
    // Pick unvisited node with min distance
    let u = null
    for (const node of unvisited) {
      if (u === null || dist[node] < dist[u]) u = node
    }

    if (dist[u] === Infinity) break

    unvisited.delete(u)
    visited.add(u)

    steps.push({
      dist: { ...dist },
      visited: [...visited],
      current: u,
      description: `Pick "${u}" (dist = ${dist[u]}). Mark visited. Remaining: [${[...unvisited].join(', ')}].`,
      codeLine: 2,
    })

    for (const [neighbor, weight] of (graph[u] || [])) {
      const newDist = dist[u] + weight

      steps.push({
        dist: { ...dist },
        visited: [...visited],
        current: u,
        description: `Edge ${u}→${neighbor} (w=${weight}): ${dist[u]}+${weight}=${newDist} vs current dist[${neighbor}]=${dist[neighbor] === Infinity ? '∞' : dist[neighbor]}.`,
        codeLine: 3,
      })

      if (newDist < dist[neighbor]) {
        dist[neighbor] = newDist
        prev[neighbor] = u
        steps.push({
          dist: { ...dist },
          visited: [...visited],
          current: u,
          description: `Relaxed! dist[${neighbor}] updated to ${newDist} via "${u}".`,
          codeLine: 4,
        })
      }
    }
  }

  steps.push({
    dist: { ...dist },
    visited: [...visited],
    current: null,
    description: `Dijkstra complete! Shortest paths from "${startNode}": ${nodes.map(k => `${k}=${dist[k]}`).join(', ')}.`,
    codeLine: 5,
  })

  return steps
}

// ── TOPOLOGICAL SORT (Kahn's BFS) ───────────────────────────────────
export function topoSortSteps(graph) {
  const steps = []
  const inDeg = {}
  const nodes = Object.keys(graph)

  for (const n of nodes) inDeg[n] = 0
  for (const n of nodes)
    for (const nb of (graph[n] || [])) inDeg[nb] = (inDeg[nb] || 0) + 1

  const queue = nodes.filter(n => inDeg[n] === 0)
  const order = []
  const processed = new Set()

  steps.push({
    visited: [],
    queue: [...queue],
    current: null,
    inDeg: { ...inDeg },
    description: `Kahn's Topological Sort. Start with nodes having in-degree 0: [${queue.join(', ')}].`,
    codeLine: 0,
  })

  while (queue.length > 0) {
    const node = queue.shift()
    order.push(node)
    processed.add(node)

    steps.push({
      visited: [...processed],
      queue: [...queue],
      current: node,
      inDeg: { ...inDeg },
      description: `Process "${node}". Topological order so far: [${order.join(' → ')}].`,
      codeLine: 2,
    })

    for (const nb of (graph[node] || [])) {
      inDeg[nb]--
      steps.push({
        visited: [...processed],
        queue: [...queue],
        current: node,
        inDeg: { ...inDeg },
        description: `Reduce in-degree of "${nb}" to ${inDeg[nb]}.${inDeg[nb] === 0 ? ` In-degree = 0 → enqueue!` : ''}`,
        codeLine: 3,
      })
      if (inDeg[nb] === 0) queue.push(nb)
    }
  }

  const hasCycle = order.length < nodes.length
  steps.push({
    visited: [...processed],
    queue: [],
    current: null,
    inDeg: { ...inDeg },
    description: hasCycle
      ? `Cycle detected! Only processed ${order.length}/${nodes.length} nodes.`
      : `Topological Sort complete! Order: [${order.join(' → ')}].`,
    codeLine: 5,
  })

  return steps
}

// ── BELLMAN-FORD ─────────────────────────────────────────────────────
export function bellmanFordSteps(graph, startNode) {
  const steps = []
  const nodes = Object.keys(graph)
  const dist = {}
  for (const n of nodes) dist[n] = Infinity
  dist[startNode] = 0

  steps.push({
    dist: { ...dist },
    visited: [],
    current: null,
    description: `Bellman-Ford from "${startNode}". Init all distances = ∞ except start = 0. Runs V-1 = ${nodes.length - 1} relaxation passes.`,
    codeLine: 0,
  })

  const edges = []
  for (const u of nodes)
    for (const [v, w] of (graph[u] || []))
      edges.push([u, v, w])

  for (let pass = 1; pass <= nodes.length - 1; pass++) {
    let relaxed = false
    steps.push({
      dist: { ...dist },
      visited: [],
      current: null,
      description: `Pass ${pass}/${nodes.length - 1}: Relax all ${edges.length} edges.`,
      codeLine: 1,
    })

    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w
        relaxed = true
        steps.push({
          dist: { ...dist },
          visited: [],
          current: u,
          description: `Edge ${u}→${v} (w=${w}): Relaxed! dist[${v}] = ${dist[v]}.`,
          codeLine: 3,
        })
      }
    }
    if (!relaxed) {
      steps.push({
        dist: { ...dist },
        visited: [],
        current: null,
        description: `No relaxations in pass ${pass} — early termination! Algorithm converged.`,
        codeLine: 4,
      })
      break
    }
  }

  // Check negative cycle
  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
      steps.push({
        dist: { ...dist },
        visited: [],
        current: null,
        description: `Negative cycle detected at edge ${u}→${v}!`,
        codeLine: 5,
      })
      return steps
    }
  }

  steps.push({
    dist: { ...dist },
    visited: [...nodes],
    current: null,
    description: `Bellman-Ford complete! Distances from "${startNode}": ${nodes.map(k => `${k}=${dist[k]}`).join(', ')}.`,
    codeLine: 5,
  })
  return steps
}
