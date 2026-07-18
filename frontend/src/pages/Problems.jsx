import { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, ChevronRight, Play, CheckCircle2, XCircle, Clock, RotateCcw, Code2 } from 'lucide-react'
import { PROBLEMS } from '../data/problems'
import Editor from '@monaco-editor/react'

const CATEGORIES = ['All', 'Array', 'Sorting', 'Searching', 'Graphs', 'Dynamic Programming', 'Trees', 'Strings', 'Linked List', 'Stack', 'Sliding Window', 'Backtracking', 'Bit Manipulation']
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard']

function runTests(code, testCases) {
  if (!testCases || testCases.length === 0) return { skipped: true }
  const results = []
  try {
    // Safety check
    const FORBIDDEN = ['process', 'require', 'import', 'fetch', 'XMLHttpRequest', 'document', 'window', 'localStorage', 'eval', 'Function', 'child_process']
    for (const kw of FORBIDDEN) {
      if (code.includes(kw)) return { error: `Forbidden keyword: "${kw}"` }
    }
    // eslint-disable-next-line no-new-func
    const fn = new Function(`
      "use strict";
      ${code}
      return { ${testCases.map(t => t.fn).filter((v,i,a)=>a.indexOf(v)===i).join(', ')} };
    `)
    const fns = fn()
    for (const tc of testCases) {
      const start = performance.now()
      let actual, error
      try {
        actual = fns[tc.fn](...tc.args)
      } catch (e) {
        error = e.message
      }
      const elapsed = (performance.now() - start).toFixed(2)
      const pass = !error && JSON.stringify(actual) === JSON.stringify(tc.expected)
      results.push({ args: tc.args, expected: tc.expected, actual, pass, elapsed, error })
    }
  } catch (e) {
    return { error: e.message }
  }
  return { results }
}

function DifficultyBadge({ d }) {
  const cls = d === 'Easy' ? 'badge-easy' : d === 'Medium' ? 'badge-medium' : 'badge-hard'
  return <span className={`badge ${cls}`}>{d}</span>
}

function ProblemRow({ problem }) {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('description') // description | solution | run
  const [code, setCode] = useState(problem.solution)
  const [testResult, setTestResult] = useState(null)
  const [running, setRunning] = useState(false)

  const handleRun = () => {
    setRunning(true)
    setTestResult(null)
    setTimeout(() => {
      const result = runTests(code, problem.testCases)
      setTestResult(result)
      setRunning(false)
    }, 100)
  }

  const passCount = testResult?.results?.filter(r => r.pass).length ?? 0
  const totalTests = testResult?.results?.length ?? 0
  const allPass = passCount === totalTests && totalTests > 0

  return (
    <div className="border-b" style={{ borderColor: 'var(--border-color)' }}>
      {/* Row header */}
      <button
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gh-muted transition-colors text-left"
        onClick={() => setOpen(!open)}
      >
        <span className="text-gh-subtle text-xs font-mono w-10 shrink-0">#{problem.num}</span>
        <span className="flex-1 text-sm font-medium text-gh-text">{problem.title}</span>
        <div className="flex items-center gap-2 shrink-0">
          {problem.tags.slice(0,2).map(t => (
            <span key={t} className="badge badge-blue hidden sm:inline-flex">{t}</span>
          ))}
          <DifficultyBadge d={problem.difficulty} />
          {open ? <ChevronDown size={14} className="text-gh-subtle" /> : <ChevronRight size={14} className="text-gh-subtle" />}
        </div>
      </button>

      {/* Expanded panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1">
              {/* Tabs */}
              <div className="flex items-center gap-0 border-b mb-4" style={{ borderColor: 'var(--border-color)' }}>
                {['description', 'solution', 'run'].map(t => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`tab capitalize ${tab === t ? 'tab-active' : ''}`}
                  >
                    {t === 'run' ? '▶ Run Tests' : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              {/* Description tab */}
              {tab === 'description' && (
                <div className="space-y-4 text-sm">
                  <p className="text-gh-text leading-relaxed">{problem.description}</p>
                  {problem.examples.map((ex, i) => (
                    <div key={i} className="card p-3">
                      <p className="text-xs text-gh-subtle mb-1.5 font-semibold">Example {i+1}:</p>
                      <p className="font-mono text-xs text-gh-subtle">Input: <span className="text-gh-text">{ex.input}</span></p>
                      <p className="font-mono text-xs text-gh-subtle">Output: <span className="text-gh-text">{ex.output}</span></p>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-xs text-gh-subtle">Tags:</span>
                    {problem.tags.map(t => <span key={t} className="badge badge-blue text-[10px]">{t}</span>)}
                  </div>
                </div>
              )}

              {/* Solution tab */}
              {tab === 'solution' && (
                <div className="rounded-md overflow-hidden border" style={{ borderColor: 'var(--border-color)' }}>
                  <Editor
                    height="220px"
                    language="javascript"
                    value={problem.solution}
                    options={{ readOnly: true, minimap: { enabled: false }, fontSize: 12, scrollBeyondLastLine: false, lineNumbers: 'on', theme: 'vs' }}
                    theme="vs"
                  />
                </div>
              )}

              {/* Run tab */}
              {tab === 'run' && (
                <div className="space-y-3">
                  {/* Editable code editor */}
                  <div className="rounded-md overflow-hidden border" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="flex items-center justify-between px-3 py-1.5 border-b" style={{ borderColor: 'var(--border-color)', background: 'var(--card-hover-bg)' }}>
                      <span className="text-xs font-mono text-gh-subtle">main.js — editable</span>
                      <div className="flex gap-2">
                        <button
                          className="btn-ghost py-1 px-2 text-xs"
                          onClick={() => { setCode(problem.solution); setTestResult(null) }}
                          title="Reset to original"
                        >
                          <RotateCcw size={11} /> Reset
                        </button>
                        <button
                          id={`run-${problem.id}`}
                          className="btn-success py-1 px-3 text-xs"
                          onClick={handleRun}
                          disabled={running}
                        >
                          {running ? (
                            <span className="flex items-center gap-1.5"><Clock size={11} className="animate-spin" /> Running...</span>
                          ) : (
                            <span className="flex items-center gap-1.5"><Play size={11} /> Run Tests</span>
                          )}
                        </button>
                      </div>
                    </div>
                    <Editor
                      height="260px"
                      language="javascript"
                      value={code}
                      onChange={v => setCode(v || '')}
                      options={{ minimap: { enabled: false }, fontSize: 12, scrollBeyondLastLine: false, lineNumbers: 'on' }}
                      theme="vs"
                    />
                  </div>

                  {/* Test results */}
                  {testResult && (
                    <div className="space-y-2">
                      {testResult.error && (
                        <div className="card p-3 border-gh-red/40 flex items-start gap-2">
                          <XCircle size={14} className="text-gh-red mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-gh-red mb-0.5">Execution Error</p>
                            <p className="text-xs font-mono text-gh-text">{testResult.error}</p>
                          </div>
                        </div>
                      )}

                      {testResult.skipped && (
                        <div className="card p-3 flex items-center gap-2">
                          <Code2 size={14} className="text-gh-subtle" />
                          <p className="text-xs text-gh-subtle">This problem uses node-type data structures — test manually using the solution above.</p>
                        </div>
                      )}

                      {testResult.results && (
                        <>
                          <div className={`card p-3 flex items-center gap-2 ${allPass ? 'border-gh-green/40' : 'border-gh-red/40'}`}
                               style={{ borderColor: allPass ? 'rgba(26,127,55,0.4)' : 'rgba(207,34,46,0.4)' }}>
                            {allPass
                              ? <CheckCircle2 size={14} className="text-success shrink-0" />
                              : <XCircle size={14} className="text-danger shrink-0" />}
                            <span className="text-xs font-semibold" style={{ color: allPass ? 'var(--success)' : 'var(--danger)' }}>
                              {passCount}/{totalTests} test cases passed
                            </span>
                          </div>

                          {testResult.results.map((r, i) => (
                            <div key={i} className="card p-3 space-y-1.5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5">
                                  {r.pass
                                    ? <CheckCircle2 size={12} className="text-success" />
                                    : <XCircle size={12} className="text-danger" />}
                                  <span className="text-xs font-semibold text-gh-text">Test {i+1}</span>
                                </div>
                                <span className="text-[10px] font-mono text-gh-subtle">{r.elapsed}ms</span>
                              </div>
                              {r.error ? (
                                <p className="text-xs font-mono text-danger">{r.error}</p>
                              ) : (
                                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                                  <div>
                                    <span className="text-gh-subtle">Expected: </span>
                                    <span className="text-gh-text">{JSON.stringify(r.expected)}</span>
                                  </div>
                                  <div>
                                    <span className="text-gh-subtle">Got: </span>
                                    <span style={{ color: r.pass ? 'var(--success)' : 'var(--danger)' }}>{JSON.stringify(r.actual)}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Problems() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')

  const filtered = useMemo(() => {
    return PROBLEMS.filter(p => {
      const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      const matchCat = category === 'All' || p.category === category
      const matchDiff = difficulty === 'All' || p.difficulty === difficulty
      return matchSearch && matchCat && matchDiff
    })
  }, [search, category, difficulty])

  const counts = useMemo(() => ({
    Easy: PROBLEMS.filter(p => p.difficulty === 'Easy').length,
    Medium: PROBLEMS.filter(p => p.difficulty === 'Medium').length,
    Hard: PROBLEMS.filter(p => p.difficulty === 'Hard').length,
  }), [])

  return (
    <div className="pt-14 max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="page-title mb-1">Problems</h1>
        <p className="text-gh-subtle text-sm">{PROBLEMS.length} problems · Click "Run Tests" to execute in browser</p>
      </div>

      {/* Stats row */}
      <div className="flex gap-4 mb-6 text-xs">
        <span className="badge badge-easy">{counts.Easy} Easy</span>
        <span className="badge badge-medium">{counts.Medium} Medium</span>
        <span className="badge badge-hard">{counts.Hard} Hard</span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gh-subtle" />
          <input
            id="problem-search"
            className="input-field pl-8"
            placeholder="Search problems or tags..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <select
          id="category-filter"
          className="input-field w-auto"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          id="difficulty-filter"
          className="input-field w-auto"
          value={difficulty}
          onChange={e => setDifficulty(e.target.value)}
        >
          {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Problem list */}
      <div className="card overflow-hidden">
        {/* Table header */}
        <div className="flex items-center gap-3 px-4 py-2 border-b" style={{ borderColor: 'var(--border-color)', background: 'var(--card-hover-bg)' }}>
          <span className="text-xs text-gh-subtle w-10">#</span>
          <span className="text-xs text-gh-subtle flex-1">Title</span>
          <span className="text-xs text-gh-subtle">Difficulty</span>
          <span className="w-5" />
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gh-subtle text-sm">No problems match your filters.</p>
            <button className="btn-secondary mt-3 text-xs" onClick={() => { setSearch(''); setCategory('All'); setDifficulty('All') }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div>
            {filtered.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(i * 0.015, 0.5) }}>
                <ProblemRow problem={p} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-gh-subtle mt-4 text-center">
        Showing {filtered.length} of {PROBLEMS.length} problems
      </p>
    </div>
  )
}
