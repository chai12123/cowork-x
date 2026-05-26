import { motion } from 'framer-motion'

const vp = { once: true, margin: '-80px' as const }

const headlineFade = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: 'easeOut' as const } },
}

const cardPop = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const audiences = [
  { title: 'Admin', desc: 'ที่อยากหมดเวลากับงานเอกสารซ้ำๆ' },
  { title: 'นักการตลาด', desc: 'ที่อยากให้ AI ทำงานควบหลายแอป' },
  { title: 'เจ้าของธุรกิจ SME', desc: 'ที่อยากได้ทีมงานเพิ่มโดยไม่ต้องจ้างเพิ่ม' },
]

export default function Outro() {
  return (
    <section id="outro" className="relative bg-bg py-24 md:py-36 px-6 overflow-hidden">
      {/* Background video */}
      <video
        src="/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Headline — blur-in stagger per line */}
        <div className="text-center mb-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
          >
            <motion.h2
              variants={headlineFade}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary"
            >
              พบกับ
            </motion.h2>
            <motion.h2
              variants={headlineFade}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-accent mb-6"
            >
              เพื่อนร่วมงานคนใหม่
            </motion.h2>
          </motion.div>

          <motion.p
            className="text-text-primary/70 text-base md:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={vp}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            20 บทเรียน จากศูนย์ถึงระดับ Advance — จบคอร์สนี้ AI จะไม่ใช่แค่ที่ปรึกษาของคุณอีกต่อไป
          </motion.p>
        </div>

        {/* Audience cards — stagger + hover lift + orange border glow */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {audiences.map((a, i) => (
            <motion.div
              key={i}
              variants={cardPop}
              whileHover={{ y: -6, borderColor: 'hsl(18 88% 55% / 0.5)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-surface border border-stroke rounded-2xl p-6 md:p-8 text-center
                cursor-default transition-shadow duration-300 hover:shadow-[0_0_20px_hsl(18_88%_55%/0.15)]"
            >
              {/* Node icon */}
              <div className="flex justify-center mb-4">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="6" stroke="hsl(18 88% 55%)" strokeWidth="1.5" fill="none" />
                  <circle cx="16" cy="16" r="2.5" fill="hsl(18 88% 55%)" />
                  <line x1="22" y1="16" x2="30" y2="16" stroke="hsl(18 88% 55%)" strokeWidth="1" />
                  <line x1="2" y1="16" x2="10" y2="16" stroke="hsl(18 88% 55%)" strokeWidth="1" />
                  <line x1="16" y1="2" x2="16" y2="10" stroke="hsl(18 88% 55%)" strokeWidth="1" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-bold text-text-primary mb-2">{a.title}</h3>
              <p className="text-muted text-sm">{a.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Price box — hero of the section */}
        <motion.div
          className="max-w-lg mx-auto bg-surface border-2 border-accent/40 rounded-3xl p-6 sm:p-8 md:p-12 text-center animate-glow-pulse"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={vp}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          {/* Strikethrough price */}
          <p className="text-muted text-lg mb-1">
            <span className="line-through decoration-2 decoration-muted/60">ราคาเต็ม 25,000 บาท</span>
          </p>

          <p className="text-accent text-sm font-bold tracking-wide mb-3 uppercase">50 คนแรก</p>

          {/* Big price */}
          <p className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-text-primary mb-3 leading-none">
            <span className="font-accent italic">4,990</span>
            <span className="text-xl sm:text-2xl md:text-3xl font-body font-normal text-muted ml-2">บาท</span>
          </p>

          <p className="text-text-primary/70 text-sm mb-1">พร้อมของแถมมูลค่ากว่า 10,000 บาท</p>
          <p className="text-muted text-xs mb-8">เรียนผ่านวิดีโอ ดูย้อนหลังได้ไม่จำกัด ทุกที่ทุกเวลา</p>

          {/* CTA button */}
          <motion.a
            href="https://lin.ee/xNXJBuE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-white font-bold
              px-10 py-4.5 rounded-full text-lg md:text-xl
              transition-all duration-200
              hover:bg-accent-glow hover:shadow-[0_0_30px_hsl(18_88%_55%/0.5)]
              focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-glow focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            สมัครเลย — ทักไลน์ @Marketinginblack
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
