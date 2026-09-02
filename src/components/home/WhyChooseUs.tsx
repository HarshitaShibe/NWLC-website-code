import { useState } from 'react'
import { motion } from 'framer-motion'

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const

// Palette — no gold anywhere
const DARK = '#2A3A42' // primary dark / background / active card text
const ICE = '#BDD3DE' // light blue accent — resting card background
const OFFWHITE = '#F4F7F6' // main typography on dark / active card background

type Panel = {
  id: string
  title: string
  body: string
}

const PANELS: Panel[] = [
  {
    id: '01',
    title: 'Multidisciplinary depth',
    body: '16+ lawyers across litigation, arbitration, corporate and regulatory matters — coordinated as one team.',
  },
  {
    id: '02',
    title: 'Practical execution',
    body: 'Strategy translated into clear, sequenced action that moves the matter forward.',
  },
  {
    id: '03',
    title: 'Client-first thinking',
    body: 'We understand the commercial context behind the issue before we advise on it.',
  },
  {
    id: '04',
    title: 'Cross-border perspective',
    body: 'An India-side legal interface for foreign businesses and international stakeholders.',
  },
  {
    id: '05',
    title: 'One coordinated platform',
    body: 'Complementary capabilities brought together for matters that cross practice areas.',
  },
  {
    id: '06',
    title: 'Clear communication',
    body: 'Clarity, responsive updates and one continuous point of contact throughout.',
  },
  {
    id: '07',
    title: 'Experienced leadership',
    body: 'Decades of senior legal experience, including 25+ years each for Adv. Nisha Rishi and Adv. Renu Rishi Gautam.',
  },
]

export default function WhyChooseUs() {
  const [active, setActive] = useState(2)

  return (
    <section
      style={{ fontFamily: PJS, backgroundColor: DARK }}
      className="px-6 pb-16 pt-14 sm:px-10 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2
            className="mx-auto text-center leading-[1.15] tracking-[-0.025em] [text-wrap:balance] sm:leading-[1.1] lg:mx-0 lg:text-left"
            style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', fontWeight: 700, color: OFFWHITE, maxWidth: '680px' }}
          >
            Legal counsel built around the matter, not just the file.
          </h2>
        </motion.div>

        {/* MOBILE / TABLET — static stacked cards, everything always visible.
            No hover accordion here: on touch devices a fixed-height flex-grow
            accordion either clips the body text or needs a tap-to-toggle
            interaction that fights the desktop hover pattern. A plain
            readable stack is the safer, more premium choice below lg. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-4 lg:hidden"
        >
          {PANELS.map((panel) => (
            <div
              key={panel.id}
              className="rounded-2xl px-5 py-6 sm:px-6 sm:py-7"
              style={{ backgroundColor: ICE }}
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-[0.65rem] font-semibold sm:h-8 sm:w-8 sm:text-[0.68rem]"
                style={{ backgroundColor: DARK, color: ICE }}
              >
                {panel.id}
              </span>
              <h3 className="mt-3.5 text-[0.98rem] font-semibold leading-snug sm:mt-4 sm:text-[1.02rem]" style={{ color: DARK }}>
                {panel.title}
              </h3>
              <p
                className="mt-2 text-[0.86rem] font-normal leading-relaxed sm:mt-2.5 sm:text-[0.9rem]"
                style={{ color: `${DARK}cc` }}
              >
                {panel.body}
              </p>
            </div>
          ))}
        </motion.div>

        {/* DESKTOP — horizontal hover accordion, only the active
            panel's flex-grow changes. */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="mt-20 hidden w-full gap-[2px] overflow-hidden rounded-2xl lg:flex lg:h-[320px]"
        >
          {PANELS.map((panel, i) => {
            const isActive = i === active
            return (
              <button
                key={panel.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                aria-label={panel.title}
                className="group relative flex min-w-0 flex-col overflow-hidden px-6 py-8 text-left outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  flexGrow: isActive ? 1.7 : 1,
                  flexBasis: 0,
                  backgroundColor: isActive ? OFFWHITE : ICE,
                  transition: 'background-color 0.5s ease, flex-grow 0.7s cubic-bezier(0.16,1,0.3,1)',
                }}
              >
                {/* Faint readability wash, a touch stronger while active */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: `linear-gradient(to top, ${DARK}14, transparent)`,
                    opacity: isActive ? 1 : 0.5,
                  }}
                />
                {/* Focus ring */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-focus-visible:opacity-100"
                  style={{ boxShadow: `inset 0 0 0 2px ${DARK}` }}
                />

                <span
                  className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-[0.68rem] font-semibold"
                  style={{ backgroundColor: DARK, color: ICE }}
                >
                  {panel.id}
                </span>

                <div className="relative z-10 mt-6 flex-1">
                  {/* Collapsed label */}
                  <div
                    aria-hidden={isActive}
                    className={`absolute inset-0 flex h-full w-full items-end justify-start transition-opacity duration-400 ${
                      isActive ? 'pointer-events-none opacity-0' : 'opacity-100'
                    }`}
                  >
                    <span
                      className="whitespace-nowrap text-[0.92rem] font-semibold leading-snug"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: DARK }}
                    >
                      {panel.title}
                    </span>
                  </div>

                  {/* Expanded content */}
                  <div
                    aria-hidden={!isActive}
                    className={`absolute inset-0 flex flex-col justify-end transition-opacity duration-500 ${
                      isActive ? 'opacity-100 delay-150' : 'pointer-events-none opacity-0'
                    }`}
                  >
                    <h3 className="text-lg font-semibold" style={{ color: DARK }}>
                      {panel.title}
                    </h3>
                    <p
                      className="mt-2.5 max-w-sm text-[0.9rem] font-normal leading-relaxed"
                      style={{ color: `${DARK}cc` }}
                    >
                      {panel.body}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}