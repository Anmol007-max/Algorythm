import { Link } from 'react-router-dom'
import { Binary } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: '#21262d', background: '#0d1117' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-6 h-6 flex items-center justify-center">
              <img src="/logo.png" alt="Algorythm Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-medium text-gh-text text-base tracking-wide ml-1">
              Algo<span style={{ color: '#4a8df8' }}>r</span><span style={{ color: '#00d2ff' }}>y</span>thm
            </span>
          </Link>
          <p className="text-xs text-gh-subtle">Open source DSA visualization platform</p>
          <div className="flex items-center gap-4 text-xs text-gh-subtle">
            <Link to="/about" className="hover:text-gh-text transition-colors">Docs</Link>
            <Link to="/problems" className="hover:text-gh-text transition-colors">Problems</Link>
            <Link to="/visualizer" className="hover:text-gh-text transition-colors">Visualizer</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
