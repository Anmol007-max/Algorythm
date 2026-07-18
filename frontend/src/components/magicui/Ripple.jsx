import React from 'react'

export const Ripple = React.memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.24,
  numCircles = 8,
  className = '',
  ...props
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none ${className}`}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70
        const opacity = mainCircleOpacity - i * 0.03
        const animationDelay = `${i * 0.06}s`
        const borderStyle = 'solid'

        return (
          <div
            key={i}
            className="animate-ripple absolute rounded-full border shadow-sm"
            style={{
              '--i': i,
              '--opacity': Math.max(0, opacity),
              width: `${size}px`,
              height: `${size}px`,
              animationDelay,
              borderStyle,
              borderWidth: '1px',
              borderColor: 'var(--border-color)',
              top: '50%',
              left: '50%',
            }}
          />
        )
      })}
    </div>
  )
})

Ripple.displayName = 'Ripple'
