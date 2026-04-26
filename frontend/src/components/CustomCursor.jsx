import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const pos = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const raf = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ringEl = ringRef.current
    if (!dot || !ringEl) return

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
    }

    const onDown = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(0.5)'
      ringEl.style.transform = 'translate(-50%,-50%) scale(1.5)'
      ringEl.style.borderColor = '#3fb950'
    }
    const onUp = () => {
      dot.style.transform = 'translate(-50%,-50%) scale(1)'
      ringEl.style.transform = 'translate(-50%,-50%) scale(1)'
      ringEl.style.borderColor = '#2f81f7'
    }

    // Hover detection for interactive elements
    const onHoverIn = () => {
      ringEl.style.width = '40px'
      ringEl.style.height = '40px'
      ringEl.style.borderColor = '#3fb950'
      dot.style.background = '#3fb950'
    }
    const onHoverOut = () => {
      ringEl.style.width = '28px'
      ringEl.style.height = '28px'
      ringEl.style.borderColor = '#2f81f7'
      dot.style.background = '#2f81f7'
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onHoverIn)
      el.addEventListener('mouseleave', onHoverOut)
    })

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12

      dot.style.left = pos.current.x + 'px'
      dot.style.top = pos.current.y + 'px'
      ringEl.style.left = ring.current.x + 'px'
      ringEl.style.top = ring.current.y + 'px'

      raf.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', onHoverIn)
        el.removeEventListener('mouseleave', onHoverOut)
      })
      cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          width: 7, height: 7,
          borderRadius: '50%',
          background: '#2f81f7',
          transform: 'translate(-50%,-50%)',
          transition: 'transform 0.1s, background 0.2s',
          boxShadow: '0 0 8px #2f81f7',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998]"
        style={{
          width: 28, height: 28,
          borderRadius: '50%',
          border: '1.5px solid #2f81f7',
          transform: 'translate(-50%,-50%)',
          transition: 'width 0.2s, height 0.2s, border-color 0.2s, transform 0.15s',
          opacity: 0.7,
        }}
      />
    </>
  )
}
