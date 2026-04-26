// Bubble Sort step generator
export function bubbleSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Bubble Sort on [${a.join(', ')}]. We'll repeatedly pass through the array, swapping adjacent elements if they're in the wrong order.`,
    codeLine: 0,
  })

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        array: [...a],
        comparing: [j, j + 1],
        swapped: [],
        sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
        explanation: `Pass ${i + 1}: Comparing a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.`,
        codeLine: 3,
      })

      if (a[j] > a[j + 1]) {
        ;[a[j], a[j + 1]] = [a[j + 1], a[j]]
        steps.push({
          array: [...a],
          comparing: [],
          swapped: [j, j + 1],
          sorted: Array.from({ length: i }, (_, k) => n - 1 - k),
          explanation: `${a[j + 1]} > ${a[j]}, so we swap them. Array is now [${a.join(', ')}].`,
          codeLine: 4,
        })
      }
    }
    steps.push({
      array: [...a],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
      explanation: `Pass ${i + 1} complete. Element ${a[n - 1 - i]} is now in its correct sorted position.`,
      codeLine: 5,
    })
  }

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: `Bubble Sort complete! The array [${a.join(', ')}] is fully sorted.`,
    codeLine: 6,
  })

  return steps
}

// Merge Sort step generator
export function mergeSortSteps(arr) {
  const steps = []
  const a = [...arr]

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: [],
    merging: [],
    explanation: `Starting Merge Sort on [${a.join(', ')}]. We'll recursively split the array in halves, then merge them back in sorted order.`,
    codeLine: 0,
  })

  function merge(arr, left, mid, right) {
    const leftArr = arr.slice(left, mid + 1)
    const rightArr = arr.slice(mid + 1, right + 1)
    let i = 0, j = 0, k = left

    steps.push({
      array: [...arr],
      comparing: [left, right],
      swapped: [],
      sorted: [],
      merging: Array.from({ length: right - left + 1 }, (_, x) => left + x),
      explanation: `Merging subarray [${leftArr.join(', ')}] and [${rightArr.join(', ')}] (indices ${left}–${right}).`,
      codeLine: 7,
    })

    while (i < leftArr.length && j < rightArr.length) {
      steps.push({
        array: [...arr],
        comparing: [left + i, mid + 1 + j],
        swapped: [],
        sorted: [],
        merging: Array.from({ length: right - left + 1 }, (_, x) => left + x),
        explanation: `Comparing ${leftArr[i]} and ${rightArr[j]}. Picking ${leftArr[i] <= rightArr[j] ? leftArr[i] : rightArr[j]}.`,
        codeLine: 8,
      })
      if (leftArr[i] <= rightArr[j]) {
        arr[k++] = leftArr[i++]
      } else {
        arr[k++] = rightArr[j++]
      }
    }

    while (i < leftArr.length) arr[k++] = leftArr[i++]
    while (j < rightArr.length) arr[k++] = rightArr[j++]

    steps.push({
      array: [...arr],
      comparing: [],
      swapped: Array.from({ length: right - left + 1 }, (_, x) => left + x),
      sorted: [],
      merging: [],
      explanation: `Merged! Subarray is now [${arr.slice(left, right + 1).join(', ')}].`,
      codeLine: 9,
    })
  }

  function mergeSortHelper(arr, left, right) {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    steps.push({
      array: [...arr],
      comparing: [left, right],
      swapped: [],
      sorted: [],
      merging: [],
      explanation: `Splitting indices ${left}–${right} at midpoint ${mid}.`,
      codeLine: 1,
    })
    mergeSortHelper(arr, left, mid)
    mergeSortHelper(arr, mid + 1, right)
    merge(arr, left, mid, right)
  }

  mergeSortHelper(a, 0, a.length - 1)

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: a.length }, (_, k) => k),
    merging: [],
    explanation: `Merge Sort complete! Final sorted array: [${a.join(', ')}].`,
    codeLine: 10,
  })

  return steps
}

// Quick Sort step generator
export function quickSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const sortedIndices = new Set()

  steps.push({
    array: [...a],
    pivot: -1,
    comparing: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Quick Sort on [${a.join(', ')}]. We'll pick a pivot element and partition the array around it.`,
    codeLine: 0,
  })

  function partition(arr, low, high) {
    const pivot = arr[high]
    let i = low - 1

    steps.push({
      array: [...arr],
      pivot: high,
      comparing: [],
      swapped: [],
      sorted: [...sortedIndices],
      explanation: `Pivot selected: ${pivot} (index ${high}). Partitioning from index ${low} to ${high - 1}.`,
      codeLine: 2,
    })

    for (let j = low; j < high; j++) {
      steps.push({
        array: [...arr],
        pivot: high,
        comparing: [j, high],
        swapped: [],
        sorted: [...sortedIndices],
        explanation: `Comparing a[${j}]=${arr[j]} with pivot ${pivot}. ${arr[j] <= pivot ? "It's smaller, move to left partition." : "It's larger, keep right."}`,
        codeLine: 3,
      })
      if (arr[j] <= pivot) {
        i++
        ;[arr[i], arr[j]] = [arr[j], arr[i]]
        if (i !== j) {
          steps.push({
            array: [...arr],
            pivot: high,
            comparing: [],
            swapped: [i, j],
            sorted: [...sortedIndices],
            explanation: `Swapping a[${i}]=${arr[j]} and a[${j}]=${arr[i]}.`,
            codeLine: 4,
          })
        }
      }
    }
    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    sortedIndices.add(i + 1)
    steps.push({
      array: [...arr],
      pivot: i + 1,
      comparing: [],
      swapped: [i + 1, high],
      sorted: [...sortedIndices],
      explanation: `Pivot ${pivot} placed at its correct position (index ${i + 1}). Elements left are smaller, elements right are larger.`,
      codeLine: 5,
    })
    return i + 1
  }

  function quickSortHelper(arr, low, high) {
    if (low < high) {
      const pi = partition(arr, low, high)
      quickSortHelper(arr, low, pi - 1)
      quickSortHelper(arr, pi + 1, high)
    } else if (low === high) {
      sortedIndices.add(low)
    }
  }

  quickSortHelper(a, 0, a.length - 1)

  steps.push({
    array: [...a],
    pivot: -1,
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: a.length }, (_, k) => k),
    explanation: `Quick Sort complete! Final sorted array: [${a.join(', ')}].`,
    codeLine: 6,
  })

  return steps
}

export * from './new_sorts.js'
