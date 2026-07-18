import { Sun, Moon } from 'lucide-react'
import useVisualizerStore from '../../store/visualizerStore'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useVisualizerStore()

  return (
    <button
      onClick={toggleTheme}
      className="btn-icon"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}
