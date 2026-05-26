import { motion } from 'framer-motion'
import ConnectedNodes from './ConnectedNodes'

const vp = { once: true, margin: '-80px' as const }

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
}

const heroLine = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: 'easeOut' as const },
  },
}

export default function Intro() {
  return (
    <section id="intro" className="bg-bg py-24 md:py-36 px-6 relative overflow-hidden">
      {/* Faint background node pattern */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
        <svg width="600" height="400" viewBox="0 0 600 400" fill="none">
          <circle cx="100" cy="100" r="4" fill="hsl(18 88% 55%)" />
          <circle cx="250" cy="80" r="4" fill="hsl(18 88% 55%)" />
          <circle cx="400" cy="120" r="4" fill="hsl(18 88% 55%)" />
          <circle cx="500" cy="200" r="4" fill="hsl(18 88% 55%)" />
          <circle cx="350" cy="280" r="4" fill="hsl(18 88% 55%)" />
          <circle cx="150" cy="300" r="4" fill="hsl(18 88% 55%)" />
          <line x1="100" y1="100" x2="250" y2="80" stroke="hsl(18 88% 55%)" strokeWidth="1" />
          <line x1="250" y1="80" x2="400" y2="120" stroke="hsl(18 88% 55%)" strokeWidth="1" />
          <line x1="400" y1="120" x2="500" y2="200" stroke="hsl(18 88% 55%)" strokeWidth="1" />
          <line x1="500" y1="200" x2="350" y2="280" stroke="hsl(18 88% 55%)" strokeWidth="1" />
          <line x1="350" y1="280" x2="150" y2="300" stroke="hsl(18 88% 55%)" strokeWidth="1" />
          <line x1="150" y1="300" x2="100" y2="100" stroke="hsl(18 88% 55%)" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Tag */}
        <motion.p
          className="text-accent text-sm tracking-[0.2em] mb-10 font-semibold"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
        >
          [ จุดเปลี่ยน ]
        </motion.p>

        {/* Paragraph 1 */}
        <motion.p
          className="font-display text-lg md:text-xl leading-relaxed mb-8 text-text-primary/90"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
        >
          สามสี่ปีก่อน เราตื่นเต้นกับ ChatGPT, Gemini, Claude ในฐานะที่ปรึกษาอัจฉริยะ
          ถามอะไรก็ตอบ ขอไอเดียอะไรก็ได้
        </motion.p>

        {/* Paragraph 2 */}
        <motion.p
          className="font-display text-lg md:text-xl leading-relaxed mb-8 text-text-primary/90"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
        >
          แต่ตลอดเวลานั้น มันทำได้แค่ &quot;บอก&quot; คุณว่าต้องทำอะไร — แล้วคุณก็ต้องลงมือทำเองอยู่ดี
        </motion.p>

        {/* Paragraph 3 — HERO LINE: bigger, orange, dramatic entrance */}
        <motion.p
          className="font-display text-xl md:text-2xl lg:text-3xl leading-relaxed mb-10 text-accent font-bold"
          variants={heroLine}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
        >
          วันนี้มีบางอย่างเปลี่ยนไป
          <br />
          AI ไม่ได้แค่คิดงานให้อีกต่อไป มันลงมือทำได้แล้ว
        </motion.p>

        {/* Paragraph 4 */}
        <motion.p
          className="font-display text-lg md:text-xl leading-relaxed mb-14 text-text-primary/90"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
        >
          นี่คือการเดินทาง 4 บท ที่จะเปลี่ยนวิธีที่คุณทำงานกับ AI ไปตลอดกาล
        </motion.p>

        {/* Connected Nodes — scroll-driven draw-on */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.5 }}
        >
          <ConnectedNodes width={200} nodeCount={5} scrollDriven />
        </motion.div>
      </div>
    </section>
  )
}
