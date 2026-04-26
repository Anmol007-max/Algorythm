// Linear Search step generator
export function linearSearchSteps(arr, target) {
  const steps = []

  steps.push({
    array: [...arr],
    current: -1,
    found: -1,
    searched: [],
    explanation: `Starting Linear Search for target ${target} in [${arr.join(', ')}]. We'll check each element one by one.`,
    codeLine: 0,
  })

  for (let i = 0; i < arr.length; i++) {
    steps.push({
      array: [...arr],
      current: i,
      found: -1,
      searched: Array.from({ length: i }, (_, k) => k),
      explanation: `Checking index ${i}: value is ${arr[i]}. Is ${arr[i]} === ${target}? ${arr[i] === target ? '✓ YES!' : '✗ No, keep searching.'}`,
      codeLine: 2,
    })

    if (arr[i] === target) {
      steps.push({
        array: [...arr],
        current: -1,
        found: i,
        searched: Array.from({ length: i + 1 }, (_, k) => k),
        explanation: `Found ${target} at index ${i}! Search complete after checking ${i + 1} element(s).`,
        codeLine: 3,
      })
      return steps
    }
  }

  steps.push({
    array: [...arr],
    current: -1,
    found: -1,
    searched: Array.from({ length: arr.length }, (_, k) => k),
    explanation: `${target} not found in the array. Linear Search exhausted all ${arr.length} elements.`,
    codeLine: 5,
  })

  return steps
}

// Binary Search step generator
export function binarySearchSteps(arr, target) {
  const sorted = [...arr].sort((a, b) => a - b)
  const steps = []

  steps.push({
    array: [...sorted],
    left: 0,
    right: sorted.length - 1,
    mid: -1,
    found: -1,
    explanation: `Starting Binary Search for ${target} in sorted array [${sorted.join(', ')}]. We'll repeatedly halve the search range.`,
    codeLine: 0,
  })

  let left = 0
  let right = sorted.length - 1

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)

    steps.push({
      array: [...sorted],
      left,
      right,
      mid,
      found: -1,
      explanation: `Search range: [${left}, ${right}]. Midpoint index ${mid} = value ${sorted[mid]}. Comparing with target ${target}.`,
      codeLine: 2,
    })

    if (sorted[mid] === target) {
      steps.push({
        array: [...sorted],
        left,
        right,
        mid,
        found: mid,
        explanation: `Found! ${target} is at index ${mid}. Binary Search took ${steps.length} comparisons vs ${sorted.length} for Linear Search.`,
        codeLine: 3,
      })
      return steps
    } else if (sorted[mid] < target) {
      steps.push({
        array: [...sorted],
        left: mid + 1,
        right,
        mid,
        found: -1,
        explanation: `${sorted[mid]} < ${target}, so target must be in the RIGHT half. New left = ${mid + 1}.`,
        codeLine: 4,
      })
      left = mid + 1
    } else {
      steps.push({
        array: [...sorted],
        left,
        right: mid - 1,
        mid,
        found: -1,
        explanation: `${sorted[mid]} > ${target}, so target must be in the LEFT half. New right = ${mid - 1}.`,
        codeLine: 5,
      })
      right = mid - 1
    }
  }

  steps.push({
    array: [...sorted],
    left,
    right,
    mid: -1,
    found: -1,
    explanation: `${target} not found. Search space exhausted (left ${left} > right ${right}).`,
    codeLine: 6,
  })

  return steps
}
