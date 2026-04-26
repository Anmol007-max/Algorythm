// Insertion Sort step generator
export function insertionSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: [0],
    explanation: `Starting Insertion Sort on [${a.join(', ')}]. We assume the first element is already sorted, and insert remaining elements one by one into the sorted portion.`,
    codeLine: 0,
  })

  for (let i = 1; i < n; i++) {
    let key = a[i]
    let j = i - 1

    steps.push({
      array: [...a],
      comparing: [i],
      swapped: [],
      sorted: Array.from({ length: i }, (_, k) => k),
      explanation: `Picking element a[${i}]=${key} to insert into the sorted portion.`,
      codeLine: 3,
    })

    while (j >= 0 && a[j] > key) {
      steps.push({
        array: [...a],
        comparing: [j, j + 1],
        swapped: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `a[${j}]=${a[j]} > ${key}. Moving ${a[j]} one position ahead to make room.`,
        codeLine: 5,
      })
      
      a[j + 1] = a[j]
      j = j - 1

      steps.push({
        array: [...a],
        comparing: [],
        swapped: [j + 1, j + 2],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `Moved ${a[j + 2]} ahead.`,
        codeLine: 6,
      })
    }
    a[j + 1] = key
    
    steps.push({
      array: [...a],
      comparing: [],
      swapped: [],
      sorted: Array.from({ length: i + 1 }, (_, k) => k),
      explanation: `Inserted ${key} at index ${j + 1}. Sorted portion is now length ${i + 1}.`,
      codeLine: 8,
    })
  }

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: `Insertion Sort complete! Final sorted array: [${a.join(', ')}].`,
    codeLine: 10,
  })

  return steps
}

// Selection Sort step generator
export function selectionSortSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: [],
    explanation: `Starting Selection Sort on [${a.join(', ')}]. We'll repeatedly find the minimum element from the unsorted part and put it at the beginning.`,
    codeLine: 0,
  })

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    
    steps.push({
      array: [...a],
      comparing: [minIdx],
      swapped: [],
      sorted: Array.from({ length: i }, (_, k) => k),
      explanation: `Pass ${i + 1}: Starting with minimum assumed at index ${i} (value ${a[minIdx]}).`,
      codeLine: 3,
    })

    for (let j = i + 1; j < n; j++) {
      steps.push({
        array: [...a],
        comparing: [minIdx, j],
        swapped: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        explanation: `Comparing current min (a[${minIdx}]=${a[minIdx]}) with a[${j}]=${a[j]}.`,
        codeLine: 5,
      })
      if (a[j] < a[minIdx]) {
        minIdx = j
        steps.push({
          array: [...a],
          comparing: [minIdx],
          swapped: [],
          sorted: Array.from({ length: i }, (_, k) => k),
          explanation: `Found smaller element! New minimum is a[${minIdx}]=${a[minIdx]}.`,
          codeLine: 6,
        })
      }
    }
    
    if (minIdx !== i) {
      ;[a[i], a[minIdx]] = [a[minIdx], a[i]]
      steps.push({
        array: [...a],
        comparing: [],
        swapped: [i, minIdx],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        explanation: `End of pass ${i + 1}. Swapping minimum element ${a[i]} to index ${i}.`,
        codeLine: 9,
      })
    } else {
      steps.push({
        array: [...a],
        comparing: [],
        swapped: [],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        explanation: `End of pass ${i + 1}. Minimum was already in place.`,
        codeLine: 9,
      })
    }
  }

  steps.push({
    array: [...a],
    comparing: [],
    swapped: [],
    sorted: Array.from({ length: n }, (_, k) => k),
    explanation: `Selection Sort complete! Final sorted array: [${a.join(', ')}].`,
    codeLine: 11,
  })

  return steps
}
