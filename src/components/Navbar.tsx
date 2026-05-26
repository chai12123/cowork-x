import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-8
        rounded-full backdrop-blur-md border border-white/10 bg-surface/80
        px-5 py-2.5 transition-shadow duration-300
        ${scrolled ? 'shadow-lg shadow-black/30' : ''}`}
    >
      <span className="font-display text-sm md:text-base font-bold tracking-wider text-text-primary">
        COWORK X
      </span>
      <a
        href="https://lin.ee/xNXJBuE"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-accent hover:bg-accent-glow text-white text-xs md:text-sm font-semibold
          px-4 py-1.5 rounded-full transition-colors duration-200
          focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow"
      >
        สมัครคอร์ส
      </a>
    </nav>
  )
}
