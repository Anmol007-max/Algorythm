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
    <header className="fixed top-0 inset-x-0 z-50 border-b" style={{ background: '#0d1117', borderColor: '#21262d' }}>
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <div className="w-7 h-7 flex items-center justify-center">
            <img src="/logo.png" alt="Algorythm Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-medium text-gh-text text-lg tracking-wide ml-1">
            Algo<span style={{ color: '#4a8df8' }}>r</span><span style={{ color: '#00d2ff' }}>y</span>thm
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded-md text-sm transition-colors duration-150 ${
                pathname === link.to
                  ? 'text-gh-text bg-gh-muted'
                  : 'text-gh-subtle hover:text-gh-text hover:bg-gh-muted'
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
            style={{ borderColor: '#21262d' }}
          >
            <div className="px-4 py-3 flex flex-col gap-1" style={{ background: '#0d1117' }}>
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm ${
                    pathname === link.to
                      ? 'text-gh-text bg-gh-muted'
                      : 'text-gh-subtle hover:text-gh-text hover:bg-gh-muted'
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
