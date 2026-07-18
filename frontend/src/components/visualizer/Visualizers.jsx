import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as d3 from 'd3'

// ──────────────────────────────────────────────
// Sorting Visualizer
// ──────────────────────────────────────────────
export function SortingVisualizer({ step }) {
  if (!step?.array) return <div className="flex-1 flex items-center justify-center text-gh-subtle text-sm">Click Run to start</div>

  const arr = step.array
  const max = Math.max(...arr)

  return (
    <div className="flex-1 flex items-end justify-center gap-1 px-4">
      <AnimatePresence>
        {arr.map((val, i) => {
          const isComparing = step.comparing?.includes(i)
          const isSorted = step.sorted?.includes(i)
          const isPivot = step.pivot === i

          let bg = '#afb8c1'
          if (isSorted) bg = '#1a7f37'
          else if (isComparing) bg = '#cf222e'
          else if (isPivot) bg = '#9a6700'
          else bg = '#0969da'

          return (
            <motion.div
              key={i}
              layout
              className="flex-1 flex flex-col items-center gap-1 min-w-0"
              style={{ maxWidth: 48 }}
            >
              <span className="text-[10px] font-mono text-gh-subtle">{val}</span>
              <motion.div
                className="w-full rounded-sm"
                style={{ height: `${(val / max) * 200}px`, background: bg }}
                animate={{ height: `${(val / max) * 200}px`, backgroundColor: bg }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

// ──────────────────────────────────────────────
// Searching Visualizer
// ──────────────────────────────────────────────
export function SearchingVisualizer({ step }) {
  if (!step?.array) return <div className="flex-1 flex items-center justify-center text-gh-subtle text-sm">Click Run to start</div>

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4">
      <div className="flex flex-wrap gap-1.5 justify-center max-w-xl">
        {step.array.map((val, i) => {
          const isTarget = step.found === i
          const isMid = step.mid === i
          const isActive = step.range?.includes(i)

          let bg = 'var(--card-bg)'
          let border = 'var(--border-color)'
          let textColor = 'var(--foreground)'

          if (isTarget) { bg = '#1a7f37'; border = '#2da44e'; textColor = '#ffffff' }
          else if (isMid) { bg = '#0969da'; border = '#54a3ff'; textColor = '#ffffff' }
          else if (isActive) { bg = 'rgba(9, 105, 218, 0.08)'; border = '#0969da'; textColor = '#0969da' }
          else if (step.eliminated?.includes(i)) { bg = 'var(--card-hover-bg)'; border = 'var(--border-muted)'; textColor = 'var(--text-muted)' }

          return (
            <motion.div
              key={i}
              className="w-12 h-12 flex flex-col items-center justify-center rounded-md text-xs font-mono font-semibold"
              style={{ background: bg, border: `1px solid ${border}`, color: textColor }}
              animate={{ backgroundColor: bg }}
              transition={{ duration: 0.15 }}
            >
              <span>{val}</span>
              <span className="text-[9px] opacity-50">{i}</span>
            </motion.div>
          )
        })}
      </div>
      {step.target !== undefined && (
        <p className="text-xs text-gh-subtle font-mono">Target: <span className="text-gh-blue">{step.target}</span></p>
      )}
    </div>
  )
}

// ──────────────────────────────────────────────
// Graph Visualizer (D3 force)
// ──────────────────────────────────────────────
export function GraphViz({ step }) {
  const svgRef = useRef(null)
  // Static graph for display — use nodes/edges from step if available, otherwise default
  const staticNodes = [
    { id: 'A' }, { id: 'B' }, { id: 'C' },
    { id: 'D' }, { id: 'E' }, { id: 'F' },
  ]
  const staticEdges = [
    { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
    { source: 'B', target: 'D' }, { source: 'B', target: 'E' },
    { source: 'C', target: 'F' }, { source: 'E', target: 'F' },
  ]

  useEffect(() => {
    if (!svgRef.current) return
    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const nodes = (step?.nodes || staticNodes).map(n => ({ ...n }))
    const edges = (step?.edges || staticEdges).map(e => ({ ...e }))
    const w = svgRef.current.clientWidth || 600
    const h = svgRef.current.clientHeight || 320

    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(edges).id(d => d.id).distance(80))
      .force('charge', d3.forceManyBody().strength(-250))
      .force('center', d3.forceCenter(w / 2, h / 2))

    const edgeSel = svg.append('g').selectAll('line')
      .data(edges).join('line')
      .attr('stroke', 'var(--border-color)').attr('stroke-width', 1.5)

    const nodeSel = svg.append('g').selectAll('g')
      .data(nodes).join('g')

    nodeSel.append('circle')
      .attr('r', 18)
      .attr('fill', d => {
        if (step?.current === d.id) return '#0969da'
        if (step?.visited?.includes(d.id)) return '#1a7f37'
        if (step?.queue?.includes(d.id) || step?.queued?.includes(d.id)) return '#ddf4ff'
        return '#f6f8fa'
      })
      .attr('stroke', d => {
        if (step?.current === d.id) return '#0969da'
        if (step?.visited?.includes(d.id)) return '#1a7f37'
        if (step?.queue?.includes(d.id) || step?.queued?.includes(d.id)) return '#0969da'
        return 'var(--border-color)'
      })
      .attr('stroke-width', 2)

    nodeSel.append('text')
      .text(d => d.id)
      .attr('text-anchor', 'middle').attr('dy', '0.35em')
      .attr('fill', d => {
        if (step?.current === d.id || step?.visited?.includes(d.id)) return '#ffffff'
        if (step?.queue?.includes(d.id) || step?.queued?.includes(d.id)) return '#0969da'
        return 'var(--foreground)'
      })
      .attr('font-size', 12).attr('font-weight', 600).attr('font-family', 'Inter')

    simulation.on('tick', () => {
      edgeSel
        .attr('x1', d => d.source.x).attr('y1', d => d.source.y)
        .attr('x2', d => d.target.x).attr('y2', d => d.target.y)
      nodeSel.attr('transform', d => `translate(${d.x},${d.y})`)
    })

    return () => simulation.stop()
  }, [step])

  return (
    <div className="flex-1 w-full relative">
      {!step && (
        <div className="absolute inset-0 flex items-center justify-center text-gh-subtle text-sm pointer-events-none">Click Run to start</div>
      )}
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  )
}

// ──────────────────────────────────────────────
// Tree Visualizer (SVG)
// ──────────────────────────────────────────────
function treeLayout(node, x, y, spread) {
  if (!node) return []
  const nodes = [{ ...node, x, y }]
  if (node.left) nodes.push(...treeLayout(node.left, x - spread, y + 70, spread / 2))
  if (node.right) nodes.push(...treeLayout(node.right, x + spread, y + 70, spread / 2))
  return nodes
}

function treeEdges(node, x, y, spread) {
  if (!node) return []
  const edges = []
  if (node.left) {
    edges.push({ x1: x, y1: y, x2: x - spread, y2: y + 70 })
    edges.push(...treeEdges(node.left, x - spread, y + 70, spread / 2))
  }
  if (node.right) {
    edges.push({ x1: x, y1: y, x2: x + spread, y2: y + 70 })
    edges.push(...treeEdges(node.right, x + spread, y + 70, spread / 2))
  }
  return edges
}

export function TreeViz({ step }) {
  if (!step?.tree) return <div className="flex-1 flex items-center justify-center text-gh-subtle text-sm">Click Run to start</div>

  const nodes = treeLayout(step.tree, 280, 40, 110)
  const edges = treeEdges(step.tree, 280, 40, 110)

  return (
    <div className="flex-1 w-full overflow-hidden">
      <svg viewBox="0 0 560 320" className="w-full h-full">
        {edges.map((e, i) => (
          <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="var(--border-color)" strokeWidth={1.5} />
        ))}
        {nodes.map((n, i) => {
          const isActive = step.current === n.val
          const isVisited = step.visited?.includes(n.val)
          const isQueued = step.queue?.includes(n.val) || step.queued?.includes(n.val)
          let fill = 'var(--card-hover-bg)'
          let stroke = 'var(--border-color)'
          let textFill = 'var(--foreground)'

          if (isActive) {
            fill = '#0969da'
            stroke = '#0969da'
            textFill = '#ffffff'
          } else if (isVisited) {
            fill = '#1a7f37'
            stroke = '#1a7f37'
            textFill = '#ffffff'
          } else if (isQueued) {
            fill = '#ddf4ff'
            stroke = '#0969da'
            textFill = '#0969da'
          }

          return (
            <g key={i} transform={`translate(${n.x},${n.y})`}>
              <motion.circle
                r={20}
                fill={fill}
                stroke={stroke}
                strokeWidth={2}
                animate={{ fill }}
                transition={{ duration: 0.2 }}
              />
              <text textAnchor="middle" dy="0.35em" fill={textFill} fontSize={12} fontWeight={600} fontFamily="Inter">{n.val}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// ──────────────────────────────────────────────
// DP Table Visualizer
// ──────────────────────────────────────────────
export function DPTableViz({ step }) {
  if (!step?.table) return <div className="flex-1 flex items-center justify-center text-gh-subtle text-sm">Click Run to start</div>

  const table = step.table
  const rows = Array.isArray(table[0]) ? table : [table]

  return (
    <div className="flex-1 flex flex-col items-center justify-center overflow-auto p-4">
      <div className="border rounded-md overflow-hidden" style={{ borderColor: 'var(--border-color)' }}>
        <table className="border-collapse text-xs font-mono">
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri}>
                {(Array.isArray(row) ? row : [row]).map((cell, ci) => {
                  const isActive = step.current?.[0] === ri && step.current?.[1] === ci
                  return (
                    <motion.td
                      key={ci}
                      className="w-10 h-10 text-center border"
                      style={{
                        borderColor: 'var(--border-muted)',
                        background: isActive ? 'rgba(9,105,218,0.12)' : cell !== 0 ? 'rgba(26,127,55,0.08)' : 'var(--card-bg)',
                        color: isActive ? 'var(--primary)' : cell !== 0 ? 'var(--success)' : 'var(--foreground)',
                        fontWeight: isActive ? '700' : '400',
                      }}
                      animate={{ backgroundColor: isActive ? 'rgba(9,105,218,0.12)' : cell !== 0 ? 'rgba(26,127,55,0.08)' : 'var(--card-bg)' }}
                    >
                      {cell === Infinity ? '∞' : cell}
                    </motion.td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {step.labels && <p className="text-xs text-gh-subtle mt-2 font-mono">{step.labels.join(' · ')}</p>}
    </div>
  )
}
