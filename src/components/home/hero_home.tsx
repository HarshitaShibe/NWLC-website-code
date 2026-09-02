import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'

const imgLibrary = new URL('../../assets/hero/01-law-library.webp', import.meta.url).href
const imgBoardroom = new URL('../../assets/hero/02-boardroom.webp', import.meta.url).href
const imgDocuments = new URL('../../assets/hero/03-documents.webp', import.meta.url).href
const imgScales = new URL('../../assets/hero/04-scales.webp', import.meta.url).href
const imgCourthouse = new URL('../../assets/hero/06-courthouse.webp', import.meta.url).href

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const
const HOLD = 7000 // ms per image
const FADE = 1.4 // s crossfade (shorter → no ghosting)
const MOVE = (HOLD + FADE * 1000) / 1000 // slow camera duration

type Mo = 'zoomIn' | 'zoomOut' | 'panLeft' | 'panRight'
const SLIDES: { src: string; mo: Mo }[] = [
  { src: imgLibrary, mo: 'zoomIn' },
  { src: imgBoardroom, mo: 'panLeft' },
  { src: imgDocuments, mo: 'zoomOut' },
  { src: imgScales, mo: 'panRight' },
  { src: imgCourthouse, mo: 'zoomIn' },
]

// Transform for a slide: `start` when idle, `end` while it's the active image.
function frame(mo: Mo, active: boolean) {
  const start = { zoomIn: { scale: 1, x: '0%' }, zoomOut: { scale: 1.08, x: '0%' }, panLeft: { scale: 1.06, x: '0%' }, panRight: { scale: 1.06, x: '0%' } }[mo]
  const end = { zoomIn: { scale: 1.08, x: '0%' }, zoomOut: { scale: 1, x: '0%' }, panLeft: { scale: 1.06, x: '-3%' }, panRight: { scale: 1.06, x: '3%' } }[mo]
  return active ? end : start
}

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='140'%20height='140'%3E%3Cfilter%20id='n'%3E%3CfeTurbulence%20type='fractalNoise'%20baseFrequency='0.9'%20numOctaves='2'%20stitchTiles='stitch'/%3E%3CfeColorMatrix%20type='saturate'%20values='0'/%3E%3C/filter%3E%3Crect%20width='100%25'%20height='100%25'%20filter='url(%23n)'/%3E%3C/svg%3E\")"

const iconCls = 'h-[19px] w-[19px] shrink-0 text-[#BDD3DE]/70'
const Person = () => (<svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="8" r="3.2" /><path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" strokeLinecap="round" /></svg>)
const Clock = () => (<svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="12" r="8.2" /><path d="M12 7.5V12l3 2" strokeLinecap="round" /></svg>)
const Pin = () => (<svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M12 21c4-4.5 6-7.6 6-10.5A6 6 0 0 0 6 10.5C6 13.4 8 16.5 12 21Z" /><circle cx="12" cy="10.5" r="2.2" /></svg>)
const Globe = () => (<svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="12" cy="12" r="8.2" /><path d="M3.8 12h16.4M12 3.8c2.4 2.3 3.6 5.1 3.6 8.2S14.4 17.9 12 20.2C9.6 17.9 8.4 15.1 8.4 12S9.6 6.1 12 3.8Z" /></svg>)

function Stat({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-[11px]">
      {icon}
      <span className="text-[0.86rem] font-medium tracking-[0.01em] text-[#F4F7F6]/88 whitespace-nowrap">{text}</span>
    </div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  // Only the first 2 slides (current + upcoming) are mounted on page load — the rest are
  // added to the DOM one at a time as the carousel advances, so mobile doesn't have to
  // fetch all 5 full-size photos at once. Once mounted, a slide stays mounted (no re-fetching).
  const [mountedCount, setMountedCount] = useState(() => Math.min(2, SLIDES.length))
  // Viewport-width check (not UA sniffing) — used only to dial down animation
  // intensity on small screens; all layout differences below are pure CSS/Tailwind.
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)')
    setIsMobile(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length)
      setMountedCount((c) => Math.min(SLIDES.length, c + 1))
    }, HOLD)
    return () => window.clearInterval(id)
  }, [reduce])

  const content: Variants = { hidden: {}, show: { transition: { staggerChildren: isMobile ? 0.08 : 0.12, delayChildren: 0.4 } } }
  const item: Variants = { hidden: { opacity: 0, y: isMobile ? 10 : 18 }, show: { opacity: 1, y: 0, transition: { duration: isMobile ? 0.6 : 0.9, ease: EASE } } }
  const lineMask: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } } }
  const lineInner: Variants = { hidden: { y: '116%' }, show: { y: '0%', transition: { duration: 1.1, ease: EASE } } }

  return (
    <>
      <Navbar />

      <section
        id="top"
        style={{ fontFamily: PJS }}
        className="relative m-2 h-[calc(100svh-1rem)] overflow-hidden rounded-[22px] bg-[#2A3A42] sm:m-3 sm:h-[calc(100svh-1.5rem)] sm:rounded-[28px]"
      >
        {/* Quiet crossfade + distinct slow camera per image — only the first `mountedCount`
            slides are in the DOM (see effect above), so mobile isn't fetching all 5 at once */}
        {SLIDES.slice(0, mountedCount).map((s, i) => {
          const active = i === index
          const f = frame(s.mo, active)
          return (
            <motion.div
              key={i}
              aria-hidden
              className="absolute inset-0"
              initial={{ opacity: i === 0 ? 1 : 0, ...frame(s.mo, i === 0) }}
              animate={reduce ? { opacity: active ? 1 : 0, scale: 1, x: '0%' } : { opacity: active ? 1 : 0, scale: f.scale, x: f.x }}
              transition={{ opacity: { duration: FADE, ease: 'easeInOut' }, scale: { duration: MOVE, ease: 'linear' }, x: { duration: MOVE, ease: 'linear' } }}
            >
              <img
                src={s.src}
                alt=""
                className="h-full w-full object-cover object-[62%_center] lg:object-center"
                draggable={false}
                decoding="async"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            </motion.div>
          )
        })}

        {/* Cinematic overlays */}
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(100deg, rgba(42,58,66,0.93) 0%, rgba(42,58,66,0.6) 30%, rgba(42,58,66,0.14) 62%, rgba(42,58,66,0) 82%)' }} />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(42,58,66,0.5) 0%, rgba(42,58,66,0) 42%)' }} />
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(120% 115% at 50% 42%, transparent 54%, rgba(18,30,36,0.46) 100%)' }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: GRAIN, backgroundSize: '140px 140px' }} />

        {/* Content */}
        <div className="absolute inset-0">
          <div className="flex h-full flex-col justify-center pl-[25px] pr-[25px] pt-16 sm:pl-[58px] sm:pr-[43px] sm:pt-20 lg:pt-0">
            <motion.div variants={content} initial={reduce ? false : 'hidden'} animate="show" className="max-w-[300px] sm:max-w-[440px] lg:max-w-[600px]">
              

              {isMobile ? (
                <motion.h1
                  variants={item}
                  className="font-semibold leading-[1.08] tracking-[-0.03em] text-white"
                  style={{ fontSize: 'clamp(2rem, 8.5vw, 2.5rem)' }}
                >
                  Counsel with Perspective<span className="text-[#BDD3DE]">.</span>
                </motion.h1>
              ) : (
                <motion.h1 variants={lineMask} className="font-semibold leading-[1.0] tracking-[-0.045em] text-white" style={{ fontSize: 'clamp(2.25rem, 3.95vw, 3.65rem)' }}>
                  <span className="block overflow-hidden pb-[0.04em]"><motion.span variants={lineInner} className="block">Counsel with</motion.span></span>
                  <span className="block overflow-hidden pb-[0.04em]"><motion.span variants={lineInner} className="block">Perspective<span className="text-[#BDD3DE]">.</span></motion.span></span>
                </motion.h1>
              )}

              {/* Tagline — the firm's actual brand tagline, so it stays close to the
                  headline (reads as one grouped statement) rather than floating as a
                  generic subtitle. Distinguished by accent colour and wider tracking,
                  not by size. */}
              <motion.p variants={item} className="mt-[8px] text-[0.82rem] font-medium tracking-[0.02em] sm:mt-[10px] sm:text-[0.9rem]" style={{ color: 'rgba(189,211,222,0.88)' }}>
                Justice beyond boundaries.
              </motion.p>

              <motion.p variants={item} className="mt-[24px] max-w-[280px] text-[0.85rem] font-normal leading-[1.5] text-[#F4F7F6]/78 sm:mt-[28px] sm:max-w-[500px] sm:text-[0.95rem] sm:leading-[1.55] lg:max-w-[430px]">
                Strategic legal counsel for businesses, individuals and international clients across India and beyond.
              </motion.p>

              {/* Both CTAs share the same glass/border style; darken a little on hover. */}
              <motion.div variants={item} className="mt-[26px] flex flex-col items-start gap-[8px] sm:mt-[34px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[20px]">
                <Link
                  to="/discuss-your-matter"
                  className="inline-flex h-[36px] items-center justify-center rounded-full border border-[rgba(189,211,222,0.45)] bg-[rgba(42,58,66,0.28)] px-[16px] text-[0.64rem] font-semibold tracking-[0.01em] text-[#F4F7F6] backdrop-blur-sm transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[rgba(42,58,66,0.74)] sm:h-[46px] sm:px-[25px] sm:text-[0.74rem]"
                >
                  Discuss Your Matter
                </Link>
                <a
                  href="#practice"
                  className="inline-flex h-[36px] items-center justify-center rounded-full border border-[rgba(189,211,222,0.45)] bg-[rgba(42,58,66,0.28)] px-[16px] text-[0.64rem] font-semibold tracking-[0.01em] text-[#F4F7F6] backdrop-blur-sm transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[rgba(42,58,66,0.74)] sm:h-[46px] sm:px-[25px] sm:text-[0.74rem]"
                >
                  Explore Practice Areas
                </a>
              </motion.div>

              {/* Compact mobile-only stat block — all 4 points from the desktop rail,
                  stacked vertically, with clear space above separating it from the CTAs. */}
              <motion.div variants={item} className="mt-[36px] flex flex-col gap-[8px] lg:hidden">
                <span className="text-[0.72rem] font-medium tracking-[0.01em] text-[#F4F7F6]/70">16+ Lawyers · Since 2018</span>
                <span className="text-[0.72rem] font-medium tracking-[0.01em] text-[#F4F7F6]/70">Patiala · Chandigarh · Mohali</span>
                <span className="text-[0.72rem] font-medium tracking-[0.01em] text-[#F4F7F6]/70">India &amp; International</span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Quiet single-line information rail */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1.75 }}
          className="absolute bottom-[40px] left-[25px] right-[25px] hidden sm:left-[58px] sm:right-[58px] lg:flex"
        >
          <div className="flex flex-wrap items-center gap-x-[29px] gap-y-[11px]">
            <Stat icon={<Person />} text="16+ Lawyers" />
            <span className="h-[14px] w-px bg-[#BDD3DE]/18" />
            <Stat icon={<Clock />} text="Since 2018" />
            <span className="h-[14px] w-px bg-[#BDD3DE]/18" />
            <Stat icon={<Pin />} text="Patiala · Chandigarh · Mohali" />
            <span className="h-[14px] w-px bg-[#BDD3DE]/18" />
            <Stat icon={<Globe />} text="India & International" />
          </div>
        </motion.div>
      </section>
    </>
  )
}