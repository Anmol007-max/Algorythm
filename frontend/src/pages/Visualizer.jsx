import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Zap, Settings, ChevronDown } from 'lucide-react'
import useVisualizerStore from '../store/visualizerStore'
import { ALGORITHMS } from '../data/algorithms'
import AlgorithmSidebar from '../components/visualizer/AlgorithmSidebar'
import { SortingVisualizer, SearchingVisualizer, GraphViz, TreeViz, DPTableViz } from '../components/visualizer/Visualizers'
import CodePanel from '../components/visualizer/CodePanel'
import AvatarTutor from '../components/AvatarTutor'
import CodeRain from '../components/CodeRain'
import { explainWithGemini } from '../services/gemini'

const SPEED_MAP = { Slow: 900, Med: 400, Fast: 150, Turbo: 50 }

const IDLE_HINTS = {
  sorting: 'Select a sorting algorithm. I\'ll explain each swap and comparison step by step! 📊',
  searching: 'Pick a search algorithm — I\'ll walk you through how we find the target element! 🔍',
  graphs: 'Graph algorithms are powerful! BFS explores level by level, DFS goes deep first. 🕸️',
  trees: 'Trees are hierarchical structures. I\'ll show how we insert nodes and traverse them! 🌳',
  dp: 'Dynamic Programming breaks big problems into overlapping subproblems. Watch the table fill! 💡',
}

export default function Visualizer() {
  const {
    selectedAlgorithm, steps, currentStep, isPlaying,
    setCurrentStep, setIsPlaying, runAlgorithm,
    geminiApiKey, setGeminiApiKey,
    showAlgoKun, setShowAlgoKun,
    codePanelWidth, setCodePanelWidth
  } = useVisualizerStore()
  const [speedKey, setSpeedKey] = useState('Med')
  const [aiExplanations, setAiExplanations] = useState({})
  const [isThinking, setIsThinking] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false)
  const intervalRef = useRef(null)
  const algorithm = selectedAlgorithm ? ALGORITHMS.find(a => a.id === selectedAlgorithm) : null

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(s => {
          if (s >= steps.length - 1) { setIsPlaying(false); return s }
          return s + 1
        })
      }, SPEED_MAP[speedKey])
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, speedKey, steps.length])

  const currentStepData = steps[currentStep]
  const progress = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0

  const handleAskAI = async () => {
    let key = geminiApiKey
    if (!key) {
      key = window.prompt("Gemini API Key missing! Enter your key to let AlgoKun see the code:")
      if (!key) return
      setGeminiApiKey(key)
    }
    if (aiExplanations[currentStep]) return
    setIsThinking(true)
    const currentCode = algorithm?.code || algorithm?.pseudocode || ''
    const explanation = await explainWithGemini(key, algorithm, currentCode, currentStepData)
    setAiExplanations(prev => ({ ...prev, [currentStep]: explanation }))
    setIsThinking(false)
  }

  // Build avatar message
  const avatarMsg = (() => {
    if (!algorithm) return null
    if (isThinking) return "Let me analyze my Gemini sub-routines... 🤔✨"
    if (aiExplanations[currentStep]) return aiExplanations[currentStep] + " ✨"
    if (!steps.length) return IDLE_HINTS[algorithm.category] || `Ready to visualize ${algorithm.name}! Click Run! 🚀`
    if (currentStepData?.description) {
      return currentStepData.description + (currentStepData?.explanation ? ' ' + currentStepData.explanation : '')
    }
    if (currentStepData?.explanation) return currentStepData.explanation
    if (currentStep === 0) return `Starting ${algorithm.name}... watch the ${algorithm.category} come alive! ✨`
    if (currentStep >= steps.length - 1) return `${algorithm.name} complete! 🎉 All done in ${steps.length} steps.`
    return `Step ${currentStep + 1} of ${steps.length}. Keep going! ▶`
  })()

  const renderViz = () => {
    if (!algorithm || !steps.length) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-xl border flex items-center justify-center"
               style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            <Settings size={22} className="text-muted" />
          </div>
          <p className="text-sm text-muted">Select an algorithm, then click Run</p>
        </div>
      )
    }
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

  return (
    <div className="pt-14 h-screen flex flex-col overflow-hidden grid-lines" style={{ background: 'var(--background)' }}>
      <div className="flex flex-1 overflow-hidden relative">
        {/* ── Sidebar ── */}
        <div 
          className={`
            ${showSidebar ? 'block absolute inset-y-0 left-0 w-60 z-30 shadow-2xl border-r' : 'hidden'} 
            md:block md:static md:w-52 xl:w-56 md:shadow-none shrink-0 glass-panel border-r border-[rgba(255,255,255,0.05)]
          `}
        >
          <AlgorithmSidebar onClose={() => setShowSidebar(false)} />
        </div>

        {/* Overlay backdrop for mobile sidebar */}
        {showSidebar && (
          <div 
            className="md:hidden fixed inset-0 z-20 bg-black bg-opacity-30" 
            onClick={() => setShowSidebar(false)}
          />
        )}

        {/* ── Main Area ── */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          {algorithm && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-4 py-2 flex items-center gap-2 md:gap-3 shrink-0 glass-panel border-b border-[rgba(255,255,255,0.05)] z-10"
            >
              {/* Mobile Sidebar Toggle */}
              <button 
                onClick={() => setShowSidebar(!showSidebar)}
                className="md:hidden flex items-center gap-1 text-[11px] font-semibold px-2 py-1 border rounded bg-gh-surface border-gh-border text-gh-text hover:bg-gh-muted transition-all"
              >
                Category
              </button>

              <Zap size={13} className="text-link shrink-0" />
              <span className="font-bold text-xs md:text-sm text-gh-text truncate">{algorithm.name}</span>
              <span className="badge badge-blue font-mono text-[9px] md:text-[10px] shrink-0">{algorithm.complexity.time}</span>
              <span className={`badge text-[9px] md:text-[10px] shrink-0 ${algorithm.difficulty === 'Easy' ? 'badge-easy' : algorithm.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}`}>
                {algorithm.difficulty}
              </span>
              {isPlaying && <span className="status-live ml-1 shrink-0" />}
              {isPlaying && <span className="text-xs text-success ml-0.5 hidden sm:inline shrink-0">Live</span>}
              <div className="flex-1" />
              <button onClick={() => setShowAlgoKun(!showAlgoKun)} className="text-[10px] md:text-xs px-2 py-0.5 border rounded border-gh-border text-gh-subtle hover:text-gh-text bg-gh-surface hover:bg-gh-muted transition-colors">
                {showAlgoKun ? 'Hide AlgoKun' : 'Show AlgoKun'}
              </button>
            </motion.div>
          )}

          {/* Canvas + Avatar + Code */}
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
            {/* ── Visualization Canvas ── */}
            <div className="flex-1 flex flex-col overflow-hidden" style={{ borderRight: '1px solid var(--border-color)' }}>

              {/* Avatar panel + viz split */}
              <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
                {/* Avatar column */}
                {showAlgoKun && (
                <div className="w-full md:w-52 xl:w-60 h-48 md:h-full shrink-0 flex flex-col p-3 gap-2 border-b md:border-b-0 md:border-r overflow-hidden avatar-panel"
                     style={{ borderColor: 'var(--border-color)' }}>
                  <CodeRain />
                  <div className="relative z-10 flex flex-row md:flex-col justify-between h-full w-full gap-4 md:gap-0">
                    {/* Top block */}
                    <div className="flex flex-col justify-between md:justify-start flex-1 md:flex-initial">
                      {/* AlgoKun title */}
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-mono font-bold tracking-widest uppercase"
                              style={{ color: 'var(--primary)' }}>
                          ✦ AlgoKun
                        </span>
                      </div>

                      <AvatarTutor message={avatarMsg} isPlaying={isPlaying} />
                    </div>

                    {/* Bottom block */}
                    <div className="flex flex-col justify-end gap-1.5 min-w-[120px] md:min-w-0">
                      {/* Step info */}
                      {steps.length > 0 && (
                        <div className="space-y-1 md:space-y-1.5">
                          <div className="flex justify-between text-[9px] md:text-[10px] font-mono">
                            <span className="text-muted">Step</span>
                            <span className="text-link">{currentStep + 1} / {steps.length}</span>
                          </div>
                          <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--border-muted)' }}>
                            <motion.div
                              className="h-full rounded-full progress-bar"
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.2 }}
                            />
                          </div>
                        </div>
                      )}

                      {/* AI Ask button */}
                      <div className="flex flex-col gap-1 md:mt-2">
                        {steps.length > 0 && !isPlaying && (
                          <div className="flex gap-1">
                            <button onClick={handleAskAI} className="flex-1 text-[9px] md:text-[10px] font-mono py-1.5 bg-[#0969da] bg-opacity-10 border border-[#0969da] border-opacity-35 text-[#0969da] hover:bg-opacity-20 rounded transition-all flex items-center justify-center gap-1.5">
                              <Zap size={10} fill="currentColor" /> {isThinking ? 'Analyzing...' : 'Ask Gemini'}
                            </button>
                            {geminiApiKey && (
                              <button 
                                onClick={() => {
                                  const newKey = window.prompt("Update Gemini API Key:", geminiApiKey);
                                  if (newKey !== null) setGeminiApiKey(newKey.trim());
                                }} 
                                className="px-2 py-1.5 bg-[#0969da] bg-opacity-10 border border-[#0969da] border-opacity-35 text-[#0969da] hover:bg-opacity-20 rounded transition-all"
                                title="Update API Key"
                              >
                                <Settings size={12} />
                              </button>
                            )}
                          </div>
                        )}
                        <div className="hidden md:flex gap-2 items-center opacity-30 mt-1">
                          {['#0969da','#1a7f37','#9a6700','#cf222e'].map((c,i) => (
                            <motion.div key={i} className="w-2 h-2 rounded-full"
                              style={{ background: c }}
                              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
                              transition={{ duration: 1.5, delay: i * 0.3, repeat: Infinity }}
                            />
                          ))}
                          <div className="flex-1 h-px" style={{ background: 'rgba(9,105,218,0.2)' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                )}

                {/* Visualization */}
                <div className="flex-1 flex flex-col overflow-hidden relative">
                  <div className="flex-1 flex flex-col overflow-hidden p-4 relative z-10">
                    {renderViz()}
                  </div>

                  {/* Step description below viz */}
                  <AnimatePresence mode="wait">
                    {currentStepData?.description && (
                      <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="px-4 pb-2 shrink-0 relative z-10"
                      >
                        <div className="text-xs rounded-lg px-3 py-2 border flex items-start gap-2"
                             style={{ borderColor: 'rgba(9,105,218,0.3)', background: 'rgba(9,105,218,0.06)' }}>
                          <span className="text-link font-bold shrink-0">S{currentStep + 1}</span>
                          <span className="text-muted">{currentStepData.description}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* ── Playback Controls ── */}
              <div className="px-4 py-3 shrink-0 glass-panel border-t border-[rgba(255,255,255,0.05)] z-10">
                {/* Progress */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[10px] font-mono text-muted shrink-0">
                    {currentStep + 1}/{Math.max(steps.length, 1)}
                  </span>
                  <div className="flex-1 h-1.5 rounded-full overflow-hidden"
                       onClick={e => {
                         const pct = e.nativeEvent.offsetX / e.currentTarget.offsetWidth
                         setCurrentStep(Math.floor(pct * (steps.length - 1)))
                       }}
                       style={{ background: 'var(--border-muted)', cursor: 'pointer' }}>
                    <motion.div
                      className="h-full rounded-full progress-bar"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.15 }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-link shrink-0">{Math.round(progress)}%</span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Run */}
                  <button id="run-btn" className="btn-success text-xs py-1.5 px-3"
                    onClick={() => { runAlgorithm(); setIsPlaying(false); setCurrentStep(0) }}>
                    <Zap size={13} /> Run
                  </button>
                  {/* Reset */}
                  <button id="reset-btn" className="btn-icon" title="Reset"
                    onClick={() => { setIsPlaying(false); setCurrentStep(0) }}>
                    <RotateCcw size={13} />
                  </button>

                  <div className="flex-1" />

                  {/* Step back */}
                  <button id="step-back-btn" className="btn-icon"
                    onClick={() => { setIsPlaying(false); setCurrentStep(s => Math.max(0, s - 1)) }}
                    disabled={currentStep === 0}>
                    <SkipBack size={14} />
                  </button>
                  {/* Play/pause */}
                  <button id="play-btn" className="btn-play"
                    onClick={() => setIsPlaying(!isPlaying)}
                    disabled={!steps.length}>
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  {/* Step forward */}
                  <button id="step-fwd-btn" className="btn-icon"
                    onClick={() => { setIsPlaying(false); setCurrentStep(s => Math.min(steps.length - 1, s + 1)) }}
                    disabled={!steps.length || currentStep >= steps.length - 1}>
                    <SkipForward size={14} />
                  </button>

                  <div className="flex-1" />

                  {/* Speed */}
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-muted font-mono mr-1">Speed</span>
                    {Object.keys(SPEED_MAP).map(k => (
                      <button key={k} onClick={() => setSpeedKey(k)}
                        className="px-2 py-0.5 rounded text-[10px] font-mono transition-all"
                        style={{
                          background: speedKey === k ? 'var(--primary)' : 'transparent',
                          color: speedKey === k ? '#fff' : 'var(--text-muted)',
                          boxShadow: speedKey === k ? '0 0 8px rgba(9,105,218,0.3)' : 'none',
                        }}>
                        {k}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── Slide Bar / Resizer ── */}
            {algorithm && (
              <div
                className="w-1.5 hover:bg-gh-blue bg-gh-border shrink-0 cursor-col-resize transition-colors z-20 hidden lg:block"
                onMouseDown={(e) => {
                  e.preventDefault()
                  const startX = e.clientX
                  const startWidth = codePanelWidth
                  const onMouseMove = (moveEvent) => {
                    const deltaX = startX - moveEvent.clientX
                    // min width 200, max width 600
                    setCodePanelWidth(Math.max(200, Math.min(600, startWidth + deltaX)))
                  }
                  const onMouseUp = () => {
                    document.removeEventListener('mousemove', onMouseMove)
                    document.removeEventListener('mouseup', onMouseUp)
                    document.body.style.cursor = 'default'
                  }
                  document.addEventListener('mousemove', onMouseMove)
                  document.addEventListener('mouseup', onMouseUp)
                  document.body.style.cursor = 'col-resize'
                }}
              />
            )}

            {/* ── Code Panel (right side) ── */}
            {algorithm && (
              <div
                className="shrink-0 overflow-hidden hidden lg:flex flex-col animate-in fade-in duration-300"
                style={{ width: codePanelWidth }}
              >
                <CodePanel algorithm={algorithm} currentStep={currentStep} steps={steps} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
