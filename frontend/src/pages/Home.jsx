import { motion, useInView, useAnimation } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, ArrowRight, BarChart2, Search, GitBranch, TreePine, Layers, Code2, Terminal } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'
import { Ripple } from '../components/magicui/Ripple'

const categories = [
  { icon: BarChart2, label: 'Sorting', desc: 'Bubble · Merge · Quick · Heap', count: 6, to: '/visualizer', color: '#0969da' },
  { icon: Search, label: 'Searching', desc: 'Linear · Binary · Jump', count: 4, to: '/visualizer', color: '#1a7f37' },
  { icon: GitBranch, label: 'Graphs', desc: 'BFS · DFS · Dijkstra · Bellman-Ford', count: 6, to: '/visualizer', color: '#0969da' },
  { icon: TreePine, label: 'Trees', desc: 'BST · AVL · Heap · Traversals', count: 4, to: '/visualizer', color: '#1a7f37' },
  { icon: Layers, label: 'Dynamic Programming', desc: 'Fibonacci · Knapsack · LCS · Edit Distance', count: 5, to: '/visualizer', color: '#0969da' },
  { icon: Code2, label: 'Custom Code', desc: 'Run your own JavaScript algorithm', count: null, to: '/custom', color: '#1a7f37' },
]

// ── Animated counter ──────────────────────────────────────────────
function Counter({ from = 0, to, suffix = '' }) {
  const [val, setVal] = useState(from)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = null
    const duration = 1200
    const raf = requestAnimationFrame(function step(ts) {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.floor(from + (to - from) * eased))
      if (progress < 1) requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return <span ref={ref} className="stat-glow">{val}{suffix}</span>
}

// ── Glitch text ───────────────────────────────────────────────────
function GlitchText({ children }) {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    const trigger = () => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 300)
    }
    const id = setInterval(trigger, 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <span
      className="relative inline-block"
      style={glitching ? { animation: 'glitch 0.3s steps(2) infinite' } : {}}
    >
      {children}
      {/* Glitch pseudo-layers */}
      {glitching && (
        <>
          <span
            className="absolute inset-0"
            style={{ color: 'var(--primary)', transform: 'translate(-2px, 0)', clipPath: 'polygon(0 20%, 100% 20%, 100% 40%, 0 40%)', opacity: 0.8 }}
            aria-hidden
          >{children}</span>
          <span
            className="absolute inset-0"
            style={{ color: 'var(--danger)', transform: 'translate(2px, 0)', clipPath: 'polygon(0 60%, 100% 60%, 100% 80%, 0 80%)', opacity: 0.8 }}
            aria-hidden
          >{children}</span>
        </>
      )}
    </span>
  )
}

// ── Floating particle ──────────────────────────────────────────────
function Particle({ x, y, size, color, duration, delay }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, opacity: 0.15 }}
      animate={{ y: [0, -30, 0], opacity: [0.1, 0.25, 0.1] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

// ── Typing line (terminal style) ───────────────────────────────────
const TERMINAL_LINES = [
  '$ algorythm --run bubble-sort --array [64,34,25,12,22]',
  '> Step 1: Comparing a[0]=64 and a[1]=34 → Swap!',
  '> Step 2: Comparing a[1]=34 and a[2]=25 → Swap!',
  '> ✓ Sorted: [12, 22, 25, 34, 64] in 43 steps',
  '$ algorythm --run binary-search --target 25',
  '> lo=0, hi=4, mid=2 → arr[2]=25 Found! Index 2',
]

function TerminalPreview() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [lines, setLines] = useState([''])

  useEffect(() => {
    if (lineIndex >= TERMINAL_LINES.length) return
    const target = TERMINAL_LINES[lineIndex]
    if (charIndex < target.length) {
      const timeout = setTimeout(() => setCharIndex(c => c + 1), 28)
      return () => clearTimeout(timeout)
    } else {
      setLines(prev => {
        const updated = [...prev]
        updated[lineIndex] = target
        return [...updated, '']
      })
      const timeout = setTimeout(() => { setLineIndex(l => l + 1); setCharIndex(0) }, 600)
      return () => clearTimeout(timeout)
    }
  }, [lineIndex, charIndex])

  useEffect(() => {
    if (lineIndex < lines.length - 1) return
    setLines(prev => {
      const updated = [...prev]
      updated[lineIndex] = TERMINAL_LINES[lineIndex]?.slice(0, charIndex) ?? ''
      return updated
    })
  }, [charIndex])

  return (
    <div className="card p-4 mt-10 font-mono text-xs" style={{ background: 'var(--card-bg)' }}>
      <div className="flex items-center gap-2 mb-3">
        <Terminal size={12} className="text-muted" />
        <span className="text-muted">Algorythm Terminal Preview</span>
        <div className="ml-auto flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#cf222e' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#d4a72c' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#1a7f37' }} />
        </div>
      </div>
      <div className="space-y-1 min-h-[100px]">
        {lines.map((line, i) => (
          <div key={i} style={{ color: i === lineIndex ? 'var(--foreground)' : 'var(--text-muted)' }}>
            {line === '' ? (
              <motion.span className="text-gh-text font-bold" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>▌</motion.span>
            ) : (
              <>
                <span style={{ color: line.startsWith('$') ? '#1a7f37' : line.startsWith('>') ? '#0969da' : 'var(--foreground)' }}>
                  {line}
                </span>
                {i === lineIndex && (
                  <motion.span className="text-gh-text font-bold" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }}>▌</motion.span>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Animated grid card ──────────────────────────────────────────────
function CategoryCard({ cat, index }) {
  const ref = useRef(null)

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    ref.current.style.setProperty('--mouse-x', `${x}%`)
    ref.current.style.setProperty('--mouse-y', `${y}%`)
  }

  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}
    >
      <Link
        to={cat.to}
        ref={ref}
        onMouseMove={handleMouseMove}
        className="card-glow card-hover glass-panel p-5 flex flex-col gap-3"
      >
        <div className="flex items-start justify-between">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center"
               style={{ background: `${cat.color}14`, border: `1px solid ${cat.color}30` }}>
            <cat.icon size={18} style={{ color: cat.color }} />
          </div>
          {cat.count && <span className="badge badge-blue text-[10px]">{cat.count} algos</span>}
        </div>
        <div>
          <h3 className="font-bold text-sm text-gh-text mb-1">{cat.label}</h3>
          <p className="text-xs text-muted">{cat.desc}</p>
        </div>
        <div className="flex items-center gap-1 text-xs" style={{ color: cat.color }}>
          Explore <ArrowRight size={12} />
        </div>
      </Link>
    </motion.div>
  )
}

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  x: Math.random() * 100, y: Math.random() * 100,
  size: Math.random() * 4 + 2,
  color: i % 2 === 0 ? '#0969da' : '#1a7f37',
  duration: 3 + Math.random() * 4,
  delay: Math.random() * 3,
}))

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

export default function Home() {
  return (
    <div className="pt-14 min-h-screen relative overflow-hidden">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p, i) => <Particle key={i} {...p} />)}
      </div>

      {/* Grid background */}
      <div className="fixed inset-0 pointer-events-none grid-lines opacity-40" />

      {/* ── Hero ── */}
      <section className="relative max-w-4xl mx-auto px-6 pt-20 pb-12 overflow-visible isolate">
        <Ripple className="-z-10" mainCircleOpacity={0.06} mainCircleSize={180} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Tag */}
          <motion.div
            className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full mb-6 border"
            style={{ borderColor: 'rgba(9,105,218,0.3)', background: 'rgba(9,105,218,0.06)', color: 'var(--primary)' }}
            animate={{ boxShadow: ['0 0 0px rgba(9,105,218,0)', '0 0 12px rgba(9,105,218,0.15)', '0 0 0px rgba(9,105,218,0)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <span className="status-live" />
            Open Source · 71 problems · No login
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-display font-black tracking-tight mb-6 leading-[1.1]">
            <GlitchText>Visualize Code</GlitchText>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2f81f7] via-[#79c0ff] to-[#d2a8ff] animate-gradient-x pb-2 inline-block">In Real-Time</span>
          </h1>

          <p className="text-muted text-lg max-w-xl mb-8 leading-relaxed">
            Interactive visualizer with <span className="text-success font-semibold">AlgoKun</span> — an animated avatar that explains every step.
            100+ executable LeetCode-style problems.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link to="/visualizer" className="btn-primary">
              <Zap size={15} />
              Open Visualizer
              <ArrowRight size={14} />
            </Link>
            <Link to="/problems" className="btn-secondary">
              Browse 71+ Problems
            </Link>
          </div>
        </motion.div>

        {/* Terminal preview */}
        <TerminalPreview />
      </section>

      {/* ── Stats ── */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Algorithms', to: 12 },
            { label: 'Problems', to: 71 },
            { label: 'Categories', to: 5 },
            { label: 'Lines of Code', to: 4800, suffix: '+' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="glass-panel rounded-xl p-4 text-center"
            >
              <div className="text-2xl font-black mb-0.5">
                <Counter to={s.to} suffix={s.suffix || ''} />
              </div>
              <div className="text-xs text-muted">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── AlgoKun Feature callout ── */}
      <section className="max-w-4xl mx-auto px-6 pb-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="card p-6 flex flex-col md:flex-row items-center gap-6 border-animated"
          style={{ borderColor: 'rgba(9,105,218,0.2)', background: 'linear-gradient(135deg, #f6f8fa 0%, #ffffff 100%)' }}
        >
          {/* Avatar preview */}
          <div className="w-28 h-28 shrink-0 relative">
            <div className="absolute inset-0 rounded-full" style={{ background: 'radial-gradient(circle, rgba(9,105,218,0.1) 0%, transparent 70%)' }} />
            <svg viewBox="0 0 160 200" className="w-full h-full">
              <defs>
                <radialGradient id="sg2" cx="50%" cy="40%" r="60%">
                  <stop offset="0%" stopColor="#FFD5B0" />
                  <stop offset="100%" stopColor="#FFBD8A" />
                </radialGradient>
              </defs>
              <ellipse cx="80" cy="130" rx="70" ry="70" fill="url(#glowGrad2)" />
              <path d="M20 200 C20 160 35 145 80 140 C125 145 140 160 140 200Z" fill="#1c2541" />
              <ellipse cx="80" cy="78" rx="50" ry="52" fill="#1a1a2e" />
              <ellipse cx="80" cy="82" rx="38" ry="42" fill="url(#sg2)" />
              <path d="M40 70 Q48 38 80 32 Q112 38 120 70 Q108 52 80 48 Q52 52 40 70Z" fill="#1a1a2e" />
              <ellipse cx="63" cy="80" rx="8" ry="9" fill="#1a1a2e" />
              <ellipse cx="63" cy="80" rx="5.5" ry="6.5" fill="#3a6fd8" />
              <ellipse cx="97" cy="80" rx="8" ry="9" fill="#1a1a2e" />
              <ellipse cx="97" cy="80" rx="5.5" ry="6.5" fill="#3a6fd8" />
              <ellipse cx="60" cy="77" rx="1.5" ry="2" fill="white" opacity="0.8" />
              <ellipse cx="94" cy="77" rx="1.5" ry="2" fill="white" opacity="0.8" />
              <path d="M70 102 Q80 112 90 102" stroke="#c0695a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="54" cy="92" rx="8" ry="5" fill="#FFB3A0" opacity="0.4" />
              <ellipse cx="106" cy="92" rx="8" ry="5" fill="#FFB3A0" opacity="0.4" />
              <path d="M36 66 Q43 56 54 52" stroke="#2f81f7" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
            </svg>
          </div>
          <div>
            <h2 className="font-bold text-lg text-gh-text mb-2">Meet AlgoKun — Your AI Algorithm Tutor</h2>
            <p className="text-sm text-muted leading-relaxed">
              AlgoKun is an animated avatar that lives in the Visualizer. She explains every algorithm step in plain English, types it out live, and gestures while you watch the animation. Think of her as your personal CS tutor.
            </p>
            <Link to="/visualizer" className="btn-primary mt-3 inline-flex text-xs">
              <Zap size={13} /> Meet AlgoKun
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Categories ── */}
      <section className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="section-title mb-5">Explore by Category</h2>
        <motion.div
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {categories.map((cat, i) => <CategoryCard key={cat.label} cat={cat} index={i} />)}
        </motion.div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="glass-panel rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div>
            <h2 className="font-bold text-xl mb-1">Ready to practice?</h2>
            <p className="text-muted text-sm">71 problems with executable test cases. Edit, run, verify — in browser.</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link to="/problems" className="btn-primary">Browse Problems</Link>
            <Link to="/visualizer" className="btn-secondary">Visualizer</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
