import { useState } from 'react'
import useVisualizerStore from '../../store/visualizerStore'
import { ALGORITHMS } from '../../data/algorithms'
import { ChevronRight } from 'lucide-react'

const CATEGORIES = [
  { id: 'sorting', label: 'Sorting', color: '#2f81f7' },
  { id: 'searching', label: 'Searching', color: '#3fb950' },
  { id: 'graphs', label: 'Graphs', color: '#2f81f7' },
  { id: 'trees', label: 'Trees', color: '#3fb950' },
  { id: 'dp', label: 'Dynamic Programming', color: '#2f81f7' },
]

export default function AlgorithmSidebar({ onClose }) {
  const { selectedAlgorithm, setSelectedAlgorithm } = useVisualizerStore()
  const [expandedCat, setExpandedCat] = useState('sorting')

  const algosInCat = cat => ALGORITHMS.filter(a => a.category === cat)

  return (
    <div className="h-full w-full overflow-y-auto border-r" style={{ borderColor: 'var(--border-color)', background: 'var(--background)' }}>
      <div className="p-3 space-y-0.5">
        {CATEGORIES.map(cat => (
          <div key={cat.id}>
            {/* Category header */}
            <button
              className="w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors hover:bg-gh-muted"
              onClick={() => setExpandedCat(expandedCat === cat.id ? null : cat.id)}
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-gh-subtle">{cat.label}</span>
              <ChevronRight
                size={12}
                className="text-gh-subtle transition-transform"
                style={{ transform: expandedCat === cat.id ? 'rotate(90deg)' : 'none' }}
              />
            </button>

            {/* Algorithms in category */}
            {expandedCat === cat.id && (
              <div className="space-y-0.5 mb-1">
                {algosInCat(cat.id).map(algo => (
                  <button
                    key={algo.id}
                    id={`algo-${algo.id}`}
                    className={selectedAlgorithm === algo.id ? 'nav-item-active' : 'nav-item'}
                    onClick={() => {
                      setSelectedAlgorithm(algo.id)
                      if (onClose) onClose()
                    }}
                  >
                    <span className="flex-1">{algo.name}</span>
                    <span className={`badge text-[9px] ${algo.difficulty === 'Easy' ? 'badge-easy' : algo.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'}`}>
                      {algo.difficulty[0]}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
