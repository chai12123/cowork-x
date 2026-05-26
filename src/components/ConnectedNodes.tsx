import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface ConnectedNodesProps {
  className?: string
  width?: number
  nodeCount?: number
  direction?: 'horizontal' | 'vertical'
  scrollDriven?: boolean
}

export default function ConnectedNodes({
  className = '',
  width = 200,
  nodeCount = 4,
  direction = 'horizontal',
  scrollDriven = false,
}: ConnectedNodesProps) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return

    const lines = svg.querySelectorAll<SVGLineElement>('line')
    const circles = svg.querySelectorAll<SVGCircleElement>('circle')

    // Set initial state — lines hidden, dots dim
    lines.forEach((l) => {
      const len = l.getTotalLength()
      gsap.set(l, { strokeDasharray: len, strokeDashoffset: len })
    })
    circles.forEach((c) => gsap.set(c, { opacity: 0.2, scale: 0.5, transformOrigin: 'center' }))

    if (scrollDriven) {
      // ScrollTrigger-driven draw-on
      const st = ScrollTrigger.create({
        trigger: svg,
        start: 'top 85%',
        end: 'top 40%',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress
          // Draw lines progressively
          lines.forEach((l, i) => {
            const segStart = i / lines.length
            const segEnd = (i + 1) / lines.length
            const segProgress = Math.max(0, Math.min(1, (p - segStart) / (segEnd - segStart)))
            const len = l.getTotalLength()
            gsap.set(l, { strokeDashoffset: len * (1 - segProgress) })
          })
          // Light up dots progressively
          circles.forEach((c, i) => {
            const dotAt = i / (circles.length - 1)
            const on = p >= dotAt
            gsap.set(c, { opacity: on ? 1 : 0.2, scale: on ? 1 : 0.5 })
          })
        },
      })
      return () => st.kill()
    } else {
      // IntersectionObserver fallback (non-scroll-driven)
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            lines.forEach((l, i) => {
              gsap.to(l, { strokeDashoffset: 0, duration: 0.6, delay: i * 0.15, ease: 'power2.out' })
            })
            circles.forEach((c, i) => {
              gsap.to(c, { opacity: 1, scale: 1, duration: 0.3, delay: i * 0.12, ease: 'back.out(2)' })
            })
            observer.disconnect()
          }
        },
        { threshold: 0.5 }
      )
      observer.observe(svg)
      return () => observer.disconnect()
    }
  }, [scrollDriven])

  const isH = direction === 'horizontal'
  const spacing = width / (nodeCount - 1)
  const svgW = isH ? width : 20
  const svgH = isH ? 20 : width

  return (
    <svg
      ref={ref}
      width={svgW}
      height={svgH}
      viewBox={`0 0 ${svgW} ${svgH}`}
      className={className}
      fill="none"
    >
      {Array.from({ length: nodeCount - 1 }).map((_, i) => (
        <line
          key={`l${i}`}
          x1={isH ? spacing * i + 4 : 10}
          y1={isH ? 10 : spacing * i + 4}
          x2={isH ? spacing * (i + 1) - 4 : 10}
          y2={isH ? 10 : spacing * (i + 1) - 4}
          stroke="hsl(18 88% 55%)"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: nodeCount }).map((_, i) => (
        <circle
          key={`c${i}`}
          cx={isH ? spacing * i : 10}
          cy={isH ? 10 : spacing * i}
          r="3.5"
          fill="hsl(18 88% 55%)"
        />
      ))}
    </svg>
  )
}
