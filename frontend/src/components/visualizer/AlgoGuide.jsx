import { useState } from 'react'
import { ChevronRight, Zap, Loader2 } from 'lucide-react'
import useVisualizerStore from '../../store/visualizerStore'
import { explainWithGemini } from '../../services/gemini'

export default function AlgoGuide() {
  const { algorithm, steps, currentStep, executionState, geminiApiKey, setGeminiApiKey } = useVisualizerStore()
  const [isOpen, setIsOpen] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [explanations, setExplanations] = useState({})

  if (!algorithm || !steps.length) return null

  const handleAskAI = async () => {
    let key = geminiApiKey
    if (!key) {
      key = window.prompt("Gemini API Key missing! Enter your key to generate step insights:")
      if (!key) return
      setGeminiApiKey(key)
    }

    if (explanations[currentStep]) {
      setIsOpen(true)
      return
    }

    setIsOpen(true)
    setIsThinking(true)
    
    const currentCode = algorithm?.code || algorithm?.pseudocode || ''
    const currentStepData = steps[currentStep]
    
    const insight = await explainWithGemini(key, algorithm, currentCode, currentStepData)
    setExplanations(prev => ({ ...prev, [currentStep]: insight }))
    setIsThinking(false)
  }

  const currentInsight = explanations[currentStep]

  return (
    <div className="panel border-t-0 rounded-t-none">
      {/* Header / Toggle */}
      <div 
        className="px-4 py-2 flex items-center justify-between cursor-pointer hover:bg-[var(--surface)] transition-colors select-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-2">
          <ChevronRight size={14} className={`text-[var(--text-muted)] transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
          <span className="text-xs font-semibold text-[var(--text)]">AlgoGuide Insights</span>
        </div>
        
        {/* Only show Ask AI button if not running */}
        {executionState !== 'running' && (
          <button 
            onClick={(e) => { e.stopPropagation(); handleAskAI(); }}
            className="text-[10px] font-medium flex items-center gap-1 text-[var(--primary)] hover:underline"
          >
            {isThinking ? <Loader2 size={12} className="animate-spin" /> : <Zap size={12} />}
            {currentInsight ? 'Refresh Insight' : 'Analyze Step'}
          </button>
        )}
      </div>

      {/* Expanded Content */}
      {isOpen && (
        <div className="px-4 pb-3 pt-1 border-t border-[var(--border)] bg-[var(--bg)]">
          {isThinking ? (
            <div className="py-4 flex flex-col items-center justify-center gap-2 text-[var(--text-muted)]">
              <Loader2 size={16} className="animate-spin" />
              <span className="text-[10px] font-mono">Analyzing step context...</span>
            </div>
          ) : currentInsight ? (
            <div className="space-y-3 mt-2">
              <div>
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1">Action</span>
                <p className="text-xs font-medium text-[var(--text)]">{currentInsight.action}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-2 rounded bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-[10px] font-bold text-[var(--primary)] uppercase tracking-wider block mb-1">What</span>
                  <p className="text-[11px] text-[var(--text)] leading-relaxed">{currentInsight.what}</p>
                </div>
                <div className="p-2 rounded bg-[var(--surface)] border border-[var(--border)]">
                  <span className="text-[10px] font-bold text-[var(--success)] uppercase tracking-wider block mb-1">Why</span>
                  <p className="text-[11px] text-[var(--text)] leading-relaxed">{currentInsight.why}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-4 text-center text-[11px] text-[var(--text-muted)]">
              Click "Analyze Step" to fetch an AI breakdown of the current execution state.
            </div>
          )}
        </div>
      )}
    </div>
  )
}
