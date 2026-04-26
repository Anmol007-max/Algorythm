import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useAnimation } from 'framer-motion'

// Typewriter hook
function useTypewriter(text, speed = 28) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!text) { setDisplayed(''); setDone(false); return }
    setDisplayed('')
    setDone(false)
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) { clearInterval(interval); setDone(true) }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])

  return { displayed, done }
}

// ─── SVG Girl Avatar ───────────────────────────────────────────────
function GirlAvatarSVG({ talking, mood = 'happy' }) {
  const eyeAnim = {
    open: { scaleY: 1 },
    blink: { scaleY: 0.05 },
  }

  return (
    <svg viewBox="0 0 160 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Glow behind avatar */}
      <defs>
        <radialGradient id="glowGrad" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#2f81f7" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2f81f7" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="skinGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFD5B0" />
          <stop offset="100%" stopColor="#FFBD8A" />
        </radialGradient>
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="60%" stopColor="#16213e" />
          <stop offset="100%" stopColor="#0f3460" />
        </linearGradient>
        <linearGradient id="hoodiGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1c2541" />
          <stop offset="100%" stopColor="#0a0e1a" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#2f81f7" floodOpacity="0.3" />
        </filter>
      </defs>

      {/* Background glow */}
      <ellipse cx="80" cy="130" rx="70" ry="70" fill="url(#glowGrad)" />

      {/* Hoodie body */}
      <path d="M15 200 C15 155 30 140 80 135 C130 140 145 155 145 200Z" fill="url(#hoodiGrad)" />
      {/* Hoodie pocket */}
      <path d="M55 175 Q80 185 105 175 L108 200 H52Z" fill="#131b2e" />
      {/* Circuit lines on hoodie */}
      <g opacity="0.35" stroke="#2f81f7" strokeWidth="0.8">
        <path d="M40 160 H55 V170 H65" fill="none" />
        <circle cx="55" cy="160" r="2" fill="#2f81f7" />
        <path d="M100 165 H115 V155 H125" fill="none" />
        <circle cx="115" cy="165" r="2" fill="#3fb950" />
        <path d="M60 185 H70 V180 H85 V190" fill="none" />
      </g>

      {/* Neck */}
      <rect x="68" y="118" width="24" height="22" rx="5" fill="url(#skinGrad)" />

      {/* Hair back */}
      <ellipse cx="80" cy="80" rx="52" ry="54" fill="url(#hairGrad)" />
      {/* Hair side pieces */}
      <path d="M28 75 Q22 100 30 118 Q35 90 42 80Z" fill="#1a1a2e" />
      <path d="M132 75 Q138 100 130 118 Q125 90 118 80Z" fill="#1a1a2e" />

      {/* Face */}
      <ellipse cx="80" cy="82" rx="42" ry="44" fill="url(#skinGrad)" filter="url(#shadow)" />

      {/* Blue hair highlight streak */}
      <path d="M38 62 Q45 52 58 48" stroke="#2f81f7" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <path d="M35 70 Q40 60 50 56" stroke="#2f81f7" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

      {/* Hair top/front */}
      <path d="M38 72 Q45 35 80 28 Q115 35 122 72 Q112 55 80 50 Q48 55 38 72Z" fill="#1a1a2e" />
      {/* Hair bangs */}
      <path d="M48 65 Q55 45 72 42 Q80 40 80 50 Q68 48 55 60Z" fill="#1a1a2e" />
      <path d="M112 65 Q105 45 88 42 Q80 40 80 50 Q92 48 105 60Z" fill="#1a1a2e" />

      {/* Eyebrows */}
      <path d="M55 68 Q63 64 70 66" stroke="#3d2b1f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M90 66 Q97 64 105 68" stroke="#3d2b1f" strokeWidth="2.5" strokeLinecap="round" />

      {/* Eyes */}
      <motion.g
        animate={talking
          ? { scaleY: [1, 1, 0.05, 1], transition: { duration: 0.4, repeat: Infinity, repeatDelay: 1.5 } }
          : { scaleY: [1, 0.05, 1], transition: { duration: 0.15, repeat: Infinity, repeatDelay: 3 } }
        }
        style={{ transformOrigin: '62px 80px' }}
      >
        {/* Left eye */}
        <ellipse cx="62" cy="80" rx="10" ry="11" fill="#1a1a2e" />
        <ellipse cx="62" cy="80" rx="7.5" ry="8.5" fill="#3a6fd8" />
        <ellipse cx="62" cy="80" rx="5" ry="5.5" fill="#0d1117" />
        <ellipse cx="59" cy="77" rx="2" ry="2.5" fill="white" opacity="0.9" />
        <ellipse cx="65" cy="83" rx="1" ry="1.5" fill="white" opacity="0.5" />
      </motion.g>

      <motion.g
        animate={talking
          ? { scaleY: [1, 1, 0.05, 1], transition: { duration: 0.4, repeat: Infinity, repeatDelay: 1.5, delay: 0.05 } }
          : { scaleY: [1, 0.05, 1], transition: { duration: 0.15, repeat: Infinity, repeatDelay: 3, delay: 0.05 } }
        }
        style={{ transformOrigin: '98px 80px' }}
      >
        {/* Right eye */}
        <ellipse cx="98" cy="80" rx="10" ry="11" fill="#1a1a2e" />
        <ellipse cx="98" cy="80" rx="7.5" ry="8.5" fill="#3a6fd8" />
        <ellipse cx="98" cy="80" rx="5" ry="5.5" fill="#0d1117" />
        <ellipse cx="95" cy="77" rx="2" ry="2.5" fill="white" opacity="0.9" />
        <ellipse cx="101" cy="83" rx="1" ry="1.5" fill="white" opacity="0.5" />
      </motion.g>

      {/* Nose */}
      <path d="M78 90 Q80 95 82 90" stroke="#D4956A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Mouth */}
      {talking ? (
        <motion.ellipse
          cx="80" cy="104"
          rx="9"
          animate={{ ry: [4, 6, 3, 7, 4], rx: [9, 8, 10, 8, 9] }}
          transition={{ duration: 0.35, repeat: Infinity }}
          fill="#c0695a"
        />
      ) : (
        <path d="M70 102 Q80 112 90 102" stroke="#c0695a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      )}

      {/* Cheek blush */}
      <ellipse cx="52" cy="92" rx="9" ry="5" fill="#FFB3A0" opacity="0.4" />
      <ellipse cx="108" cy="92" rx="9" ry="5" fill="#FFB3A0" opacity="0.4" />

      {/* Pointing finger arm */}
      <motion.g
        animate={{ rotate: talking ? [0, -5, 5, -3, 0] : [0, -2, 2, 0] }}
        transition={{ duration: talking ? 0.5 : 2, repeat: Infinity }}
        style={{ transformOrigin: '135px 145px' }}
      >
        <path d="M118 138 Q132 130 145 118" stroke="#FFBD8A" strokeWidth="10" strokeLinecap="round" />
        <circle cx="148" cy="115" r="6" fill="#FFBD8A" />
        {/* Finger */}
        <path d="M148 115 L153 105" stroke="#FFBD8A" strokeWidth="5" strokeLinecap="round" />
      </motion.g>

      {/* Star sparkle decoration */}
      <motion.g
        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <text x="148" y="100" fontSize="10" fill="#2f81f7">✦</text>
      </motion.g>
      <motion.g
        animate={{ scale: [1, 0.7, 1], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.3, repeat: Infinity, delay: 0.5 }}
      >
        <text x="15" y="88" fontSize="8" fill="#3fb950">✦</text>
      </motion.g>
    </svg>
  )
}

// ─── Speech Bubble ────────────────────────────────────────────────
function SpeechBubble({ text }) {
  const { displayed } = useTypewriter(text, 22)

  if (!text) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="relative"
    >
      <div
        className="relative px-3 py-2.5 text-xs leading-relaxed rounded-2xl rounded-bl-none"
        style={{
          background: 'linear-gradient(135deg, #1c2541 0%, #0f1c3a 100%)',
          border: '1px solid rgba(47,129,247,0.4)',
          boxShadow: '0 0 20px rgba(47,129,247,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
          color: '#e6edf3',
          minHeight: 48,
          maxWidth: 220,
        }}
      >
        {/* Animated typing cursor */}
        <span>{displayed}</span>
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-3 ml-0.5 align-middle"
          style={{ background: '#2f81f7' }}
        />
        {/* Bubble tail */}
        <span
          className="absolute -bottom-2 left-3 w-0 h-0"
          style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '10px solid rgba(47,129,247,0.4)',
          }}
        />
        <span
          className="absolute -bottom-1.5 left-3.5 w-0 h-0"
          style={{
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderTop: '9px solid #1c2541',
          }}
        />
      </div>
    </motion.div>
  )
}

// ─── Avatar Tutor (main export) ───────────────────────────────────
export default function AvatarTutor({ message, isPlaying }) {
  const [prevMsg, setPrevMsg] = useState(message)
  const [talking, setTalking] = useState(false)

  useEffect(() => {
    if (message !== prevMsg) {
      setTalking(true)
      setPrevMsg(message)
      const t = setTimeout(() => setTalking(false), Math.min(2000, (message?.length || 0) * 30))
      return () => clearTimeout(t)
    }
  }, [message])

  const idleMessage = "Hi! I'm AlgoKun 👋 Select an algorithm and click Run — I'll explain every step!"

  return (
    <div className="flex flex-col items-start gap-2 w-full select-none">
      {/* Speech bubble always above avatar */}
      <AnimatePresence mode="wait">
        <SpeechBubble key={message || 'idle'} text={message || idleMessage} />
      </AnimatePresence>

      {/* Avatar */}
      <motion.div
        className="relative"
        style={{ width: 110, height: 138 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Badge */}
        <motion.div
          className="absolute -top-1 -right-1 z-10 text-[9px] font-bold px-1.5 py-0.5 rounded-full"
          style={{ background: '#2f81f7', color: 'white' }}
          animate={{ scale: isPlaying ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.6, repeat: isPlaying ? Infinity : 0 }}
        >
          {isPlaying ? 'LIVE' : 'AlgoKun'}
        </motion.div>

        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(47,129,247,0.12) 0%, transparent 70%)',
            zIndex: 0,
          }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />

        <GirlAvatarSVG talking={talking || isPlaying} />
      </motion.div>
    </div>
  )
}
