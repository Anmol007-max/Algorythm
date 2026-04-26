// BST Node
class BSTNode {
  constructor(val) {
    this.val = val
    this.left = null
    this.right = null
  }
}

// BST Insert Step Generator
export function bstInsertSteps(values) {
  const steps = []
  let root = null

  function cloneTree(node) {
    if (!node) return null
    const n = new BSTNode(node.val)
    n.left = cloneTree(node.left)
    n.right = cloneTree(node.right)
    return n
  }

  function treeToObj(node) {
    if (!node) return null
    return { val: node.val, left: treeToObj(node.left), right: treeToObj(node.right) }
  }

  function insertHelper(node, val, path = []) {
    if (!node) {
      const newNode = new BSTNode(val)
      steps.push({
        tree: treeToObj(root),
        inserting: val,
        path: [...path],
        inserted: val,
        explanation: `Inserting ${val}: Found empty spot. Create new node with value ${val}.`,
        codeLine: 3,
      })
      return newNode
    }

    steps.push({
      tree: treeToObj(root),
      inserting: val,
      path: [...path, node.val],
      inserted: null,
      explanation: `At node ${node.val}: ${val} < ${node.val} ? ${val < node.val ? `Yes, go LEFT.` : `No (${val} >= ${node.val}), go RIGHT.`}`,
      codeLine: val < node.val ? 1 : 2,
    })

    if (val < node.val) {
      node.left = insertHelper(node.left, val, [...path, node.val])
    } else {
      node.right = insertHelper(node.right, val, [...path, node.val])
    }
    return node
  }

  steps.push({
    tree: null,
    inserting: null,
    path: [],
    inserted: null,
    explanation: `Starting BST construction. We'll insert values [${values.join(', ')}] one by one into the Binary Search Tree.`,
    codeLine: 0,
  })

  for (const val of values) {
    steps.push({
      tree: treeToObj(root),
      inserting: val,
      path: [],
      inserted: null,
      explanation: `Inserting value ${val} into BST. Starting at root.`,
      codeLine: 1,
    })
    root = insertHelper(root, val, [])
  }

  steps.push({
    tree: treeToObj(root),
    inserting: null,
    path: [],
    inserted: null,
    explanation: `BST construction complete! The tree maintains the BST property: left < root < right at every node.`,
    codeLine: 5,
  })

  return steps
}

// Inorder Traversal Step Generator
export function inorderSteps(values) {
  const steps = []
  let root = null

  function treeToObj(node) {
    if (!node) return null
    return { val: node.val, left: treeToObj(node.left), right: treeToObj(node.right) }
  }

  function insert(node, val) {
    if (!node) return new BSTNode(val)
    if (val < node.val) node.left = insert(node.left, val)
    else node.right = insert(node.right, val)
    return node
  }

  for (const val of values) root = insert(root, val)

  const visitOrder = []
  const treeSnapshot = treeToObj(root)

  steps.push({
    tree: treeSnapshot,
    current: null,
    visitOrder: [],
    explanation: `Starting Inorder Traversal (Left → Root → Right). This gives nodes in sorted ascending order for a BST.`,
    codeLine: 0,
  })

  function inorder(node) {
    if (!node) return
    steps.push({
      tree: treeSnapshot,
      current: node.val,
      visitOrder: [...visitOrder],
      explanation: `At node ${node.val}: First, recurse into LEFT subtree.`,
      codeLine: 1,
    })
    inorder(node.left)

    visitOrder.push(node.val)
    steps.push({
      tree: treeSnapshot,
      current: node.val,
      visitOrder: [...visitOrder],
      explanation: `Visiting node ${node.val}. Inorder so far: [${visitOrder.join(', ')}].`,
      codeLine: 2,
    })

    steps.push({
      tree: treeSnapshot,
      current: node.val,
      visitOrder: [...visitOrder],
      explanation: `At node ${node.val}: Now recurse into RIGHT subtree.`,
      codeLine: 3,
    })
    inorder(node.right)
  }

  inorder(root)

  steps.push({
    tree: treeSnapshot,
    current: null,
    visitOrder: [...visitOrder],
    explanation: `Inorder Traversal complete! Result: [${visitOrder.join(' → ')}] — notice it's in sorted order!`,
    codeLine: 4,
  })

  return steps
}
