import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const

// Same asset-import treatment as Disputes.tsx / CorporateCommercial.tsx /
// BankingFinanceCapitalMarkets.tsx — this file lives outside src/assets, so
// it needs the Vite `new URL(...).href` pattern rather than a plain
// '/practice/...' string.
// Adjust the relative path below to match wherever you place this file
// (currently assumes src/components/practice/NCLTInsolvency.tsx, two levels
// above src/assets, same as the other practice pages).
const heroImg = new URL('../../assets/hero/05-nclt-insolvency.webp', import.meta.url).href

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
    id: 'corporate-restructuring-insolvency-nclt',
    title: 'Corporate Restructuring & Insolvency / NCLT',
    body: 'NWLC provides legal support in corporate debt and insolvency-related matters, including proceedings before the NCLT where applicable. The practice covers NCLT proceedings, corporate debt matters, insolvency strategy and restructuring requirements, together with representation and legal support for creditors and other relevant stakeholders.',
  },
]

export default function NCLTInsolvency() {
  const reduce = useReducedMotion()

  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const section: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  return (
    <main style={{ backgroundColor: DARK }}>
      {/* Fixed photographic backdrop — spans the whole page (same fixed-overlay
          technique as Disputes.tsx / CorporateCommercial.tsx /
          BankingFinanceCapitalMarkets.tsx), not just the hero. A flat dark
          tint keeps body copy readable while the photo stays visible as
          texture throughout the scroll. */}
      <div className="fixed inset-0 z-0">
        <img src={heroImg} alt="" className="h-full w-full object-cover" style={{ objectPosition: 'center' }} draggable={false} />
        <div className="absolute inset-0" style={{ backgroundColor: DARK, opacity: 0.78 }} />
      </div>

      <div className="relative z-[1]">
        <Navbar />
        {/* Hero */}
        <section className="relative flex min-h-svh w-full flex-col justify-end px-6 pb-14 sm:px-10 sm:pb-16 lg:px-20">
          <div className="relative z-[1] mx-auto w-full max-w-[1600px]">
            <motion.div initial={reduce ? false : 'hidden'} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}>
              <motion.h1
                variants={head}
                className="font-semibold leading-[1.05] tracking-[-0.02em] text-[clamp(2rem,4.2vw,3.3rem)]"
                style={{ color: OFFWHITE }}
              >
                NCLT & Insolvency
              </motion.h1>
              <motion.p variants={head} className="mt-6 max-w-2xl text-[0.95rem] font-normal leading-[1.6]" style={{ color: `${OFFWHITE}9e` }}>
                Focused legal support for corporate debt, restructuring and insolvency matters, including proceedings before the NCLT, with attention to strategy, procedural requirements and the interests of creditors and other stakeholders.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Content — stacked sections, left-aligned, divider style matches Disputes.tsx / CorporateCommercial.tsx / BankingFinanceCapitalMarkets.tsx */}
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