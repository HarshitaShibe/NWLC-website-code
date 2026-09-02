import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'
import { CursorDrivenParticleTypography } from '../ui/CursorDrivenParticleTypography'

const MotionLink = motion(Link)

const EASE = [0.16, 1, 0.3, 1] as const

// Same palette as the rest of the site — no gold, no off-brand accent colors
const DARK = '#2A3A42'
const ICE = '#BDD3DE'
const OFFWHITE = '#F4F7F6'

const TOPICS = [
  'India Business Law',
  'Commercial Litigation',
  'NCLT & Insolvency',
  'Debt Recovery',
  'Arbitration',
  'FEMA & Regulatory',
  'Corporate & Commercial',
  'Employment',
  'Intellectual Property',
  'Real Estate',
  'Criminal Law',
  'International Business in India',
]

// Article shape for when NWLC-approved insights are ready to publish.
// type Article = {
//   category: string          // e.g. 'FEMA & REGULATORY'
//   title: string              // approved article title
//   excerpt: string            // 2-line summary
//   date: string                // e.g. 'Aug 2026'
//   author?: string
//   href: string
// }
//
// Card markup to reuse once ARTICLES is populated:
// <a href={a.href} className="group block rounded-2xl border border-white/12 bg-white/5 p-7 transition-colors duration-300 hover:border-[#BDD3DE]/50 hover:bg-white/[0.07]">
//   <span className="text-[0.72rem] font-semibold tracking-[0.08em] text-[#BDD3DE]">{a.category}</span>
//   <h3 className="mt-3 text-[1.1rem] font-semibold leading-snug text-[#F4F7F6]">{a.title}</h3>
//   <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#F4F7F6]/55">{a.excerpt}</p>
//   <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[#BDD3DE]">
//     Read Insight <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
//   </span>
//   <p className="mt-4 text-[0.75rem] text-[#F4F7F6]/40">{a.date}{a.author ? ` · ${a.author}` : ''}</p>
// </a>

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }

export default function Insights() {
  const reduce = useReducedMotion()
  const rv = { once: true, margin: '-80px' } as const

  return (
    <>
      <Navbar />

      <main
        className="relative overflow-hidden"
        style={{
          backgroundColor: DARK,
          backgroundImage:
            'linear-gradient(rgba(244,247,246,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(244,247,246,.055) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          color: OFFWHITE,
        }}
      >
        {/* Soft ice-blue glow across the hero section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[900px]"
          style={{ background: 'radial-gradient(ellipse 1400px 700px at 50% 0%, rgba(189,211,222,0.22), rgba(189,211,222,0.07) 55%, transparent 85%)' }}
        />

        <div className="relative z-[1]">
          {/* Hero */}
          <section id="insights" className="relative flex min-h-svh flex-col items-center justify-center px-6 pb-20 pt-32 text-center sm:px-10 sm:pb-24 sm:pt-40">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto max-w-[860px]">
              <h1 className="sr-only">Insights</h1>

              <motion.div variants={fade} className="mx-auto h-[90px] w-full max-w-[520px] sm:h-[130px] sm:max-w-[620px]">
                <CursorDrivenParticleTypography
                  text="Insights"
                  fontSize={110}
                  fontFamily='"Plus Jakarta Sans", system-ui, sans-serif'
                  color={OFFWHITE}
                  particleSize={1.6}
                  particleDensity={3}
                  dispersionStrength={16}
                  returnSpeed={0.08}
                  className="!min-h-0 h-full"
                />
              </motion.div>

              <motion.p variants={fade} className="[text-wrap:balance] mt-7 font-semibold text-[clamp(0.92rem,1.3vw,1.05rem)] leading-[1.6]" style={{ color: `${OFFWHITE}cc` }}>
                Practical perspectives on Indian law, business and legal developments.
              </motion.p>
              <motion.p variants={fade} className="[text-wrap:balance] mx-auto mt-3 max-w-[340px] text-[0.8rem] font-light leading-[1.55] sm:max-w-[720px] sm:text-[0.9rem] sm:leading-[1.65] lg:text-[0.98rem] lg:leading-[1.8]" style={{ color: `${OFFWHITE}8c` }}>
                Independent perspectives on legal developments, commercial matters and regulatory issues affecting businesses and individuals in India.
              </motion.p>

              <MotionLink
                variants={fade}
                to="/#practice"
                className="mt-9 inline-flex h-[50px] items-center gap-2 rounded-full px-7 text-[0.85rem] font-semibold tracking-[0.01em] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ backgroundColor: ICE, color: DARK }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = OFFWHITE)}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = ICE)}
              >
                Explore Our Practices
              </MotionLink>
            </motion.div>
          </section>

          {/* Explore Topics */}
          <section className="py-20 sm:py-28">
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              <motion.h2
                variants={fade}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="text-center font-bold leading-[1.15] tracking-[-0.02em] text-[1.55rem] sm:text-[2rem] lg:text-[clamp(1.9rem,3.4vw,2.9rem)] lg:leading-[1.05]"
                style={{ color: OFFWHITE }}
              >
                Explore Topics
              </motion.h2>
              <motion.p
                variants={fade}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="[text-wrap:balance] mx-auto mt-5 max-w-[620px] text-center text-[0.82rem] font-light leading-[1.55] sm:text-[0.9rem] sm:leading-[1.6] lg:text-[1rem] lg:leading-[1.7]"
                style={{ color: `${OFFWHITE}8c` }}
              >
                Focused perspectives across the legal, regulatory and commercial issues most relevant to businesses and individuals in India.
              </motion.p>

              <motion.div
                variants={group}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {TOPICS.map((topic) => (
                  <motion.a
                    key={topic}
                    href="#insights"
                    variants={fade}
                    className="group relative rounded-2xl border border-[#2A3A42]/10 bg-white/90 p-6 shadow-[0_20px_45px_-25px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:bg-white"
                  >
                    <h3 className="pr-6 text-[1.05rem] font-semibold leading-snug text-[#2A3A42]">{topic}</h3>
                    <span
                      aria-hidden
                      className="absolute right-6 top-6 flex h-8 w-8 -rotate-45 items-center justify-center rounded-full bg-[#2A3A42] text-[1.05rem] font-bold leading-none text-white opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Latest Insights — empty state until NWLC-approved articles are supplied */}
          <section className="px-6 py-20 sm:px-10 sm:py-28">
            <div className="mx-auto max-w-[1260px] text-center">
              <motion.h2
                variants={fade}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="font-bold leading-[1.15] tracking-[-0.02em] text-[1.55rem] sm:text-[2rem] lg:text-[clamp(1.9rem,3.4vw,2.9rem)] lg:leading-[1.05]"
                style={{ color: OFFWHITE }}
              >
                Latest Insights
              </motion.h2>

              <motion.div
                variants={group}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="relative mx-auto mt-16 w-full max-w-[1020px] overflow-hidden rounded-[40px] border border-[#2A3A42]/10 bg-[#BDD3DE] px-8 py-16 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.35)] sm:px-14 sm:py-20"
              >
                <motion.p variants={fade} className="mx-auto max-w-[700px] font-bold leading-[1.25] tracking-[-0.02em] text-[#2A3A42] text-[1.35rem] sm:text-[1.7rem] lg:text-[clamp(1.7rem,3vw,2.4rem)] lg:leading-[1.2] [text-wrap:balance]">
                  Legal insights, updates and perspectives are coming soon.
                </motion.p>
                <motion.p variants={fade} className="mx-auto mt-5 max-w-[46ch] text-[clamp(0.78rem,1.3vw,1rem)] font-light leading-[1.7] text-[#2A3A42]/72">
                  Explore our areas of focus or contact NWLC to discuss an India-related legal matter.
                </motion.p>
                <MotionLink
                  variants={fade}
                  to="/#practice"
                  className="mt-9 inline-flex h-[50px] items-center gap-2 rounded-full bg-[#2A3A42] px-7 text-[0.88rem] font-semibold tracking-[0.01em] text-[#F4F7F6] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#3F5866]"
                >
                  Explore Practice Areas
                </MotionLink>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}