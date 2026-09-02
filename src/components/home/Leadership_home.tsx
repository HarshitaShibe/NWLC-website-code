import { useEffect, useState } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1] as const

// Portraits live in src/assets/hero alongside the rest of the site's photography
// (same import pattern as hero_home.tsx / Breadth_of_matters.tsx).
const imgNisha = new URL('../../assets/hero/nisha-rishi.webp', import.meta.url).href
const imgRenu = new URL('../../assets/hero/renu-rishi-gautam.webp', import.meta.url).href
const imgAshish = new URL('../../assets/hero/ashish-rishi.webp', import.meta.url).href

const LEADERS = [
  {
    name: 'Adv. Nisha Rishi',
    role: 'Founder & Senior Partner',
    location: 'Patiala',
    exp: '25+ years of legal experience',
    img: imgNisha,
    tags: ['Civil & Commercial Litigation', 'Arbitration & Financial Disputes', 'Legal Strategy'],
  },
  {
    name: 'Adv. Renu Rishi Gautam',
    role: 'Founder & Senior Partner',
    location: 'Chandigarh',
    exp: '25+ years of legal experience',
    img: imgRenu,
    tags: ['Corporate Advisory', 'Commercial Disputes', 'Legal Mediation'],
  },
  {
    name: 'Ashish Rishi',
    role: 'Strategic & International Liaison Head',
    location: 'Patiala',
    exp: '20+ years of professional experience',
    img: imgAshish,
    tags: ['Legal Operations', 'Compliance', 'International Collaborations'],
  },
]

const Silhouette = () => (
  <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-[58%] text-[#BDD3DE]/12">
    <circle cx="12" cy="8.5" r="4" />
    <path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5Z" />
  </svg>
)

// Person schema for each leader — helps search engines surface the firm's
// leadership in rich results (same intent as the structured-data passes
// applied elsewhere on the site).
function leadershipJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: LEADERS.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Person',
        name: l.name,
        jobTitle: l.role,
        worksFor: { '@type': 'LegalService', name: 'North West Legal Consultants' },
        address: { '@type': 'PostalAddress', addressLocality: l.location, addressCountry: 'IN' },
        knowsAbout: l.tags,
      },
    })),
  }
}

export default function Leadership() {
  const reduce = useReducedMotion()
  const [hovered, setHovered] = useState<number | null>(null)
  const [canHover, setCanHover] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setCanHover(mq.matches)
    const onChange = () => setCanHover(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const wrap: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } }
  const item: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
  const head: Variants = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }

  return (
    <section id="leadership" className="nwlc-leadership bg-[#2A3A42] px-6 py-14 sm:px-10 sm:py-28">
      <style>{`
        @media (max-width: 380px) {
          .nwlc-leadership { padding-left: 1rem; padding-right: 1rem; padding-top: 3rem; padding-bottom: 3rem; }
          .nwlc-leadership .leadership-grid { row-gap: 2.5rem; }
        }
      `}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(leadershipJsonLd()) }} />
      <div className="mx-auto max-w-[1180px]">
        {/* Header */}
        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-16"
        >
          <motion.h2 variants={head} className="font-bold leading-[1.15] tracking-[-0.02em] text-white text-[clamp(1.9rem,3.4vw,2.9rem)] [text-wrap:balance] lg:whitespace-nowrap">
            Experience that shapes our counsel.
          </motion.h2>
          <motion.p variants={head} className="mx-auto mt-4 text-[0.9rem] font-normal leading-relaxed text-[#F4F7F6]/60 sm:mt-6 sm:text-[0.95rem] [text-wrap:balance]">
            Senior legal leadership backed by multidisciplinary expertise across litigation, corporate advisory, compliance and international coordination.
          </motion.p>
        </motion.div>

        {/* Cards — hover one to grow it while the others recede */}
        <motion.div
          variants={wrap}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="leadership-grid grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-14 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-16"
        >
          {LEADERS.map((l, i) => (
            <motion.div key={l.name} variants={item} className="relative" role="group" aria-label={`${l.name}, ${l.role}`}>
              <motion.div
                onMouseEnter={canHover ? () => setHovered(i) : undefined}
                onMouseLeave={canHover ? () => setHovered(null) : undefined}
                animate={reduce ? {} : { scale: hovered === null ? 1 : hovered === i ? 1.045 : 0.94 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={`relative cursor-pointer ${hovered === i ? 'z-20' : 'z-0'}`}
                style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
              >
                {/* Portrait */}
                <div className="relative h-[280px] overflow-hidden rounded-[20px] bg-gradient-to-br from-[#3F5866] to-[#243139] sm:h-[300px] lg:h-[360px]">
                  <Silhouette />
                  <img
                    src={l.img}
                    alt={l.name}
                    className="relative h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => (e.currentTarget.style.opacity = '0')}
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A3A42]/70 via-transparent to-transparent" />
                </div>

                {/* Overlapping info card — white by default, shifts to the ice-blue
                    accent while its card is hovered/active */}
                <div
                  className="relative mx-4 -mt-16 rounded-[16px] p-5 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.55)] transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] sm:mx-5 sm:-mt-20 sm:p-6"
                  style={{ backgroundColor: hovered === i ? '#BDD3DE' : '#FFFFFF' }}
                >
                  <h3 className="text-[1.02rem] font-semibold tracking-[-0.01em] text-[#2A3A42] sm:text-[1.12rem]">{l.name}</h3>
                  <p className="mt-1 text-[0.78rem] font-semibold text-[#2A3A42] sm:text-[0.82rem]">{l.role}</p>
                  <p className="mt-1.5 text-[0.72rem] text-[#2A3A42]/80 sm:text-[0.75rem]">{l.location} &middot; {l.exp}</p>
                  <div className="mt-3 space-y-2 border-t border-[#2A3A42]/15 pt-3 sm:mt-4 sm:pt-4">
                    {l.tags.map((t) => (
                      <p key={t} className="flex items-center gap-2.5 text-[0.76rem] leading-snug text-[#2A3A42] sm:text-[0.8rem]">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-[#2A3A42]" />
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}