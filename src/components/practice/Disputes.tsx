import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const

// Same asset-import treatment as hero_home.tsx / Practice_home.tsx — this file
// lives outside src/assets, so it needs the Vite `new URL(...).href` pattern
// rather than a plain '/practice/...' string.
// Adjust the relative path below to match wherever you place this file
// (currently assumes src/components/practice/Disputes.tsx, two levels
// above src/assets, same as Practice_home.tsx).
const heroImg = new URL('../../assets/hero/01-dispute-resolution-arbitration.webp', import.meta.url).href

// Same palette as the rest of the site — no gold anywhere
const DARK = '#2A3A42'
const OFFWHITE = '#F4F7F6'

type SubArea = {
  id: string
  title: string
  body: string
}

const SUB_AREAS: SubArea[] = [
  {
    id: 'dispute-resolution-arbitration',
    title: 'Dispute Resolution & Arbitration',
    body: "NWLC advises and represents clients in civil and commercial disputes, arbitration and pre-suit matters, with a focus on understanding the underlying legal and commercial issues, identifying the appropriate forum and developing a practical strategy aligned with the client's objectives.",
  },
  {
    id: 'civil-commercial-litigation',
    title: 'Civil & Commercial Litigation',
    body: 'NWLC supports clients in civil and commercial disputes where careful legal strategy, evidence, forum selection and disciplined execution are central to the matter. The practice covers civil disputes, commercial and contractual disputes, together with pre-litigation strategy and representation before relevant courts and forums.',
  },
  {
    id: 'criminal-litigation',
    title: 'Criminal Litigation',
    body: "NWLC provides legal support and representation in criminal-law matters within the firm's professional scope. The approach focuses on a careful assessment of the circumstances, applicable legal and procedural considerations, followed by appropriate strategy and representation throughout the relevant proceedings.",
  },
  {
    id: 'debt-recovery-financial-disputes',
    title: 'Debt Recovery & Financial Disputes',
    body: 'NWLC provides India-focused legal support in commercial recovery, financial disputes and enforcement-related matters involving Indian counterparties. The practice focuses on assessing the circumstances of the recovery matter, identifying appropriate legal avenues and supporting proceedings and related enforcement requirements within the Indian legal framework.',
  },
]

export default function Disputes() {
  const reduce = useReducedMotion()

  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const section: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  return (
    <main style={{ backgroundColor: DARK }}>
      {/* Fixed photographic backdrop — spans the whole page (same fixed-overlay
          technique as International.tsx), not just the hero. A flat dark tint
          keeps body copy readable while the photo stays visible as texture
          throughout the scroll. */}
      <div className="fixed inset-0 z-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover" style={{ objectPosition: 'center' }} draggable={false} />
        <div className="absolute inset-0" style={{ backgroundColor: DARK, opacity: 0.78 }} />
      </div>

      <div className="relative z-[1]">
        <Navbar />
        {/* Hero — extra local darkening at the bottom edge so it reads clearly
            against the sticky sidebar/content that follows. */}
        <section className="relative flex min-h-svh w-full flex-col justify-end px-6 pb-14 sm:px-10 sm:pb-16 lg:px-20">
          <div className="relative z-[1] mx-auto w-full max-w-[1600px]">
            <motion.div initial={reduce ? false : 'hidden'} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
              <motion.h1
                variants={head}
                className="font-semibold leading-[1.05] tracking-[-0.02em] text-[clamp(2rem,4.2vw,3.3rem)]"
                style={{ color: OFFWHITE }}
              >
                Dispute Resolution & Arbitration
              </motion.h1>
              <motion.p variants={head} className="mt-6 max-w-2xl text-[0.95rem] font-normal leading-[1.6]" style={{ color: `${OFFWHITE}9e` }}>
                Strategic representation across civil, commercial and criminal matters, with focused support for disputes, arbitration, recovery and proceedings before Indian courts and tribunals.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Content — stacked sections, left-aligned, divider style matches the site's "Why NWLC" list pattern */}
        <section className="px-6 py-16 sm:px-10 sm:py-24 lg:px-20">
          <div className="mx-auto flex max-w-[1600px] flex-col text-left">
            {SUB_AREAS.map((s, i) => (
              <motion.div
                key={s.id}
                id={s.id}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={{ once: true, margin: '-80px' }}
                variants={section}
                className="scroll-mt-28 py-9 sm:py-10"
                style={i > 0 ? { borderTop: `1px solid ${OFFWHITE}1f` } : undefined}
              >
                <h2 className="text-[1.3rem] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[1.55rem]" style={{ color: OFFWHITE }}>
                  {s.title}
                </h2>
                <p className="mt-4 w-full max-w-none text-[0.92rem] font-normal leading-[1.7] sm:text-[0.98rem]" style={{ color: `${OFFWHITE}b3` }}>
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </main>
  )
}