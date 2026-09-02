import { Link } from 'react-router-dom'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

// Images live in src/assets/hero alongside the hero photos, so they need the
// same Vite asset-import treatment as hero_home.tsx — a plain '/practice/...'
// string only works for files sitting in the public/ folder, not src/assets.
const img01 = new URL('../../assets/hero/01-dispute-resolution-arbitration.webp', import.meta.url).href
const img02 = new URL('../../assets/hero/02-corporate-commercial.webp', import.meta.url).href
const img04 = new URL('../../assets/hero/04-banking-finance-recovery.webp', import.meta.url).href
const img05 = new URL('../../assets/hero/05-nclt-insolvency.webp', import.meta.url).href
const img06 = new URL('../../assets/hero/06-regulatory-compliance.webp', import.meta.url).href
const img07 = new URL('../../assets/hero/07-international-cross-border.webp', import.meta.url).href
const img08 = new URL('../../assets/hero/03-ma-pe-jv.webp', import.meta.url).href

// Same palette as WhyChooseUs — no gold anywhere
const DARK = '#2A3A42' // section background
const ICE = '#BDD3DE' // card background — blue variant
const CARD_WHITE = '#F6F8F7' // card background — soft white variant, for visual mix
const OFFWHITE = '#F4F7F6' // headline / eyebrow text on dark background

/**
 * Bento-style editorial grid — every practice area visible at once (no
 * carousel, no accordion). Cards are grouped into rows, and each row has
 * its own height, so the grid reads as varied rather than a uniform table.
 * All cards use the same soft-white background, matching the rest of the
 * page's light sections — only the images and layout vary row to row.
 */
type Area = {
  n: string
  title: string
  blurb: string
  img: string
  imgPos?: string // object-position override — for photos that crop awkwardly at the default centre
  span: string // column span classes, sm and up
  layout: 'horizontal' | 'vertical' // image left+content right, or image top+content below
  bg: string // card background — ICE or CARD_WHITE, for visual variety
  href?: string // route to a real detail page — falls back to '#practice' if omitted
}

const AREAS: Area[] = [
  {
    n: '01',
    title: 'Dispute Resolution & Arbitration',
    blurb: 'Strategic representation across disputes, arbitration, litigation and recovery matters.',
    img: img01,
    span: 'sm:col-span-4',
    layout: 'horizontal',
    bg: CARD_WHITE,
    href: '/practice/disputes',
  },
  {
    n: '02',
    title: 'Corporate & Commercial',
    blurb: 'Practical counsel across corporate structuring, transactions and commercial documentation.',
    img: img02,
    span: 'sm:col-span-2',
    layout: 'vertical',
    bg: CARD_WHITE,
    href: '/practice/corporate-commercial',
  },
  {
    n: '03',
    title: 'Property, Infrastructure & Industry',
    blurb: 'Legal support across real estate, infrastructure, energy and environmental matters.',
    img: img08,
    span: 'sm:col-span-2',
    layout: 'vertical',
    bg: CARD_WHITE,
    href: '/practice/property-infrastructure-industry',
  },
  {
    n: '04',
    title: 'Banking, Finance & Capital Markets',
    blurb: 'Legal support across banking, finance, securities and capital markets matters.',
    img: img04,
    imgPos: 'center 68%',
    span: 'sm:col-span-4',
    layout: 'horizontal',
    bg: CARD_WHITE,
    href: '/practice/banking-finance-capital-markets',
  },
  {
    n: '05',
    title: 'NCLT & Insolvency',
    blurb: 'Focused support for restructuring, insolvency, corporate debt and NCLT proceedings.',
    img: img05,
    span: 'sm:col-span-3',
    layout: 'horizontal',
    bg: CARD_WHITE,
    href: '/practice/nclt-insolvency',
  },
  {
    n: '06',
    title: 'Regulatory & Compliance',
    blurb: 'Practical guidance across regulatory, compliance, governance and employment requirements.',
    img: img06,
    span: 'sm:col-span-3',
    layout: 'horizontal',
    bg: CARD_WHITE,
    href: '/practice/regulatory-compliance',
  },
  {
    n: '07',
    title: 'Intellectual Property & International',
    blurb: 'India-focused legal support across intellectual property and cross-border matters.',
    img: img07,
    span: 'col-span-2 sm:col-span-6',
    layout: 'horizontal',
    bg: CARD_WHITE,
    href: '/practice/intellectual-property-international',
  },
]

// Each row gets its own height, so the grid reads as varied rather than a
// uniform table — row 1 tallest (feature cards), tapering down.
const ROWS: { ids: string[]; height: string }[] = [
  { ids: ['Dispute Resolution & Arbitration', 'Corporate & Commercial'], height: 'h-[260px] sm:h-[310px]' },
  { ids: ['Property, Infrastructure & Industry', 'Banking, Finance & Capital Markets'], height: 'h-[230px] sm:h-[260px]' },
  { ids: ['NCLT & Insolvency', 'Regulatory & Compliance'], height: 'h-[220px] sm:h-[240px]' },
  { ids: ['Intellectual Property & International'], height: 'h-[230px] sm:h-[240px]' },
]

function CardImage({ img, imgPos, className }: { img: string; imgPos?: string; className: string }) {
  if (img) {
    return (
      <div className={`relative shrink-0 overflow-hidden ${className}`}>
        <img
          src={img}
          alt=""
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          style={{ objectPosition: imgPos ?? 'center' }}
          draggable={false}
        />
      </div>
    )
  }
  return (
    <div
      className={`relative shrink-0 overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${DARK}22, ${DARK}08)` }}
    />
  )
}

function Card({ a }: { a: Area }) {
  const imgClass = a.layout === 'vertical' ? 'h-[45%] w-full' : 'h-[45%] w-full lg:h-full lg:w-[38%] xl:w-[42%]'
  return (
    <>
      <CardImage img={a.img} imgPos={a.imgPos} className={imgClass} />
      <div className="flex min-w-0 flex-1 flex-col justify-start gap-2 px-4 pb-4 pt-3 sm:gap-2.5 sm:px-5 sm:pb-5 sm:pt-4">
        <div>
          <h3 className="text-[0.95rem] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[1.1rem]" style={{ color: DARK }}>
            {a.title}
          </h3>
          <p className="mt-1.5 text-[0.76rem] font-normal leading-[1.5] sm:mt-2 sm:text-[0.82rem]" style={{ color: DARK }}>
            {a.blurb}
          </p>
        </div>
        <span className="mt-auto inline-block w-fit text-[0.68rem] font-semibold tracking-[0.04em] text-[#2A3A42] underline decoration-1 underline-offset-2 transition-colors duration-300 group-hover:text-[#5C7A88] sm:text-[0.74rem]">
          Explore
        </span>
      </div>
    </>
  )
}

const MotionLink = motion.create(Link)

export default function PracticeAreas() {
  const reduce = useReducedMotion()
  const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }
  const card: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  const byTitle = Object.fromEntries(AREAS.map((a) => [a.title, a]))

  return (
    <section id="practice" style={{ backgroundColor: DARK }} className="px-6 py-12 sm:px-10 sm:py-16">
      <div className="mx-auto max-w-310">
        {/* Header */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-20"
        >
          <motion.p variants={head} className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] sm:mb-4" style={{ color: ICE }}>
            Practice Areas
          </motion.p>
          <motion.h2
            variants={head}
            className="font-semibold leading-[1.15] tracking-[-0.02em] text-[clamp(1.6rem,4.2vw,2.85rem)] [text-wrap:balance]"
            style={{ color: OFFWHITE }}
          >
            Experience where complexity meets clear direction.
          </motion.h2>
          <motion.p variants={head} className="mx-auto mt-4 max-w-xl text-[0.9rem] font-normal leading-relaxed sm:mt-6 sm:text-[0.95rem] sm:leading-[1.6] [text-wrap:balance]" style={{ color: `${OFFWHITE}9e` }}>
            From disputes and transactions to finance and cross-border matters, we bring focused expertise to every engagement.
          </motion.p>
        </motion.div>

        {/* Bento grid, built row by row so each row can have its own height */}
        <motion.div
          variants={grid}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col gap-3 sm:gap-5"
        >
          {ROWS.map((row, ri) => (
            <div key={ri} className="grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-5">
              {row.ids.map((id) => {
                const a = byTitle[id]
                return (
                  <MotionLink
                    key={a.title}
                    to={a.href ?? '#practice'}
                    variants={card}
                    className={`group col-span-2 flex flex-col overflow-hidden rounded-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_24px_50px_-25px_rgba(0,0,0,0.5)] ${
                      a.layout === 'horizontal' ? 'lg:flex-row' : ''
                    } ${row.height} ${a.span}`}
                    style={{ backgroundColor: a.bg }}
                  >
                    <Card a={a} />
                  </MotionLink>
                )
              })}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}