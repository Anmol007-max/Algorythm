import { Link } from 'react-router-dom'
import { BarChart2, Search, GitBranch, TreePine, Layers, Code2, Cpu, Zap, MousePointerClick, Settings2, PlayCircle, Bot } from 'lucide-react'

const features = [
  { icon: BarChart2, title: 'Sorting Algorithms', desc: 'Bubble, Merge, Quick, Heap, Counting Sort with animated bars', color: '#0969da' },
  { icon: Search, title: 'Searching Algorithms', desc: 'Linear, Binary, Jump, Interpolation search', color: '#1a7f37' },
  { icon: GitBranch, title: 'Graph Algorithms', desc: 'BFS, DFS, Dijkstra, Bellman-Ford, Prim, Kruskal', color: '#0969da' },
  { icon: TreePine, title: 'Tree Algorithms', desc: 'BST Insert/Delete, AVL Trees, Heap, all traversals', color: '#1a7f37' },
  { icon: Layers, title: 'Dynamic Programming', desc: 'Fibonacci, Knapsack, LCS, Coin Change, Edit Distance', color: '#0969da' },
  { icon: Code2, title: 'Custom Execution', desc: 'Write JavaScript and execute live in a secure sandbox', color: '#1a7f37' },
]

import { quotes } from '../data/quotes'

export default function About() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const todaysQuote = quotes[dayOfYear % quotes.length];

  return (
    <div className="pt-14 max-w-4xl mx-auto px-6 py-10 space-y-12">
      {/* Hero */}
      <div>
        <h1 className="page-title mb-2">About Algorythm</h1>
        <p className="text-gh-subtle text-base leading-relaxed max-w-2xl">
          Open-source DSA algorithm visualization platform. Step through sorting, graph traversal, and dynamic programming algorithms interactively. Practice with 100+ executable LeetCode-style problems.
        </p>
        <div className="flex gap-3 mt-5">
          <Link to="/visualizer" className="btn-primary text-sm">
            <Zap size={14} /> Open Visualizer
          </Link>
          <Link to="/problems" className="btn-secondary text-sm">
            Browse Problems
          </Link>
        </div>
      </div>

      {/* Features */}
      <div>
        <h2 className="section-title mb-4">Features</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {features.map(f => (
            <div key={f.title} className="card p-4 hover:border-gh-blue/40 transition-colors">
              <f.icon size={18} style={{ color: f.color }} className="mb-2" />
              <h3 className="font-semibold text-sm text-gh-text mb-1">{f.title}</h3>
              <p className="text-xs text-gh-subtle">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quote of the Day */}
      <div>
        <h2 className="section-title mb-4">Quote of the Day</h2>
        <div className="card p-6 border-gh-border relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-gh-blue/5 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <svg className="w-8 h-8 text-gh-blue/40 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 14">
              <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"/>
            </svg>
            <p className="text-lg md:text-xl text-gh-text italic font-medium leading-relaxed">
              "{todaysQuote}"
            </p>
          </div>
        </div>
      </div>

      {/* Workflow */}
      <div className="pb-8">
        <h2 className="section-title mb-6">How Algorythm Works</h2>
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-[28px] top-4 bottom-8 w-px bg-gh-border" style={{ borderColor: 'var(--border-color)' }}></div>
          
          <div className="space-y-8">
            {/* Step 1 */}
            <div className="relative flex gap-5 items-start group">
              <div className="w-14 h-14 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex shrink-0 items-center justify-center relative z-10 text-gh-blue shadow-lg group-hover:scale-110 group-hover:border-[var(--primary)] transition-all">
                <MousePointerClick size={22} />
              </div>
              <div className="pt-1.5">
                <h3 className="text-base font-bold text-gh-text mb-1.5 flex items-center gap-2">Choose an Algorithm <span className="text-[10px] uppercase tracking-wider text-gh-subtle bg-[var(--border-muted)] px-2 py-0.5 rounded-sm">Explore</span></h3>
                <p className="text-sm text-gh-subtle leading-relaxed max-w-xl">
                  Select from over 12 built-in algorithms spanning 5 distinct computer science categories. Whether it's pathfinding via Dijkstra or dividing arrays with Quick Sort, Algorythm gives you access instantly.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex gap-5 items-start group">
              <div className="w-14 h-14 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex shrink-0 items-center justify-center relative z-10 text-gh-green shadow-lg group-hover:scale-110 group-hover:border-gh-green transition-all">
                <Settings2 size={22} />
              </div>
              <div className="pt-1.5">
                <h3 className="text-base font-bold text-gh-text mb-1.5 flex items-center gap-2">Configure Input State <span className="text-[10px] uppercase tracking-wider text-gh-subtle bg-[var(--border-muted)] px-2 py-0.5 rounded-sm">Setup</span></h3>
                <p className="text-sm text-gh-subtle leading-relaxed max-w-xl">
                  Algorythm auto-prepares the exact data structure required—be it an unsorted array, a hierarchical tree, a weighted graph, or a dynamic programming matrix—getting everything ready to trace perfectly.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex gap-5 items-start group">
              <div className="w-14 h-14 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex shrink-0 items-center justify-center relative z-10 text-[#d29922] shadow-lg group-hover:scale-110 group-hover:border-[#d29922] transition-all">
                <PlayCircle size={22} />
              </div>
              <div className="pt-1.5">
                <h3 className="text-base font-bold text-gh-text mb-1.5 flex items-center gap-2">Step-by-Step UI Execution <span className="text-[10px] uppercase tracking-wider text-gh-subtle bg-[var(--border-muted)] px-2 py-0.5 rounded-sm">Play</span></h3>
                <p className="text-sm text-gh-subtle leading-relaxed max-w-xl">
                  Hit run and watch geometry map exactly to the pseudo-code tracking on your right. Values shift, colors indicate "visited" vs "processing," and variables update dynamically as the algorithm reaches conclusion.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative flex gap-5 items-start group">
              <div className="w-14 h-14 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex shrink-0 items-center justify-center relative z-10 text-gh-blue shadow-[0_0_15px_rgba(9,105,218,0.08)] group-hover:shadow-[0_0_20px_rgba(9,105,218,0.2)] transition-all">
                <Bot size={22} />
              </div>
              <div className="pt-1.5">
                <h3 className="text-base font-bold text-gh-text mb-1.5 flex items-center gap-2">The AlgoKun AI Subroutine <span className="text-[10px] uppercase tracking-wider text-[var(--primary)] bg-[rgba(9,105,218,0.06)] border border-[rgba(9,105,218,0.25)] px-2.5 py-0.5 rounded-sm shadow-[0_0_8px_rgba(9,105,218,0.08)]">Gemini Built-in</span></h3>
                <p className="text-sm text-gh-subtle leading-relaxed max-w-xl">
                  Link your Google Gemini API key and AlgoKun—your resident AI animated avatar—starts interpreting real-time code executions. She acts as your personal AI tutor, providing intuitive logic breakdowns specific to the exact current frame of animation!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
