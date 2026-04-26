// ── Fibonacci DP ────────────────────────────────────────────────────
export function fibonacciSteps(n) {
  const steps = []
  const dp = new Array(n + 1).fill(0)

  steps.push({
    table: [...dp],
    current: -1,
    description: `Computing Fibonacci(${n}) using DP. Fill table dp[0..${n}] bottom-up where dp[i] = dp[i-1] + dp[i-2].`,
    codeLine: 0,
  })

  if (n >= 0) {
    dp[0] = 0
    steps.push({
      table: [...dp],
      current: 0,
      description: `Base case: dp[0] = 0  (F(0) = 0).`,
      codeLine: 1,
    })
  }

  if (n >= 1) {
    dp[1] = 1
    steps.push({
      table: [...dp],
      current: 1,
      description: `Base case: dp[1] = 1  (F(1) = 1).`,
      codeLine: 2,
    })
  }

  for (let i = 2; i <= n; i++) {
    steps.push({
      table: [...dp],
      current: i,
      description: `Computing dp[${i}] = dp[${i-1}] + dp[${i-2}] = ${dp[i-1]} + ${dp[i-2]}.`,
      codeLine: 3,
    })
    dp[i] = dp[i-1] + dp[i-2]
    steps.push({
      table: [...dp],
      current: i,
      description: `dp[${i}] = ${dp[i]}  (F(${i}) = ${dp[i]}).`,
      codeLine: 4,
    })
  }

  steps.push({
    table: [...dp],
    current: -1,
    description: `Done! Fibonacci(${n}) = ${dp[n]}. Full table: [${dp.join(', ')}].`,
    codeLine: 5,
  })

  return steps
}

// ── 0/1 Knapsack ────────────────────────────────────────────────────
export function knapsackSteps(weights, values, capacity) {
  const n = weights.length
  const steps = []
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0))

  steps.push({
    table: dp.map(row => [...row]),
    current: null,
    description: `0/1 Knapsack: ${n} items, weights=[${weights.join(',')}], values=[${values.join(',')}], capacity=${capacity}. Building dp[n+1][W+1].`,
    codeLine: 0,
  })

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      const iw = weights[i-1], iv = values[i-1]
      steps.push({
        table: dp.map(row => [...row]),
        current: [i, w],
        description: `dp[${i}][${w}]: Item ${i} (w=${iw}, v=${iv}). Capacity=${w}.`,
        codeLine: 2,
      })

      if (iw > w) {
        dp[i][w] = dp[i-1][w]
        steps.push({
          table: dp.map(row => [...row]),
          current: [i, w],
          description: `Item ${i} too heavy (${iw} > ${w}). dp[${i}][${w}] = dp[${i-1}][${w}] = ${dp[i][w]}.`,
          codeLine: 3,
        })
      } else {
        const withItem = dp[i-1][w - iw] + iv
        const withoutItem = dp[i-1][w]
        dp[i][w] = Math.max(withItem, withoutItem)
        steps.push({
          table: dp.map(row => [...row]),
          current: [i, w],
          description: `Include: ${withItem}, exclude: ${withoutItem}. Pick max = ${dp[i][w]}.`,
          codeLine: 4,
        })
      }
    }
  }

  steps.push({
    table: dp.map(row => [...row]),
    current: null,
    description: `Knapsack complete! Max value = ${dp[n][capacity]}.`,
    codeLine: 5,
  })

  return steps
}

// ── Longest Common Subsequence ───────────────────────────────────────
export function lcsSteps(s1, s2) {
  const m = s1.length, n = s2.length
  const steps = []
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))

  steps.push({
    table: dp.map(r => [...r]),
    current: null,
    labels: [`s1="${s1}"`, `s2="${s2}"`],
    description: `LCS of "${s1}" and "${s2}". Build dp[${m+1}][${n+1}] where dp[i][j] = LCS length of s1[0..i-1] and s2[0..j-1].`,
    codeLine: 0,
  })

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      steps.push({
        table: dp.map(r => [...r]),
        current: [i, j],
        labels: [`s1="${s1}"`, `s2="${s2}"`],
        description: `dp[${i}][${j}]: s1[${i-1}]='${s1[i-1]}' vs s2[${j-1}]='${s2[j-1]}' → ${s1[i-1] === s2[j-1] ? 'match!' : 'no match'}`,
        codeLine: 2,
      })
      if (s1[i-1] === s2[j-1]) {
        dp[i][j] = dp[i-1][j-1] + 1
      } else {
        dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1])
      }
      steps.push({
        table: dp.map(r => [...r]),
        current: [i, j],
        labels: [`s1="${s1}"`, `s2="${s2}"`],
        description: `dp[${i}][${j}] = ${dp[i][j]}.`,
        codeLine: 3,
      })
    }
  }

  steps.push({
    table: dp.map(r => [...r]),
    current: null,
    labels: [`s1="${s1}"`, `s2="${s2}"`],
    description: `LCS complete! Length = ${dp[m][n]}.`,
    codeLine: 4,
  })
  return steps
}

// ── Coin Change ──────────────────────────────────────────────────────
export function coinChangeSteps(coins, amount) {
  const steps = []
  const dp = new Array(amount + 1).fill(Infinity)
  dp[0] = 0

  steps.push({
    table: dp.map(v => v === Infinity ? -1 : v),
    current: 0,
    description: `Coin Change: coins=[${coins.join(',')}], amount=${amount}. dp[i] = min coins to make i. dp[0]=0, rest=∞.`,
    codeLine: 0,
  })

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1
        steps.push({
          table: dp.map(v => v === Infinity ? -1 : v),
          current: i,
          description: `dp[${i}]: Using coin ${coin} → dp[${i-coin}]+1 = ${dp[i]}. Best so far!`,
          codeLine: 3,
        })
      }
    }
    if (steps[steps.length - 1]?.current !== i) {
      steps.push({
        table: dp.map(v => v === Infinity ? -1 : v),
        current: i,
        description: `dp[${i}] = ${dp[i] === Infinity ? '∞ (unreachable)' : dp[i]}.`,
        codeLine: 2,
      })
    }
  }

  steps.push({
    table: dp.map(v => v === Infinity ? -1 : v),
    current: amount,
    description: `Done! Min coins to make ${amount} = ${dp[amount] === Infinity ? 'impossible' : dp[amount]}.`,
    codeLine: 5,
  })
  return steps
}
