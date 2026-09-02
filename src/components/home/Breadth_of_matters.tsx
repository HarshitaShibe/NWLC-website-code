import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const

// Same palette as the rest of the site — no gold anywhere
const DARK = '#2A3A42'
const ICE = '#BDD3DE'
const OFFWHITE = '#F4F7F6'

// Images live in src/assets/hero alongside the rest of the site's photography —
// drop these 4 files in there with these exact names and the imports below
// resolve automatically (same pattern as hero_home.tsx / Practice_home.tsx).
const img01 = new URL('../../assets/hero/08-matters-disputes-gavel.webp', import.meta.url).href
const img02 = new URL('../../assets/hero/09-matters-corporate-boardroom.webp', import.meta.url).href
const img03 = new URL('../../assets/hero/10-matters-recovery-finance.webp', import.meta.url).href
const img04 = new URL('../../assets/hero/11-matters-international-globe.webp', import.meta.url).href

type Matter = {
  n: string
  title: string
  body: string
  img: string
}

const MATTERS: Matter[] = [
  {
    n: '01',
    title: 'Disputes & Representation',
    body: 'Commercial disputes, civil and commercial litigation, arbitration and financial disputes.',
    img: img01,
  },
  {
    n: '02',
    title: 'Corporate & Transactions',
    body: 'Corporate and commercial matters, contracts, M&A, private equity and joint ventures.',
    img: img02,
  },
  {
    n: '03',
    title: 'Recovery & Insolvency',
    body: 'Debt recovery, financial disputes, NCLT matters and insolvency proceedings.',
    img: img03,
  },
  {
    n: '04',
    title: 'International Coordination',
    body: 'India-side support for international businesses, law firms and cross-border stakeholders.',
    img: img04,
  },
]

function PeekCard({ matter, onClick, label }: { matter: Matter; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative hidden w-[90px] shrink-0 overflow-hidden rounded-2xl transition-opacity duration-300 hover:opacity-70 sm:block lg:w-[120px]"
      style={{ opacity: 0.4 }}
    >
      <img
        src={matter.img}
        alt=""
        className="h-full w-full object-cover"
        style={{ filter: 'blur(2px)' }}
        draggable={false}
      />
    </button>
  )
}

export default function BreadthOfMatters() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)

  const go = (next: number) => {
    setDir(next > index ? 1 : -1)
    setIndex((next + MATTERS.length) % MATTERS.length)
  }

  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const active = MATTERS[index]
  const prevMatter = MATTERS[(index - 1 + MATTERS.length) % MATTERS.length]
  const upNext = MATTERS[(index + 1) % MATTERS.length]

  return (
    <section style={{ fontFamily: PJS, backgroundColor: DARK }} className="px-6 py-14 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1600px]">
        {/* Header — centered, two lines */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <motion.h2
            variants={head}
            className="leading-[1.15] tracking-[-0.02em]"
            style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', fontWeight: 600, color: OFFWHITE }}
          >
            <span className="block">A breadth of matters.</span>
            <span className="mt-2 block">One focused approach.</span>
          </motion.h2>
          <motion.p
            variants={head}
            className="mt-4 text-[0.95rem] font-normal leading-relaxed [text-wrap:balance]"
            style={{ color: `${OFFWHITE}b3` }}
          >
            NWLC handles a broad range of legal matters across disputes, transactions,
            <br className="hidden sm:inline" />
            recovery, insolvency and cross-border requirements.
          </motion.p>
        </motion.div>

        {/* Nav controls — small, right-aligned, sitting directly above the cards */}
        <motion.div
          variants={head}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-10 flex items-center justify-end gap-2.5 sm:mt-12"
        >
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous matter"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[0.8rem] font-bold transition-opacity duration-300 hover:opacity-80"
            style={{ backgroundColor: ICE, color: DARK }}
          >
            ←
          </button>
          <span className="text-[0.8rem] font-medium tabular-nums" style={{ color: OFFWHITE }}>
            <span className="font-semibold">{String(index + 1).padStart(2, '0')}</span>
            <span style={{ color: `${OFFWHITE}66` }}> / {String(MATTERS.length).padStart(2, '0')}</span>
          </span>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next matter"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[0.8rem] font-bold transition-opacity duration-300 hover:opacity-80"
            style={{ backgroundColor: ICE, color: DARK }}
          >
            →
          </button>
        </motion.div>

        {/* Carousel row — active card centered and larger, with a peek of the previous and next card on either side */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="relative mt-5 flex items-stretch justify-center gap-5"
        >
          <PeekCard matter={prevMatter} onClick={() => go(index - 1)} label={`Show ${prevMatter.title}`} />

          <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl sm:max-w-[900px]">
            <AnimatePresence initial={false} mode="wait" custom={dir}>
              <motion.div
                key={active.n}
                custom={dir}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -40 : 40 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex min-h-[170px] flex-col overflow-hidden rounded-2xl sm:min-h-[190px] sm:flex-row"
                style={{ backgroundColor: OFFWHITE }}
              >
                {/* Photo panel — zooms in slightly on hover */}
                <div className="group/photo relative h-[130px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[42%] lg:w-[38%]">
                  <img
                    src={active.img}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/photo:scale-110"
                    draggable={false}
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0"
                    style={{ background: `linear-gradient(0deg, ${DARK}30 0%, transparent 35%)` }}
                  />
                </div>

                {/* Content panel */}
                <div className="flex flex-1 flex-col justify-center px-6 py-5 sm:px-9 sm:py-6">
                  <h3
                    className="text-[1.15rem] font-semibold tracking-[0.01em] sm:text-[1.4rem]"
                    style={{ color: DARK }}
                  >
                    {active.title}
                  </h3>
                  <p
                    className="mt-2 max-w-lg text-[0.85rem] font-normal leading-relaxed sm:text-[0.92rem]"
                    style={{ color: `${DARK}b3` }}
                  >
                    {active.body}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <PeekCard matter={upNext} onClick={() => go(index + 1)} label={`Show ${upNext.title}`} />
        </motion.div>
      </div>
    </section>
  )
}