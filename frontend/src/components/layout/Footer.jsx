import { Link } from 'react-router-dom'
import { Binary } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t mt-auto" style={{ borderColor: 'var(--border-color)', background: 'var(--border-muted)' }}>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md flex items-center justify-center p-0.5 bg-gh-blue bg-opacity-10 border border-gh-blue border-opacity-20 shadow-sm">
              <img 
                src="/logo.png" 
                alt="Algorythm Logo" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" class="w-full h-full text-gh-blue" xmlns="http://www.w3.org/2000/svg"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"></path><path d="M6 21a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3z"></path></svg>';
                }}
              />
            </div>
            <span className="font-semibold text-gh-text text-base tracking-wide ml-1">
              Algo<span style={{ color: 'var(--primary)' }}>r</span><span style={{ color: '#00a3c4' }}>y</span>thm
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
