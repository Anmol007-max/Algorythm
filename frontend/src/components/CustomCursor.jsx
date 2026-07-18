import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export default function CustomCursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Spring configuration for smooth lag / physics-based tracking
  const springConfig = { damping: 30, stiffness: 600, mass: 0.6 }
  const xSpring = useSpring(x, springConfig)
  const ySpring = useSpring(y, springConfig)

  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeaveWindow = () => {
      setIsVisible(false)
    }

    const handleMouseEnterWindow = () => {
      setIsVisible(true)
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeaveWindow)
    document.addEventListener('mouseenter', handleMouseEnterWindow)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    // Detect and apply hover behaviors for interactive components
    const updateHoverListeners = () => {
      const interactives = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, [tabindex="0"]'
      )
      
      const onMouseEnter = () => setIsHovered(true)
      const onMouseLeave = () => setIsHovered(false)

      interactives.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter)
        el.addEventListener('mouseleave', onMouseLeave)
      })

      // Return a cleanup function for these elements
      return () => {
        interactives.forEach((el) => {
          el.removeEventListener('mouseenter', onMouseEnter)
          el.removeEventListener('mouseleave', onMouseLeave)
        })
      }
    }

    // Initial attachment
    let cleanHover = updateHoverListeners()

    // Observe changes to the DOM to ensure dynamically added interactive elements are caught
    const observer = new MutationObserver(() => {
      if (typeof cleanHover === 'function') cleanHover()
      cleanHover = updateHoverListeners()
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeaveWindow)
      document.removeEventListener('mouseenter', handleMouseEnterWindow)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      if (typeof cleanHover === 'function') cleanHover()
      observer.disconnect()
    }
  }, [x, y, isVisible])

  if (typeof window === 'undefined') return null

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main Pointer Arrow (styled like Magic UI Pointer) */}
          <motion.div
            className="fixed pointer-events-none z-[9999]"
            style={{
              left: xSpring,
              top: ySpring,
              // Adjust offset so the point of the arrow is aligned with mouse coords
              translateX: '-15%',
              translateY: '-15%',
            }}
            animate={{
              scale: isPressed ? 0.85 : isHovered ? 1.15 : 1,
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
          >
            <svg
              stroke={isHovered ? '#1a7f37' : '#0969da'}
              fill={isHovered ? '#1a7f37' : '#0969da'}
              strokeWidth="1.5"
              viewBox="0 0 16 16"
              height="18"
              width="18"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                transform: 'rotate(-70deg)',
                filter: isHovered 
                  ? 'drop-shadow(0 0 6px rgba(26, 127, 55, 0.6)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                  : 'drop-shadow(0 0 4px rgba(9, 105, 218, 0.5)) drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
                transition: 'stroke 0.2s, fill 0.2s, filter 0.2s',
              }}
            >
              <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
            </svg>
          </motion.div>

          {/* Interactive Trailing Halo Ring */}
          <motion.div
            className="fixed pointer-events-none z-[9998] rounded-full border"
            style={{
              left: xSpring,
              top: ySpring,
              translateX: '-50%',
              translateY: '-50%',
              borderColor: isHovered ? 'rgba(26, 127, 55, 0.4)' : 'rgba(9, 105, 218, 0.4)',
              background: isHovered ? 'rgba(26, 127, 55, 0.03)' : 'rgba(9, 105, 218, 0.03)',
            }}
            animate={{
              width: isHovered ? 30 : 14,
              height: isHovered ? 30 : 14,
              opacity: isHovered ? 0.9 : 0.35,
              scale: isPressed ? 0.8 : 1,
            }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          />
        </>
      )}
    </AnimatePresence>
  )
}
