import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null)
  const indicatorRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const indicator = indicatorRef.current

    // ── Entrance animation ──
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 20, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(
        line1Ref.current,
        { opacity: 0, y: 30, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        line2Ref.current,
        { opacity: 0, y: 30, filter: 'blur(12px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20, filter: 'blur(6px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out' },
        '-=0.3'
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        indicator,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.1'
      )

    // ── Fade out indicator on scroll ──
    const onScroll = () => {
      if (!indicator) return
      const fade = Math.max(0, 1 - window.scrollY / 200)
      indicator.style.opacity = String(fade)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      tl.kill()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollToIntro = () => {
    const el = document.getElementById('intro')
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Video — autoplay loop background */}
      <video
        src="/hero.mp4#t=0.001"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 70%)',
        }}
      />

      {/* Hero content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
      >
        <p
          ref={eyebrowRef}
          className="text-xs uppercase tracking-[0.3em] text-accent mb-6 font-semibold opacity-0"
        >
          คอร์สออนไลน์ — CLAUDE COWORK
        </p>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-8xl xl:text-9xl font-bold leading-tight mb-6">
          <span ref={line1Ref} className="block opacity-0">
            AI เดิมของคุณ
          </span>
          <span ref={line2Ref} className="block opacity-0">
            เป็นแค่<span className="text-accent">ที่ปรึกษา</span>
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-base sm:text-lg md:text-xl text-text-primary/80 max-w-2xl mb-10 leading-relaxed opacity-0"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
        >
          ถึงเวลาเปลี่ยนมันเป็นเพื่อนร่วมงานที่ลงมือทำงานแทนคุณได้จริง
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
          <button
            onClick={scrollToIntro}
            className="bg-accent hover:bg-accent-glow text-white font-semibold px-8 py-3.5
              rounded-full transition-colors duration-200 text-sm md:text-base
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            เริ่มการเดินทาง
          </button>
          <a
            href="#chapters"
            className="border border-white/20 hover:border-white/40 text-text-primary font-semibold
              px-8 py-3.5 rounded-full transition-colors duration-200 text-sm md:text-base
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            ดูรายละเอียดคอร์ส
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={indicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 opacity-0"
      >
        <span className="text-sm text-text-primary/70 tracking-[0.2em] font-medium">
          เลื่อนเพื่อเริ่ม
        </span>
        <div className="w-[2px] h-12 bg-accent/20 overflow-hidden rounded-full">
          <div className="w-full h-4 bg-accent rounded-full animate-scroll-line" />
        </div>
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" className="animate-bounce mt-1">
          <path
            d="M2 2L10 10L18 2"
            stroke="hsl(18 88% 55%)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  )
}
