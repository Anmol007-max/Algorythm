import { create } from 'zustand'
import * as sorting from '../algorithms/sorting'
import * as searching from '../algorithms/searching'
import * as graphs from '../algorithms/graphs'
import * as trees from '../algorithms/trees'
import * as dp from '../algorithms/dp'

const ALGO_FN_MAP = {
  'bubble-sort': (s) => sorting.bubbleSortSteps(s.inputArray),
  'insertion-sort': (s) => sorting.insertionSortSteps(s.inputArray),
  'selection-sort': (s) => sorting.selectionSortSteps(s.inputArray),
  'merge-sort': (s) => sorting.mergeSortSteps(s.inputArray),
  'quick-sort': (s) => sorting.quickSortSteps(s.inputArray),
  'linear-search': (s) => searching.linearSearchSteps(s.inputArray, s.inputTarget),
  'binary-search': (s) => searching.binarySearchSteps([...s.inputArray].sort((a,b)=>a-b), s.inputTarget),
  'bfs': (s) => graphs.bfsSteps(s.inputGraph.adjacency, 'A'),
  'dfs': (s) => graphs.dfsSteps(s.inputGraph.adjacency, 'A'),
  'dijkstra': (s) => graphs.dijkstraSteps(s.inputGraph.edgesDijkstra, 'A'),
  'topological-sort': (s) => graphs.topoSortSteps(s.inputGraph.adjacencyTopo),
  'bellman-ford': (s) => graphs.bellmanFordSteps(s.inputGraph.edgesBellmanFord, 'A'),
  'bst-insert': (s) => trees.bstInsertSteps(s.inputTreeValues),
  'inorder': (s) => trees.inorderSteps(s.inputTreeValues),
  'fibonacci': (s) => dp.fibonacciSteps(s.inputFibN),
  'knapsack': (s) => dp.knapsackSteps(s.inputWeights, s.inputValues, s.inputCapacity),
  'lcs': (s) => dp.lcsSteps(s.inputS1, s.inputS2),
  'coin-change': (s) => dp.coinChangeSteps(s.inputCoins, s.inputAmount),
}

const useVisualizerStore = create((set, get) => ({
  selectedAlgorithm: null,
  steps: [],
  currentStep: 0,
  isPlaying: false,

  geminiApiKey: import.meta.env.VITE_GEMINI_API_KEY || localStorage.getItem('geminiApiKey') || '',
  showAlgoKun: true,
  codePanelWidth: 320,

  inputArray: [64, 34, 25, 12, 22, 11, 90],
  inputTarget: 25,
  inputGraph: {
    nodes: [
      { id: 'A' }, { id: 'B' }, { id: 'C' },
      { id: 'D' }, { id: 'E' }, { id: 'F' },
    ],
    edges: [
      { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
      { source: 'B', target: 'D' }, { source: 'B', target: 'E' },
      { source: 'C', target: 'F' }, { source: 'E', target: 'F' },
    ],
    adjacency: { A: ['B','C'], B: ['A','D','E'], C: ['A','F'], D: ['B'], E: ['B','F'], F: ['C','E'] },
    // for dijkstra we need weights: { A: [['B',4], ['C',2]], ... }
    edgesDijkstra: { A: [['B',4], ['C',2]], B: [['A',4], ['D',3], ['E',5]], C: [['A',2], ['F',6]], D: [['B',3]], E: [['B',5], ['F',1]], F: [['C',6], ['E',1]] },
    // for topological sort (directed acyclic):
    adjacencyTopo: { A: ['C', 'D'], B: ['D', 'E'], C: ['F'], D: ['F'], E: [], F: [] },
    // for bellman ford (directed, neg weights allowed):
    edgesBellmanFord: { A: [['B',-1], ['C',4]], B: [['C',3], ['D',2], ['E',2]], C: [], D: [['B',1], ['C',5]], E: [['D',-3]] }
  },
  inputTreeValues: [50, 30, 70, 20, 40, 60, 80],
  inputFibN: 8,
  inputWeights: [2, 3, 4, 5],
  inputValues: [3, 4, 5, 6],
  inputCapacity: 8,
  inputS1: "abcde",
  inputS2: "ace",
  inputCoins: [1, 2, 5],
  inputAmount: 11,

  setSelectedAlgorithm: (algo) => set({ selectedAlgorithm: algo, currentStep: 0, isPlaying: false, steps: [] }),
  setSteps: (steps) => set({ steps, currentStep: 0, isPlaying: false }),
  setCurrentStep: (updater) => set(s => ({ currentStep: typeof updater === 'function' ? updater(s.currentStep) : updater })),
  setIsPlaying: (val) => set({ isPlaying: val }),

  setGeminiApiKey: (key) => {
    localStorage.setItem('geminiApiKey', key)
    set({ geminiApiKey: key })
  },
  setShowAlgoKun: (val) => set({ showAlgoKun: val }),
  setCodePanelWidth: (val) => set({ codePanelWidth: val }),

  runAlgorithm: () => {
    const state = get()
    const { selectedAlgorithm } = state
    if (!selectedAlgorithm) return
    const fn = ALGO_FN_MAP[selectedAlgorithm]
    if (!fn) return
    try {
      const steps = fn(state)
      set({ steps, currentStep: 0, isPlaying: false })
    } catch (e) {
      console.error('Algorithm error:', e)
    }
  },

  randomizeArray: () => {
    const arr = Array.from({ length: 10 }, () => Math.floor(Math.random() * 90) + 10)
    set({ inputArray: arr, steps: [], currentStep: 0 })
  },
}))

export default useVisualizerStore
