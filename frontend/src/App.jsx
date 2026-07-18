import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Visualizer from './pages/Visualizer'
import CustomCode from './pages/CustomCode'
import Problems from './pages/Problems'
import About from './pages/About'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <Router>
      <CustomCursor />
      <div className="flex flex-col min-h-screen" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/visualizer" element={<Visualizer />} />
            <Route path="/custom" element={<CustomCode />} />
            <Route path="/problems" element={<Problems />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}
