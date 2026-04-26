import { useEffect, useRef } from 'react'
import { Play, Pause, RotateCcw, SkipForward, SkipBack, Zap } from 'lucide-react'
import { useVisualizerStore } from '../../store/visualizerStore'

export default function PlaybackControls({ onRun }) {
  const {
    steps, currentStep, isPlaying, speed,
    setIsPlaying, setSpeed, nextStep, prevStep, reset
  } = useVisualizerStore()

  const intervalRef = useRef(null)

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        useVisualizerStore.getState().nextStep()
      }, speed)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, speed])

  // Auto-stop when done
  useEffect(() => {
    if (currentStep >= steps.length - 1 && isPlaying) {
      setIsPlaying(false)
    }
  }, [currentStep, steps.length])

  const progress = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0

  return (
    <div className="glass-card border border-white/8 p-4 flex flex-col gap-4">
      {/* Progress Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-white/40">
          <span>Step {currentStep + 1} / {Math.max(steps.length, 1)}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={onRun}
            className="btn-primary py-2 px-4 text-sm"
            title="Compute Steps"
          >
            <Zap size={14} />
            Run
          </button>
          <button onClick={reset} className="btn-icon" title="Reset">
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button onClick={prevStep} disabled={currentStep === 0} className="btn-icon disabled:opacity-30">
            <SkipBack size={16} />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={steps.length === 0}
            className="w-11 h-11 rounded-xl bg-violet-600 hover:bg-violet-500 flex items-center justify-center text-white transition-all duration-200 hover:shadow-glow-violet disabled:opacity-30 active:scale-95"
          >
            {isPlaying ? <Pause size={18} fill="white" /> : <Play size={18} fill="white" />}
          </button>
          <button onClick={nextStep} disabled={currentStep >= steps.length - 1} className="btn-icon disabled:opacity-30">
            <SkipForward size={16} />
          </button>
        </div>

        {/* Speed Slider */}
        <div className="flex items-center gap-2 min-w-[120px]">
          <span className="text-white/40 text-xs whitespace-nowrap">Speed</span>
          <input
            type="range"
            min={50}
            max={1500}
            step={50}
            value={1550 - speed}
            onChange={(e) => setSpeed(1550 - Number(e.target.value))}
            className="flex-1 accent-violet-500 cursor-pointer"
          />
          <span className="text-violet-400 text-xs w-8 text-right font-mono">
            {speed < 200 ? 'Fast' : speed < 700 ? 'Med' : 'Slow'}
          </span>
        </div>
      </div>
    </div>
  )
}
