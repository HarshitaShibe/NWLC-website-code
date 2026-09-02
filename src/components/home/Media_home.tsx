import { motion, useReducedMotion, type Variants } from 'framer-motion'

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const

// Same palette as the rest of the site — no gold anywhere
const DARK = '#2A3A42'
const ICE = '#BDD3DE'
const OFFWHITE = '#F4F7F6'

const YOUTUBE_URL = 'https://www.youtube.com/@ashishrishi-u2v'

// Cover frame lives in src/assets/hero alongside the rest of the site's
// photography — drop a YouTube-branded still (channel banner / thumbnail
// grid / studio shot) in there with this exact name and the import below
// resolves automatically (same pattern as hero_home.tsx / Leadership_home.tsx).
const coverImg = new URL('../../assets/hero/12-media-youtube.webp', import.meta.url).href

export default function Media() {
  const reduce = useReducedMotion()

  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  return (
    <section id="media" style={{ fontFamily: PJS, backgroundColor: DARK }} className="px-6 pb-14 pt-12 sm:px-10 sm:pb-20 sm:pt-16">
      <div className="mx-auto max-w-[1180px]">
        {/* Header — centered, matches Leadership / Breadth of Matters */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <motion.h2
            variants={head}
            className="leading-[1.15] tracking-[-0.02em] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)', fontWeight: 700, color: OFFWHITE }}
          >
            Perspectives beyond the brief.
          </motion.h2>
          <motion.p
            variants={head}
            className="mt-3 text-[0.9rem] font-normal leading-relaxed [text-wrap:balance]"
            style={{ color: `${OFFWHITE}b3` }}
          >
            Explore legal perspectives, discussions and insights from North West Legal Consultants.
          </motion.p>
        </motion.div>

        {/* Static YouTube card — fixed, compact height */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          className="group relative mt-10 h-[420px] overflow-hidden rounded-[20px] sm:mt-12 sm:h-[400px] lg:h-[380px]"
        >
          <img
            src={coverImg}
            alt="North West Legal Consultants on YouTube"
            className="absolute inset-0 h-full w-full object-cover object-[center_35%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 sm:object-center"
            draggable={false}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: `linear-gradient(0deg, ${DARK}99 0%, ${DARK}40 45%, ${DARK}14 100%)` }}
          />

          <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em]" style={{ color: ICE }}>
              NWLC on YouTube
            </p>
            <h3
              className="mt-3 max-w-2xl [text-wrap:balance] leading-[1.15] tracking-[-0.01em] text-white"
              style={{ fontSize: 'clamp(1.05rem, 2.6vw, 1.9rem)', fontWeight: 600 }}
            >
              Legal conversations. Practical perspectives.
            </h3>
            <p className="mt-3 max-w-xl text-[0.85rem] leading-relaxed [text-wrap:balance]" style={{ color: `${OFFWHITE}cc` }}>
              Watch videos and discussions from North West Legal Consultants.
            </p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.8rem] font-semibold transition-opacity duration-300 hover:opacity-85"
              style={{ backgroundColor: ICE, color: DARK }}
            >
              Watch NWLC Videos
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}