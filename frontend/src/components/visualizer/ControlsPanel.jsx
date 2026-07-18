import { useState, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Zap } from 'lucide-react'
import useVisualizerStore from '../../store/visualizerStore'

const SPEED_OPTIONS = [
  { label: '0.5x', value: 1500 },
  { label: '1x', value: 800 },
  { label: '2x', value: 400 },
  { label: '4x', value: 150 },
]

export default function ControlsPanel() {
  const { 
    selectedAlgorithm, executionState, speed, steps, currentStep,
    setExecutionState, setSpeed, nextStep, prevStep, reset, runAlgorithm,
    inputArray, randomizeArray
  } = useVisualizerStore()

  const isRunning = executionState === 'running'
  
  // Basic input for array (extendable for graphs/trees later)
  const isSorting = selectedAlgorithm?.includes('sort') || selectedAlgorithm?.includes('search')

  return (
    <div className="panel flex flex-col h-full overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--border)] shrink-0 bg-[var(--surface)]">
        <h2 className="text-sm font-semibold text-[var(--text)] flex items-center gap-2">
          <Zap size={14} className="text-[var(--primary)]" />
          Execution Controls
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Speed Control */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Speed</label>
          <div className="flex gap-2">
            {SPEED_OPTIONS.map(opt => (
              <button
                key={opt.label}
                onClick={() => setSpeed(opt.value)}
                className={`flex-1 py-1.5 text-xs rounded border transition-colors ${speed === opt.value ? 'bg-[var(--primary)] border-[var(--primary)] text-white' : 'bg-transparent border-[var(--border)] text-[var(--text)] hover:bg-[var(--bg)]'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Configuration */}
        {isSorting && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">Input Data</label>
              <button onClick={randomizeArray} className="text-[10px] text-[var(--primary)] hover:underline">Randomize</button>
            </div>
            <div className="p-2 border border-[var(--border)] rounded bg-[var(--bg)] text-xs font-mono text-[var(--text)] break-words">
              [{inputArray.join(', ')}]
            </div>
            <p className="text-[10px] text-[var(--text-muted)]">Max 50 elements recommended.</p>
          </div>
        )}

      </div>

      {/* Playback Controls (Bottom pinned) */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--bg)] space-y-3 shrink-0">
        
        {/* Progress Bar */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-[var(--text-muted)] w-8 text-right">
            {currentStep}/{Math.max(0, steps.length - 1)}
          </span>
          <div className="flex-1 h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[var(--primary)] transition-all duration-200"
              style={{ width: steps.length > 1 ? `${(currentStep / (steps.length - 1)) * 100}%` : '0%' }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <button onClick={reset} className="btn-icon h-8 w-8" title="Reset">
            <RotateCcw size={14} />
          </button>
          
          <div className="flex items-center gap-1">
            <button onClick={prevStep} disabled={currentStep === 0} className="btn-icon h-8 w-8">
              <SkipBack size={14} />
            </button>
            
            <button 
              onClick={() => setExecutionState(isRunning ? 'paused' : 'running')}
              disabled={!steps.length && currentStep === 0} 
              className="btn-primary h-8 w-12 !rounded-full"
            >
              {isRunning ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            </button>

            <button onClick={nextStep} disabled={!steps.length || currentStep >= steps.length - 1} className="btn-icon h-8 w-8">
              <SkipForward size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
