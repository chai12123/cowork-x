import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const chapterIds = ['ch-1', 'ch-2', 'ch-3', 'ch-4']

export default function ProgressIndicator() {
  const [activeIndex, setActiveIndex] = useState(-1)
  const stsRef = useRef<ScrollTrigger[]>([])

  useEffect(() => {
    // Create one ScrollTrigger per chapter
    chapterIds.forEach((id, i) => {
      const el = document.getElementById(id)
      if (!el) return
      stsRef.current.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveIndex((prev) => Math.max(prev, i)),
          onEnterBack: () => setActiveIndex(i),
          onLeaveBack: () => { if (i === 0) setActiveIndex(-1) },
        })
      )
    })

    ScrollTrigger.refresh()

    return () => {
      stsRef.current.forEach((st) => st.kill())
      stsRef.current = []
    }
  }, [])

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-center gap-0">
      {chapterIds.map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          {/* Node dot */}
          <div
            className={`rounded-full border-2 transition-all duration-300 ${
              i <= activeIndex
                ? 'w-3.5 h-3.5 bg-accent border-accent shadow-[0_0_10px_hsl(18_88%_55%/0.6)]'
                : 'w-3 h-3 bg-transparent border-stroke'
            }`}
          />
          {/* Connecting line */}
          {i < chapterIds.length - 1 && (
            <div
              className={`w-[1.5px] h-8 transition-colors duration-300 ${
                i < activeIndex ? 'bg-accent' : 'bg-stroke'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}
