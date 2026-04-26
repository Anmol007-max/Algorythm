import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Cpu } from 'lucide-react'

const KEYWORD_COLORS = {
  'function': '#e06c75',
  'const': '#c678dd',
  'let': '#c678dd',
  'var': '#c678dd',
  'for': '#e06c75',
  'while': '#e06c75',
  'if': '#e06c75',
  'else': '#e06c75',
  'return': '#e06c75',
  'new': '#c678dd',
  'of': '#c678dd',
  'true': '#d19a66',
  'false': '#d19a66',
  'null': '#d19a66',
}

function SyntaxLine({ line }) {
  // Very simple syntax colorizer
  const tokens = line.split(/(\b(?:function|const|let|var|for|while|if|else|return|new|of|true|false|null)\b|\/\/.*$|"[^"]*"|'[^']*'|\d+)/g)
  return (
    <span>
      {tokens.map((tok, i) => {
        if (KEYWORD_COLORS[tok]) return <span key={i} style={{ color: KEYWORD_COLORS[tok] }}>{tok}</span>
        if (tok.startsWith('//')) return <span key={i} style={{ color: '#5c6370', fontStyle: 'italic' }}>{tok}</span>
        if (/^["']/.test(tok)) return <span key={i} style={{ color: '#98c379' }}>{tok}</span>
        if (/^\d+$/.test(tok)) return <span key={i} style={{ color: '#d19a66' }}>{tok}</span>
        return <span key={i} style={{ color: '#e6edf3' }}>{tok}</span>
      })}
    </span>
  )
}

export default function CodePanel({ algorithm, currentStep, steps }) {
  if (!algorithm) return null

  const codeText = algorithm.pseudocode || algorithm.code || ''
  const codeLines = codeText.split('\n')
  const step = steps[currentStep]
  const activeLine = step?.codeLine ?? step?.activeCodeLine ?? -1

  return (
    <div className="h-full flex flex-col" style={{ background: '#0a0e18', borderLeft: '1px solid #21262d' }}>
      {/* Mac-style header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b shrink-0"
           style={{ borderColor: '#21262d', background: '#0d1117' }}>
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: '#f85149' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#d29922' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#3fb950' }} />
          </div>
          <span className="text-[11px] font-mono ml-2 text-muted">{algorithm.id}.js</span>
        </div>
        <Code2 size={13} className="text-muted" />
      </div>

      {/* Complexity row */}
      <div className="flex items-center gap-2 px-3 py-2 border-b shrink-0"
           style={{ borderColor: '#21262d', background: '#0d1117' }}>
        <Cpu size={11} className="text-muted" />
        <span className="text-[10px] font-mono badge badge-blue">T: {algorithm.complexity.time}</span>
        <span className="text-[10px] font-mono badge badge-green">S: {algorithm.complexity.space}</span>
        {activeLine >= 0 && (
          <motion.span
            key={activeLine}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="ml-auto text-[10px] font-mono text-link"
          >
            L{activeLine + 1}
          </motion.span>
        )}
      </div>

      {/* Code lines */}
      <div className="flex-1 overflow-auto py-3" style={{ minHeight: 0 }}>
        <div className="font-mono text-[12px] leading-6">
          {codeLines.map((line, i) => {
            const isActive = i === activeLine
            const indent = line.match(/^(\s*)/)?.[1]?.length || 0

            return (
              <motion.div
                key={i}
                className={`flex items-start group relative transition-all duration-100 ${isActive ? 'code-line-active' : 'code-line-normal'}`}
                animate={isActive ? { backgroundColor: 'rgba(47,129,247,0.12)' } : { backgroundColor: 'transparent' }}
              >
                {/* Active line glow */}
                {isActive && (
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-0.5"
                    style={{ background: '#2f81f7', boxShadow: '0 0 8px #2f81f7' }}
                    layoutId="activeLine"
                  />
                )}

                {/* Line number */}
                <span
                  className="text-right px-2 select-none shrink-0 w-8 transition-colors"
                  style={{
                    color: isActive ? '#2f81f7' : '#4a5568',
                    fontSize: 10,
                    lineHeight: '24px',
                    userSelect: 'none',
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {i + 1}
                </span>

                {/* Code */}
                <span
                  className="flex-1 pr-4 overflow-hidden"
                  style={{ whiteSpace: 'pre', display: 'block', paddingLeft: indent > 0 ? 0 : 0 }}
                >
                  <SyntaxLine line={line} />
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Status footer */}
      <div className="shrink-0 px-3 py-2 border-t flex items-center gap-2"
           style={{ borderColor: '#21262d', background: '#0d1117' }}>
        <AnimatePresence mode="wait">
          {activeLine >= 0 ? (
            <motion.div
              key="active"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1.5"
            >
              <span className="status-live" />
              <span className="text-[10px] font-mono text-success">Executing line {activeLine + 1}</span>
            </motion.div>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-mono text-muted"
            >
              {steps.length > 0 ? `${steps.length} steps generated` : '← Run to trace execution'}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
