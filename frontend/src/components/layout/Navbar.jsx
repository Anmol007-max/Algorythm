import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Binary, Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Visualizer', to: '/visualizer' },
  { label: 'Problems', to: '/problems' },
  { label: 'Custom Code', to: '/custom' },
  { label: 'About', to: '/about' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-panel border-b-0 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center p-1 bg-gh-blue bg-opacity-10 border border-gh-blue border-opacity-20 shadow-sm">
            <img 
              src="/logo.png" 
              alt="Algorythm Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                // Fallback if logo.png fails to load
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" class="w-full h-full text-gh-blue" xmlns="http://www.w3.org/2000/svg"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z"></path><path d="M6 21a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3v12a3 3 0 0 0 3 3z"></path></svg>';
              }}
            />
          </div>
          <span className="font-display font-bold text-gh-text text-xl tracking-wide ml-1">
            Algo<span style={{ color: 'var(--primary)' }}>r</span><span style={{ color: '#00a3c4' }}>y</span>thm
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-md text-sm transition-all duration-300 font-medium ${
                pathname === link.to
                  ? 'text-white bg-gh-blue bg-opacity-20 shadow-[0_0_12px_rgba(47,129,247,0.3)] border border-gh-blue border-opacity-30'
                  : 'text-gh-subtle hover:text-white hover:bg-white hover:bg-opacity-5'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link to="/visualizer" className="btn-primary hidden md:inline-flex py-1.5 text-xs">
          <Zap size={13} />
          Visualize
        </Link>

        {/* Mobile toggle */}
        <button className="md:hidden btn-ghost ml-auto" onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden md:hidden border-t"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <div className="px-4 py-3 flex flex-col gap-1" style={{ background: 'var(--background)' }}>
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm transition-all duration-300 font-medium ${
                    pathname === link.to
                      ? 'text-white bg-gh-blue bg-opacity-20 shadow-[0_0_12px_rgba(47,129,247,0.3)] border border-gh-blue border-opacity-30'
                      : 'text-gh-subtle hover:text-white hover:bg-white hover:bg-opacity-5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
