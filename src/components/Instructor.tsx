import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

const credits = [
  'นายกสมาคมเอไอเทคประเทศไทย',
  'เจ้าของแฟนเพจ ครูชัย M.I.B — Marketing in Black',
  'CEO บริษัท JIBSOFT (ในเครือ JIB Computer Group) — Software House ด้าน AI',
]

export default function Instructor() {
  return (
    <section className="bg-surface py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Decorative extra images */}
      <img
        src="/images/extra-5.png"
        alt=""
        loading="lazy"
        className="absolute -top-10 -right-10 w-32 md:w-48 opacity-10 rotate-12 pointer-events-none"
      />
      <img
        src="/images/extra-6.png"
        alt=""
        loading="lazy"
        className="absolute -bottom-10 -left-10 w-32 md:w-48 opacity-10 -rotate-12 pointer-events-none"
      />
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16 relative z-10">
        {/* Photo */}
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-2xl blur-2xl opacity-20"
              style={{ background: 'hsl(18 88% 55%)' }}
            />
            <img
              src="/images/kru-chai.jpg"
              alt="ครูชัย"
              loading="lazy"
              className="relative w-60 md:w-72 aspect-[3/4] rounded-2xl object-cover bg-surface"
            />
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={fadeUp} className="text-accent text-sm tracking-[0.2em] font-semibold mb-3">
            ผู้สอน
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold mb-8 text-text-primary">
            ครูชัย
          </motion.h2>

          <motion.ul variants={fadeUp} className="space-y-4">
            {credits.map((c, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                <span className="text-text-primary/80 text-base md:text-lg">{c}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
