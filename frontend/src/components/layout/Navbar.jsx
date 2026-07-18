import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, Play, Pause, Zap } from 'lucide-react'
import useVisualizerStore from '../../store/visualizerStore'
import { ALGORITHMS } from '../../data/algorithms'
import ThemeToggle from '../ui/ThemeToggle'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Visualizer', to: '/visualizer' },
  { label: 'Problems', to: '/problems' },
  { label: 'Custom Code', to: '/custom' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const { 
    selectedAlgorithm, setSelectedAlgorithm, 
    executionState, setExecutionState, runAlgorithm
  } = useVisualizerStore()

  const isVisualizer = pathname === '/visualizer'
  const isRunning = executionState === 'running'

  return (
    <header className="sticky top-0 inset-x-0 z-50 h-14 bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
        
        {/* Left: Logo & Global Nav */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <Zap size={18} className="text-[var(--primary)]" fill="currentColor" />
            <span className="font-bold text-[var(--text)] tracking-tight">Algorythm</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  pathname === link.to
                    ? 'bg-[var(--bg)] text-[var(--text)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center: Algorithm Selector (Only in Visualizer) */}
        {isVisualizer && (
          <div className="hidden md:flex flex-1 justify-center">
            <select
              value={selectedAlgorithm || ''}
              onChange={(e) => setSelectedAlgorithm(e.target.value)}
              className="h-8 px-3 text-sm rounded border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] outline-none focus:border-[var(--primary)] max-w-xs w-full cursor-pointer"
            >
              <option value="" disabled>Select an Algorithm...</option>
              {ALGORITHMS.map(algo => (
                <option key={algo.id} value={algo.id}>{algo.name}</option>
              ))}
            </select>
          </div>
        )}

        {/* Right: Controls & Theme */}
        <div className="flex items-center gap-2">
          {isVisualizer && selectedAlgorithm && (
            <div className="hidden md:flex items-center gap-2 mr-4 border-r border-[var(--border)] pr-4">
              <button
                onClick={() => setExecutionState(isRunning ? 'paused' : 'running')}
                className="btn-secondary h-8 px-3 text-xs"
              >
                {isRunning ? <Pause size={12} /> : <Play size={12} />}
                {isRunning ? 'Pause' : 'Resume'}
              </button>
              <button 
                onClick={runAlgorithm}
                className="btn-primary h-8 px-3 text-xs"
              >
                <Play size={12} fill="currentColor" /> Run
              </button>
            </div>
          )}

          <ThemeToggle />

          {/* Mobile toggle */}
          <button className="md:hidden btn-icon" onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--surface)]">
          <div className="px-4 py-3 flex flex-col gap-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  pathname === link.to
                    ? 'bg-[var(--bg)] text-[var(--text)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isVisualizer && (
              <div className="mt-2 pt-2 border-t border-[var(--border)]">
                <select
                  value={selectedAlgorithm || ''}
                  onChange={(e) => setSelectedAlgorithm(e.target.value)}
                  className="h-10 px-3 w-full text-sm rounded border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] mb-2"
                >
                  <option value="" disabled>Select an Algorithm...</option>
                  {ALGORITHMS.map(algo => (
                    <option key={algo.id} value={algo.id}>{algo.name}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
