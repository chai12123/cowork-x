import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import ChapterSection from './components/ChapterSection'
import Instructor from './components/Instructor'
import Outro from './components/Outro'
import Footer from './components/Footer'
import StickyCTA from './components/StickyCTA'
import ProgressIndicator from './components/ProgressIndicator'

gsap.registerPlugin(ScrollTrigger)

const chapters = [
  {
    index: 1,
    number: '01',
    tagEn: 'FOUNDATION',
    titleTh: 'เปลี่ยนวิธีคิด',
    quote: 'ก่อนจะมอบหมายงานให้ใครสักคน เราต้องเลิกคิดว่าเขาเป็นแค่คนที่เอาไว้ถาม',
    description:
      'การเปลี่ยนแปลงที่แท้จริงไม่ได้เริ่มที่เครื่องมือ แต่เริ่มที่วิธีคิด บทแรกจะพาคุณเข้าใจความต่างระหว่าง AI ที่ตอบคำถาม กับ AI ที่รับงานไปทำ',
    items: [
      'ความต่างระหว่าง Chatbot กับ Agentic AI',
      'เปลี่ยน mindset จาก "ถาม-ตอบ" เป็น "มอบหมายงาน"',
      'รู้จัก Claude Cowork ตั้งแต่การติดตั้งบน Desktop',
      'ตั้งค่า Global Instructions และ Folder Instructions',
    ],
    objectSrc: '/images/object-1.png',
    extraSrc: '/images/extra-1.png',
  },
  {
    index: 2,
    number: '02',
    tagEn: 'COMMAND',
    titleTh: 'เรียนรู้ที่จะสั่งงาน',
    quote: 'การสั่งงานที่ดี ไม่ใช่การบอกให้ทำ แต่คือการบอกให้ทำให้ถูก',
    description:
      'มี AI ที่เก่งแล้วยังไม่พอ ถ้าสั่งงานไม่เป็น บทนี้คือหัวใจของการลงมือจริง และนำไปใช้กับทุกแอปที่คุณทำงานอยู่ทุกวัน',
    items: [
      'หลักสั่งงาน 3 ข้อ — Multi-Command, Plan First, Approve First',
      'จัดระเบียบไฟล์และเอกสารอัตโนมัติ',
      'สร้างเอกสารจากข้อมูลที่กระจัดกระจาย',
      'ทำงานร่วมกับทุกแอป — Excel, Canva และอื่นๆ',
    ],
    objectSrc: '/images/object-2.png',
    extraSrc: '/images/extra-2.png',
  },
  {
    index: 3,
    number: '03',
    tagEn: 'INTEGRATION',
    titleTh: 'เชื่อมเข้ากับโลกของคุณ',
    quote: 'เพื่อนร่วมงานที่ดีที่สุด คือคนที่เข้าถึงทุกอย่างที่คุณเข้าถึง',
    description:
      'AI ที่ทำงานได้จริง ต้องไม่ถูกขังอยู่ในกล่องแชท บทนี้จะเปิดประตูให้ Cowork เชื่อมเข้ากับเครื่องมือที่คุณใช้ทำงานทุกวัน',
    items: [
      'รู้จัก Connectors เชื่อม Gmail, Drive, Calendar',
      'ทำความเข้าใจ MCP มาตรฐานที่ทำให้ AI คุยกับแอปอื่นได้',
      'สร้าง Custom Connector ของตัวเอง',
      'ต่อ Connector หลายตัวเข้าด้วยกันให้ทำงานเป็นสายพาน',
    ],
    objectSrc: '/images/object-3.png',
    extraSrc: '/images/extra-3.png',
  },
  {
    index: 4,
    number: '04',
    tagEn: 'AUTONOMY',
    titleTh: 'ให้มันทำงานเองตอนคุณหลับ',
    quote: 'เป้าหมายสูงสุดของการมอบหมายงาน คือการไม่ต้องสั่งอีกเลย',
    description:
      'บทสุดท้ายคือจุดที่ AI ทำงานได้แม้คุณไม่อยู่ ตั้งเวลาให้มันทำงานเอง สร้างความสามารถใหม่ และให้มันจดจำทุกอย่างได้เหมือนมีสมองเป็นของตัวเอง',
    items: [
      'ตั้ง Scheduled Tasks ให้ AI ทำงานอัตโนมัติตามเวลา',
      'สร้าง Skills และ Plugins เพิ่มความสามารถใหม่',
      'ระบบไฟล์ .md ที่เป็น "สมองภายนอก" ให้ AI จดจำบริบทงาน',
      'Dispatch — สั่งงาน Cowork จากมือถือได้ทุกที่',
    ],
    objectSrc: '/images/object-4.png',
    extraSrc: '/images/extra-4.png',
  },
]

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)
  const rafCbRef = useRef<gsap.TickerCallback | null>(null)

  // Lenis init in useLayoutEffect — runs BEFORE children's useEffect
  // so ScrollTriggers created in Hero/Chapter useEffect will see Lenis already active
  useLayoutEffect(() => {
    if (!loaded) return

    const lenis = new Lenis()
    lenisRef.current = lenis

    // Sync Lenis → ScrollTrigger on every scroll event
    lenis.on('scroll', ScrollTrigger.update)

    // Drive Lenis from GSAP ticker (stable ref for cleanup)
    const rafCb: gsap.TickerCallback = (time) => lenis.raf(time * 1000)
    rafCbRef.current = rafCb
    gsap.ticker.add(rafCb)
    gsap.ticker.lagSmoothing(0)

    // Don't refresh here — children haven't created ScrollTriggers yet

    return () => {
      lenis.destroy()
      lenisRef.current = null
      if (rafCbRef.current) gsap.ticker.remove(rafCbRef.current)
    }
  }, [loaded])

  // Refresh ScrollTrigger AFTER all children mount + after window fully loads
  useEffect(() => {
    if (!loaded) return

    // Refresh once after children's useEffect have run (next frame)
    const raf1 = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    // Refresh again after all assets (images/video) finish loading
    const onLoad = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('load', onLoad)

    return () => {
      cancelAnimationFrame(raf1)
      window.removeEventListener('load', onLoad)
    }
  }, [loaded])

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {loaded && (
        <>
          <Navbar />

          <Hero />

          <Intro />

          <div id="chapters">
            {chapters.map((ch, i) => (
              <div key={ch.number} id={`ch-${i + 1}`}>
                <ChapterSection
                  {...ch}
                  reversed={i % 2 === 1}
                  darkBg={i % 2 === 1}
                />
              </div>
            ))}
          </div>

          <Instructor />

          <Outro />

          <Footer />

          <StickyCTA />
          <ProgressIndicator />
        </>
      )}
    </>
  )
}
