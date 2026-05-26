import { useState, useEffect } from 'react'

export default function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handle = () => {
      const heroEnd = window.innerHeight
      const outro = document.getElementById('outro')
      const outroTop = outro ? outro.getBoundingClientRect().top + window.scrollY : Infinity
      const y = window.scrollY

      setVisible(y > heroEnd && y < outroTop - window.innerHeight)
    }
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <a
      href="https://lin.ee/xNXJBuE"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 z-40 bg-accent hover:bg-accent-glow text-white
        text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg shadow-black/30
        transition-all duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
    >
      สมัครคอร์ส
    </a>
  )
}
