import { useEffect, useRef } from 'react'
import { Settings } from 'lucide-react'
import useVisualizerStore from '../store/visualizerStore'
import { ALGORITHMS } from '../data/algorithms'
import CodeEditor from '../components/visualizer/CodeEditor'
import ControlsPanel from '../components/visualizer/ControlsPanel'
import AlgoGuide from '../components/visualizer/AlgoGuide'
import { SortingVisualizer, SearchingVisualizer, GraphViz, TreeViz, DPTableViz } from '../components/visualizer/Visualizers'

export default function Visualizer() {
  const { 
    selectedAlgorithm, steps, currentStep, executionState,
    setCurrentStep, setExecutionState, speed 
  } = useVisualizerStore()
  
  const intervalRef = useRef(null)
  const vizRef = useRef(null)
  
  const algorithm = selectedAlgorithm ? ALGORITHMS.find(a => a.id === selectedAlgorithm) : null

  // Execution Loop
  useEffect(() => {
    if (executionState === 'running') {
      intervalRef.current = setInterval(() => {
        setCurrentStep(s => {
          if (s >= steps.length - 1) { 
            setExecutionState('completed')
            return s 
          }
          return s + 1
        })
      }, speed)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [executionState, speed, steps.length, setCurrentStep, setExecutionState])

  // Scroll to viz on run
  useEffect(() => {
    if (executionState === 'running' && currentStep === 0 && vizRef.current) {
      vizRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [executionState, currentStep])

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+Enter to Run
      if (e.ctrlKey && e.key === 'Enter') {
        const { runAlgorithm } = useVisualizerStore.getState()
        if (selectedAlgorithm) runAlgorithm()
      }
      // Space to Pause/Resume
      if (e.code === 'Space' && selectedAlgorithm && steps.length > 0) {
        e.preventDefault() // prevent page scroll
        const state = useVisualizerStore.getState().executionState
        setExecutionState(state === 'running' ? 'paused' : 'running')
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedAlgorithm, steps.length, setExecutionState])

  const renderViz = () => {
    if (!algorithm) return null
    const step = steps[currentStep]
    switch (algorithm.category) {
      case 'sorting':   return <SortingVisualizer step={step} />
      case 'searching': return <SearchingVisualizer step={step} />
      case 'graphs':    return <GraphViz step={step} />
      case 'trees':     return <TreeViz step={step} />
      case 'dp':        return <DPTableViz step={step} />
      default:          return null
    }
  }

  // Empty State
  if (!algorithm) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] bg-[var(--background)]">
        <div className="w-16 h-16 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center mb-4">
          <Settings size={28} className="text-[var(--text-muted)]" />
        </div>
        <h2 className="text-lg font-medium text-[var(--text)] mb-2">Select an algorithm to begin</h2>
        <p className="text-sm text-[var(--text-muted)] max-w-sm text-center">
          Choose an algorithm from the dropdown in the navigation bar to start visualizing.
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-24">
      {/* Constraints Container */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        
        {/* Above the fold Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 h-[600px]">
          
          {/* Left: Code Panel & Assistant */}
          <div className="lg:col-span-2 flex flex-col gap-4 overflow-hidden">
            <div className="flex-1 min-h-0">
              <CodeEditor />
            </div>
            <div className="shrink-0">
              <AlgoGuide />
            </div>
          </div>

          {/* Right: Controls Panel */}
          <div className="lg:col-span-1 min-h-0">
            <ControlsPanel />
          </div>

        </div>

        {/* Below the fold: Visualization Canvas */}
        <div 
          ref={vizRef}
          className="panel min-h-[500px] flex flex-col overflow-hidden relative"
        >
          <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--surface)] flex justify-between items-center shrink-0">
            <h2 className="text-sm font-semibold text-[var(--text)]">Visualization Canvas</h2>
            {steps.length > 0 && (
              <span className="badge badge-blue">Step {currentStep + 1} of {steps.length}</span>
            )}
          </div>
          
          <div className="flex-1 p-6 relative overflow-hidden flex flex-col justify-center bg-[var(--bg)]">
            {steps.length === 0 ? (
              <div className="absolute inset-0 flex items-center justify-center text-[var(--text-muted)] text-sm">
                Click Run to generate visualization trace
              </div>
            ) : (
              renderViz()
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
