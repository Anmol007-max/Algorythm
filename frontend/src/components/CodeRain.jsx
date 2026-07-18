import { useEffect, useRef } from 'react'

export default function CodeRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let w = canvas.clientWidth
    let h = canvas.clientHeight
    canvas.width = w
    canvas.height = h

    const chars = '01アイウエオカキクケコサシスセソabcdefghijklmnopqrstuvwxyz{}[]<>/='.split('')
    const fontSize = 11
    const cols = Math.floor(w / fontSize)
    const drops = Array(cols).fill(1).map(() => Math.random() * -100)

    const raf = { id: null }

    function draw() {
      ctx.fillStyle = 'rgba(255,255,255,0.07)'
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const y = drops[i] * fontSize

        // Head of stream — bright
        if (drops[i] > 0 && drops[i] * fontSize < h) {
          ctx.fillStyle = 'rgba(9,105,218,0.9)'
          ctx.shadowColor = '#0969da'
          ctx.shadowBlur = 8
          ctx.font = `bold ${fontSize}px "JetBrains Mono", monospace`
          ctx.fillText(char, i * fontSize, y)
        }

        // Trail
        ctx.shadowBlur = 0
        ctx.fillStyle = 'rgba(9,105,218,0.18)'
        ctx.font = `${fontSize}px "JetBrains Mono", monospace`
        ctx.fillText(char, i * fontSize, y - fontSize)

        if (y > h && Math.random() > 0.975) drops[i] = 0
        drops[i] += 0.4
      }

      raf.id = requestAnimationFrame(draw)
    }

    draw()

    const observer = new ResizeObserver(() => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w
      canvas.height = h
    })
    observer.observe(canvas)

    return () => {
      cancelAnimationFrame(raf.id)
      observer.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.12, zIndex: 0 }}
    />
  )
}
