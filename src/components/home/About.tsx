import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Leadership from './Leadership_home'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const
const aboutHero = new URL('../../assets/about/about_hero.webp', import.meta.url).href

const CAPS = [
  { t: 'India-Focused Legal Execution', d: 'On-ground handling of Indian legal processes.' },
  { t: 'Multidisciplinary Capability', d: 'Multiple legal disciplines coordinated through one professional platform.' },
  { t: 'Experienced Leadership', d: '25+ years each for Adv. Nisha Rishi and Adv. Renu Rishi Gautam.' },
  { t: 'Business-Aware Advice', d: 'Legal strategy that considers the commercial context.' },
  { t: 'International Coordination', d: 'India-side capability for cross-border requirements.' },
  { t: 'Compliance Awareness', d: 'RBI, SEBI, ROC and FDI-related requirements.' },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }


export default function About() {
  const reduce = useReducedMotion()
  const rv = { once: true, margin: '-80px' } as const

  return (
    <>
      <Navbar />

      <main className="bg-[#2A3A42] text-[#F4F7F6]">
        {/* Intro — full-height photograph behind the copy */}
        <section id="about" className="relative flex min-h-svh flex-col justify-end overflow-hidden px-5 pb-12 pt-28 sm:px-10 sm:pb-20 sm:pt-32 lg:px-20">
          <img src={aboutHero} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" decoding="async" fetchPriority="high" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#2A3A42]/90 via-[#2A3A42]/55 to-[#2A3A42]/10" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2A3A42]/85 via-[#2A3A42]/35 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-tr from-[#2A3A42] via-[#2A3A42]/35 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#2A3A42]" />
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="relative w-full max-w-[640px]">
            <motion.h1 variants={fade} className="font-bold leading-[1.05] tracking-[-0.02em] text-white text-[clamp(1.4rem,3.1vw,2.35rem)] lg:whitespace-nowrap">
              About North West Legal&nbsp;Consultants
            </motion.h1>
            <motion.p variants={fade} className="mt-5 text-[0.95rem] font-light leading-[1.6] text-[#F4F7F6]/90 sm:mt-7 sm:text-[1.02rem] sm:leading-[1.65]">
              North West Legal Consultants (NWLC) is an India-based legal consultancy established in 2018, providing strategic, litigation and corporate legal support across jurisdictions.
            </motion.p>
            <motion.p variants={fade} className="mt-4 text-[0.95rem] font-light leading-[1.6] text-[#F4F7F6]/90 sm:mt-5 sm:text-[1.02rem] sm:leading-[1.65]">
              The firm is supported by a multidisciplinary team of 16+ lawyers with capabilities spanning Indian courts, arbitration forums, corporate transactions and regulatory frameworks.
            </motion.p>
          </motion.div>
        </section>

        {/* Philosophy — ice-blue rounded band */}
        <section id="philosophy" className="mx-4 mt-16 mb-8 rounded-[24px] border border-white/25 bg-gradient-to-br from-[#C9DCE4] to-[#AEC8D4] px-6 py-12 shadow-[0_50px_90px_-45px_rgba(42,58,66,0.35)] sm:mx-auto sm:mt-28 sm:mb-14 sm:max-w-[980px] sm:rounded-[40px] sm:px-14 sm:py-24">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv}>
            <motion.h2 variants={fade} className="font-bold leading-[1.15] tracking-[-0.02em] text-[#2A3A42] text-[clamp(1.9rem,3.4vw,2.9rem)] sm:leading-[1.08]">
              Understanding the client, not merely the case file.
            </motion.h2>
            <motion.p variants={fade} className="mt-6 max-w-[2000px] text-[0.92rem] font-light leading-[1.6] text-[#2A3A42]/75 sm:mt-8 sm:text-[1rem] sm:leading-[1.65]">
              We believe good legal work begins with understanding the client, not merely the case file. Our approach combines legal analysis with the commercial, operational and human context in which a legal issue arises.
            </motion.p>
            <motion.p variants={fade} className="mt-4 max-w-[2000px] text-[0.92rem] font-light leading-[1.6] text-[#2A3A42]/75 sm:mt-5 sm:text-[1rem] sm:leading-[1.65]">
              We focus on relationships, continuity, responsiveness and clear communication. The objective is not simply to provide an opinion, but to help clients understand their options and move forward with an appropriate legal strategy.
            </motion.p>
          </motion.div>
        </section>

        {/* Leadership (reused) */}
        <Leadership />

        {/* Team — collective capability */}
        <section id="team" className="bg-[#2A3A42] px-5 py-10 sm:px-10 sm:py-14">
          <div className="mx-auto max-w-[1100px]">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto mb-10 max-w-[720px] text-center sm:mb-16">
              <motion.h2 variants={fade} className="font-bold leading-[1.1] tracking-[-0.02em] text-white text-[clamp(1.9rem,3.4vw,2.9rem)]">
                The NWLC team
              </motion.h2>
              <motion.p variants={fade} className="mx-auto mt-4 max-w-xl text-[0.88rem] font-normal leading-[1.55] text-[#F4F7F6]/60 sm:mt-6 sm:text-[0.95rem] sm:leading-[1.6]">
                A multidisciplinary team of 16+ lawyers, built for depth across litigation, transactions and regulatory work — not just headcount.
              </motion.p>
            </motion.div>

            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {CAPS.map((c) => (
                <motion.div
                  key={c.t}
                  variants={fade}
                  whileHover={reduce ? undefined : { scale: 1.03 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="rounded-2xl border border-black/[0.04] bg-[#F4F7F6] p-5 shadow-[0_20px_45px_-25px_rgba(0,0,0,0.25)] transition-[background-color,box-shadow] duration-300 hover:bg-[#BDD3DE] hover:shadow-[0_28px_55px_-25px_rgba(0,0,0,0.32)] sm:p-7"
                >
                  <h3 className="text-[0.98rem] font-semibold text-[#2A3A42] sm:text-[1.05rem]">{c.t}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-[#2A3A42]/65 sm:mt-2.5 sm:text-[0.9rem]">{c.d}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* Reach + tagline */}
        <section className="px-5 py-14 sm:px-10 sm:py-28">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto grid max-w-[1100px] gap-x-16 gap-y-14 sm:gap-y-16 lg:gap-y-12 lg:grid-cols-2">
            <motion.div variants={fade}>
              <motion.h2 variants={fade} className="font-bold leading-[1.1] tracking-[0.01em] text-white text-[clamp(1.9rem,3.4vw,2.9rem)]">
                Our Reach
              </motion.h2>
              <p className="mt-4 max-w-[440px] text-[0.9rem] font-light leading-[1.6] tracking-[0.005em] text-[#F4F7F6]/70 sm:mt-6 sm:text-[0.98rem] sm:leading-[1.7]">
                Patiala · Chandigarh · Mohali.
                <br />
                NWLC serves clients across India and internationally.
              </p>
            </motion.div>
            <motion.div variants={fade}>
              <motion.h2 variants={fade} className="font-bold leading-[1.1] tracking-[0.01em] text-white text-[clamp(1.9rem,3.4vw,2.9rem)]">
                Our Principle
              </motion.h2>
              <p className="mt-4 max-w-[480px] text-[0.9rem] font-light leading-[1.65] tracking-[0.005em] text-[#F4F7F6]/72 sm:mt-6 sm:text-[0.98rem] sm:leading-[1.75]">
                "Justice Beyond Boundaries" reflects a commitment to legal work that extends across geographic, commercial and legal boundaries — serving Indian clients while providing an India-side legal interface for international stakeholders.
              </p>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  )
}