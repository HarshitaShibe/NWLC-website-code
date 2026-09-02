import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const

// Same asset-import treatment as the other practice pages (Disputes.tsx /
// CorporateCommercial.tsx / BankingFinanceCapitalMarkets.tsx /
// NCLTInsolvency.tsx) — this file lives outside src/assets, so it needs the
// Vite `new URL(...).href` pattern rather than a plain '/practice/...' string.
// Adjust the relative path below to match wherever you place this file
// (currently assumes src/components/practice/RegulatoryCompliance.tsx, two
// levels above src/assets, same as the other practice pages).
const heroImg = new URL('../../assets/hero/06-regulatory-compliance.webp', import.meta.url).href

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
    id: 'antitrust-competition',
    title: 'Antitrust & Competition',
    body: 'NWLC provides legal support on competition-law and market-regulation issues within the scope of each engagement. The practice assists clients in understanding relevant competition considerations and addressing legal requirements arising from their commercial activities and market relationships.',
  },
  {
    id: 'employment-labour',
    title: 'Employment & Labour',
    body: 'NWLC supports employers and businesses with employment documentation, compliance requirements and dispute handling under the Indian legal framework. The practice addresses legal requirements arising throughout the employment relationship, with attention to practical compliance and appropriate handling of employment-related matters.',
  },
  {
    id: 'governance-risk-compliance',
    title: 'Governance, Risk & Compliance',
    body: 'NWLC provides practical documentation, compliance and legal coordination to help organisations understand their obligations and address legal risk. The practice supports governance-related requirements and assists businesses in approaching compliance matters in a structured and practical manner.',
  },
  {
    id: 'fema-rbi-sebi-fcra-fdi',
    title: 'FEMA, RBI, SEBI, FCRA & FDI-related Advisory',
    body: 'NWLC provides advisory and legal support relating to FEMA, RBI, SEBI, FCRA, ROC and FDI-related requirements within the scope of each engagement. The practice assists clients in understanding India-specific regulatory obligations and addressing the associated legal and compliance requirements appropriately.',
  },
]

export default function RegulatoryCompliance() {
  const reduce = useReducedMotion()

  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const section: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  return (
    <main style={{ backgroundColor: DARK }}>
      {/* Fixed photographic backdrop — spans the whole page (same fixed-overlay
          technique as the other practice pages), not just the hero. A flat
          dark tint keeps body copy readable while the photo stays visible as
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
                Regulatory & Compliance
              </motion.h1>
              <motion.p variants={head} className="mt-6 max-w-2xl text-[0.95rem] font-normal leading-[1.6]" style={{ color: `${OFFWHITE}9e` }}>
                Practical guidance across regulatory, compliance and employment requirements, helping businesses navigate India's legal and governance framework with clarity and attention to the requirements relevant to each engagement.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Content — stacked sections, left-aligned, divider style matches the other practice pages */}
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