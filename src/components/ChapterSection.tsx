import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ConnectedNodes from './ConnectedNodes'

gsap.registerPlugin(ScrollTrigger)

interface ChapterProps {
  index: number
  number: string
  tagEn: string
  titleTh: string
  quote: string
  description: string
  items: string[]
  objectSrc: string
  extraSrc?: string
  reversed?: boolean
  darkBg?: boolean
}

const vp = { once: true, margin: '-100px' as const }

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

const itemSlide = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function ChapterSection({
  index,
  number,
  tagEn,
  titleTh,
  quote,
  description,
  items,
  objectSrc,
  extraSrc,
  reversed = false,
  darkBg = false,
}: ChapterProps) {
  const isOdd = index % 2 === 1
  const sectionRef = useRef<HTMLElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)

  // ScrollTrigger: parallax on object image + chapter number
  useEffect(() => {
    const section = sectionRef.current
    const imgWrap = imgWrapRef.current
    const numEl = numRef.current
    if (!section) return

    const localSTs: ScrollTrigger[] = []

    // Object image parallax — shifts slower than scroll
    if (imgWrap) {
      localSTs.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
          onUpdate: (self) => {
            gsap.set(imgWrap, { y: (self.progress - 0.5) * 50 })
          },
        })
      )
    }

    // Chapter number parallax — moves at different speed
    if (numEl) {
      localSTs.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            gsap.set(numEl, { y: (self.progress - 0.5) * -30 })
          },
        })
      )
    }

    // Refresh after creating these STs
    ScrollTrigger.refresh()

    return () => {
      localSTs.forEach((st) => st.kill())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`${darkBg ? 'bg-surface' : 'bg-bg'} py-20 md:py-32 px-6 overflow-hidden`}
    >
      <div
        className={`max-w-6xl mx-auto flex flex-col ${
          reversed ? 'md:flex-row-reverse' : 'md:flex-row'
        } items-center gap-12 md:gap-20`}
      >
        {/* Object image — slides in from left (odd) or right (even) */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.9, x: isOdd ? -60 : 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={vp}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div ref={imgWrapRef} className="relative will-change-transform">
            {/* Glow behind object — pulsing */}
            <motion.div
              className="absolute inset-0 rounded-full blur-3xl"
              style={{ background: 'hsl(18 88% 55% / 0.35)' }}
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Floating object */}
            <motion.img
              src={objectSrc}
              alt={titleTh}
              loading="lazy"
              className="relative w-56 md:w-72 lg:w-80 aspect-square object-contain bg-surface rounded-lg"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Extra decorative image */}
            {extraSrc && (
              <img
                src={extraSrc}
                alt=""
                loading="lazy"
                className="absolute -bottom-6 -right-6 w-20 md:w-28 aspect-square object-contain opacity-60 rounded-lg bg-surface"
              />
            )}
          </div>
        </motion.div>

        {/* Content */}
        <div className="flex-1">
          {/* Large chapter number — editorial background element */}
          <motion.div
            className="relative mb-[-2rem] md:mb-[-3rem]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={vp}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <span
              ref={numRef}
              className="font-display text-[8rem] md:text-[12rem] font-black text-accent/[0.07] leading-none select-none block will-change-transform"
            >
              {number}
            </span>
          </motion.div>

          {/* Staggered text content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {/* Chapter tag */}
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-3">
              <span className="text-accent text-xs tracking-[0.2em] font-semibold uppercase">
                บทที่ {index}
              </span>
              <span className="text-muted text-xs tracking-[0.15em] font-accent italic">{tagEn}</span>
            </motion.div>

            {/* Title */}
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-text-primary">
              {titleTh}
            </motion.h2>

            {/* Quote */}
            <motion.p variants={fadeUp} className="font-display italic text-accent/80 text-base md:text-lg mb-4 leading-relaxed">
              &ldquo;{quote}&rdquo;
            </motion.p>

            {/* Description */}
            <motion.p variants={fadeUp} className="text-muted text-base md:text-lg leading-relaxed mb-6">
              {description}
            </motion.p>
          </motion.div>

          {/* Items — each slides in from left with stagger */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.p variants={itemSlide} className="text-text-primary font-semibold text-sm mb-3 tracking-wide">
              สิ่งที่คุณจะได้
            </motion.p>
            <ul className="space-y-2.5">
              {items.map((item, i) => (
                <motion.li key={i} variants={itemSlide} className="flex items-start gap-3">
                  <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                  <span className="text-text-primary/80 text-sm md:text-base">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Node separator — scroll-driven draw-on */}
          <div className="mt-8">
            <ConnectedNodes width={160} nodeCount={5} scrollDriven />
          </div>
        </div>
      </div>
    </section>
  )
}
