import { useState, useEffect, useRef, useCallback } from 'react'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(true)
  const startRef = useRef<number | null>(null)
  const rafRef = useRef<number>(0)

  const animate = useCallback(
    (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const progress = Math.min(elapsed / 2500, 1)
      const current = Math.floor(progress * 100)
      setCount(current)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        // Counter done — fade out after delay
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 500)
        }, 400)
      }
    },
    [onComplete]
  )

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [animate])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-opacity duration-500"
      style={{
        background: 'hsl(0 0% 4%)',
        opacity: count >= 100 ? 0 : 1,
      }}
    >
      {/* Logo */}
      <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider text-text-primary mb-6">
        COWORK X
      </h1>

      {/* Node line under logo */}
      <svg width="120" height="12" viewBox="0 0 120 12" fill="none" className="mb-12">
        <circle cx="6" cy="6" r="3" fill="hsl(18 88% 55%)" />
        <line
          x1="10"
          y1="6"
          x2="50"
          y2="6"
          stroke="hsl(18 88% 55%)"
          strokeWidth="1"
          className="animate-node-draw"
        />
        <circle cx="56" cy="6" r="3" fill="hsl(18 88% 55%)" />
        <line
          x1="60"
          y1="6"
          x2="100"
          y2="6"
          stroke="hsl(18 88% 55%)"
          strokeWidth="1"
          className="animate-node-draw"
        />
        <circle cx="106" cy="6" r="3" fill="hsl(18 88% 55%)" />
      </svg>

      {/* Counter */}
      <p className="font-accent italic text-2xl text-muted tabular-nums">
        {String(count).padStart(3, '0')}
      </p>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px]">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-glow transition-none"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  )
}
