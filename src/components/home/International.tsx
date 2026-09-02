import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'
import { Typewriter } from '../ui/Typewriter'
import { Dithering } from '@paper-design/shaders-react'

const MotionLink = motion(Link)

const EASE = [0.16, 1, 0.3, 1] as const

const CAPS = [
  { t: 'International Businesses', d: 'Legal support for businesses entering, operating in or dealing with counterparties in India. We assist with India-specific commercial, regulatory and dispute-related requirements while keeping the wider business context in view.' },
  { t: 'International Law Firms', d: 'Local legal support for overseas counsel handling matters involving Indian law, parties, courts, tribunals or assets. Our team can assist with research, procedural requirements, coordination and representation in India.' },
  { t: 'India Local Counsel', d: 'A dedicated India-side interface for international clients and counsel requiring assistance with local proceedings, documentation, regulatory requirements or coordination with Indian stakeholders.' },
  { t: 'Cross-Border Recovery', d: 'Assistance with recovery matters involving Indian parties or assets, including evaluation of available legal avenues, proceedings and coordination required for enforcement within India.' },
  { t: 'Regulatory / FEMA', d: "Guidance on India's regulatory and foreign-exchange framework, including FEMA and relevant RBI requirements, for international transactions and business activities involving India." },
  { t: 'Indian Disputes', d: 'Representation and legal assistance in civil and commercial disputes, litigation and arbitration involving Indian companies, institutions, counterparties or assets.' },
]

const STEPS = [
  { n: '01', t: 'Understand', d: 'We assess the matter, its commercial context and the India-specific legal or procedural issues involved.' },
  { n: '02', t: 'Advise', d: 'We identify the relevant Indian legal framework and outline the practical options and requirements.' },
  { n: '03', t: 'Coordinate', d: 'We work with international clients, overseas counsel and relevant stakeholders to keep the India-side process aligned.' },
  { n: '04', t: 'Execute', d: 'We assist with the required legal, procedural, regulatory and representational work within India.' },
]

const WHY = [
  { t: 'India-Focused Execution', d: 'Practical capability for matters requiring legal action, representation or coordination within India.' },
  { t: 'Multidisciplinary Experience', d: 'Experience spanning litigation, arbitration, corporate advisory, regulatory matters and recovery proceedings.' },
  { t: 'International Coordination', d: 'A local legal interface designed to work effectively alongside overseas counsel and international stakeholders.' },
  { t: 'Practical Approach', d: 'Advice shaped around the legal requirements and real-world demands of executing a matter in India.' },
  { t: 'Clear Communication', d: 'Structured updates and communication that keep clients and counsel informed throughout the engagement.' },
  { t: 'Compliance Awareness', d: "Familiarity with India's regulatory and foreign-exchange framework, including FEMA and RBI-linked requirements." },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }

export default function InternationalDesk() {
  const reduce = useReducedMotion()
  const rv = { once: true, margin: '-80px' } as const

  return (
    <>
      <Navbar />

      <main
        className="relative text-[#2A3A42]"
        style={{
          backgroundColor: '#DCE8ED',
          backgroundImage:
            'linear-gradient(rgba(42,58,66,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(42,58,66,.07) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(220,232,237,0) 10%, rgba(189,211,222,.5) 70%, rgba(189,211,222,.9) 100%)',
          }}
        />

        <div className="relative z-[1]">
        {/* Hero — unchanged */}
        <section id="international" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-32 text-center sm:px-10 sm:pb-20 sm:pt-40 lg:px-20">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="relative z-[1] mx-auto w-full max-w-[980px]">
            <motion.h1 variants={fade} className="font-bold leading-[0.98] tracking-[-0.06em] text-[#2A3A42]">
              <span className="block whitespace-nowrap text-[clamp(1.45rem,6.9vw,2.5rem)] sm:text-[clamp(1.8rem,4.5vw,3rem)] lg:text-[clamp(2.3rem,5.4vw,4.4rem)]">
                India Legal Capability
              </span>
              <span className="mt-3 block whitespace-nowrap text-[#3F5866] text-[clamp(1.35rem,6.4vw,2.3rem)] sm:text-[clamp(1.6rem,4vw,2.8rem)] lg:text-[clamp(2.3rem,5.4vw,4.4rem)] lg:min-w-[9ch]">
                <Typewriter
                  words={['for Cross-Border Matters', 'for Global Businesses', 'for Overseas Counsel', 'Across Jurisdictions']}
                  speed={90}
                  delayBetweenWords={1800}
                />
              </span>
            </motion.h1>
            <motion.p variants={fade} className="mx-auto mt-8 max-w-[760px] text-[0.8rem] font-normal leading-[1.65] text-[#2A3A42]/70 sm:mt-10 sm:text-[0.9rem] sm:leading-[1.7] lg:mt-12 lg:text-[clamp(0.98rem,1.1vw,1.08rem)] lg:leading-[1.8]">
              North West Legal Consultants' International Desk supports international businesses, overseas law firms and cross-border stakeholders navigating legal matters connected with India.
            </motion.p>
            <motion.div variants={fade} className="mt-12 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex h-[52px] items-center gap-2 rounded-full bg-[#2A3A42] px-8 text-[0.9rem] font-semibold tracking-[0.01em] text-white transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#3F5866]"
              >
                Connect With Us
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Our International Capabilities */}
        <section className="px-6 py-14 sm:px-10 sm:py-20">
          <div className="mx-auto max-w-[1140px]">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto mb-14 max-w-[720px] text-center sm:mb-16">
              <motion.h2 variants={fade} className="font-bold leading-[1.15] tracking-[-0.02em] text-[#2A3A42] text-[clamp(1.9rem,3.4vw,2.9rem)]">
                Our International Capabilities
              </motion.h2>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[720px] text-[0.98rem] font-light leading-[1.7] text-[#2A3A42]/65 [text-wrap:balance]">
                India-side legal support across the areas most relevant to international businesses, overseas counsel and cross-border stakeholders dealing with India.
              </motion.p>
            </motion.div>

            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CAPS.map((c) => (
                <motion.div
                  key={c.t}
                  variants={fade}
                  whileHover={reduce ? undefined : { y: -6 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="group flex flex-col rounded-[20px] border border-[#2A3A42]/10 bg-white p-7 shadow-[0_20px_45px_-28px_rgba(42,58,66,0.18)] transition-shadow duration-300 hover:shadow-[0_32px_60px_-28px_rgba(42,58,66,0.28)]"
                >
                  <h3 className="text-[1.08rem] font-semibold leading-snug text-[#2A3A42]">{c.t}</h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[#2A3A42]/65">{c.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* From India-Side Advice to Execution — process */}
        <section className="px-6 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1140px]">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto mb-14 max-w-[760px] text-center sm:mb-16">
              <motion.h2 variants={fade} className="font-bold leading-[1.15] tracking-[-0.02em] text-[#2A3A42] text-[clamp(1.9rem,3.4vw,2.9rem)]">
                From India-Side Advice to Execution
              </motion.h2>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[720px] text-[0.98rem] font-light leading-[1.7] text-[#2A3A42]/65 [text-wrap:balance]">
                Every cross-border matter carries its own legal and commercial context — we work to understand that first, then determine and act on what is required within India.
              </motion.p>
            </motion.div>

            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((s) => (
                <motion.div key={s.n} variants={fade} className="rounded-[20px] border border-[#2A3A42]/8 bg-white/70 p-7">
                  <span className="text-[2.1rem] font-bold leading-none tracking-[-0.02em] text-[#3F5866]/30">{s.n}</span>
                  <h3 className="mt-4 text-[1.1rem] font-semibold text-[#2A3A42]">{s.t}</h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#2A3A42]/62">{s.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why NWLC */}
        <section className="px-6 py-16 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1140px]">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto mb-14 max-w-[720px] text-center sm:mb-16">
              <motion.h2 variants={fade} className="font-bold leading-[1.15] tracking-[-0.02em] text-[#2A3A42] text-[clamp(1.9rem,3.4vw,2.9rem)]">
                Why NWLC
              </motion.h2>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[720px] text-[0.98rem] font-light leading-[1.7] text-[#2A3A42]/65 [text-wrap:balance]">
                The practical strengths that make NWLC a dependable India-side partner for international businesses, overseas law firms and cross-border stakeholders.
              </motion.p>
            </motion.div>

            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((w) => (
                <motion.div key={w.t} variants={fade} className="rounded-[20px] border border-[#2A3A42]/8 bg-white/70 p-6">
                  <h3 className="text-[1.02rem] font-semibold text-[#2A3A42]">{w.t}</h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#2A3A42]/62">{w.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Closing CTA — dithering shader card */}
        <section className="px-4 py-16 sm:px-10 sm:py-24">
          <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[32px] bg-[#2A3A42] px-7 py-20 text-center shadow-[0_50px_110px_-50px_rgba(42,58,66,0.55)] sm:rounded-[44px] sm:px-14 sm:py-28">
            {/* Dithering shader texture — same component used in ConnectWithUs.tsx */}
            <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: 0.1 }}>
              <Dithering
                colorBack="#2A3A42"
                colorFront="#BDD3DE"
                shape="simplex"
                type="4x4"
                size={6}
                speed={0.3}
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#1F2C33]/50" />

            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="relative z-10 mx-auto max-w-[980px]">
              <motion.h2 variants={fade} className="font-bold leading-[1.15] tracking-[-0.02em] text-white text-[clamp(1.9rem,3.4vw,2.9rem)]">
                India-Side Capability for Cross-Border Matters
              </motion.h2>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[720px] text-[0.98rem] font-light leading-[1.7] text-[#F4F7F6]/70 [text-wrap:balance]">
                Whether you are an international business, overseas law firm or cross-border stakeholder, NWLC assists with legal matters requiring knowledge, coordination or action within India.
              </motion.p>
              <MotionLink
                variants={fade}
                to="/contact"
                className="mt-9 inline-flex min-h-[46px] w-full max-w-[300px] items-center justify-center whitespace-normal rounded-full bg-[#BDD3DE] px-6 py-3 text-center text-[0.76rem] font-semibold leading-snug tracking-[0.01em] text-[#2A3A42] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white sm:h-[52px] sm:w-auto sm:max-w-none sm:px-8 sm:py-0 sm:text-[0.9rem] sm:leading-normal sm:whitespace-nowrap"
              >
                Discuss Your India-Related Requirement
              </MotionLink>
            </motion.div>
          </div>
        </section>
        </div>
      </main>

      <div className="relative z-[1]">
        <Footer />
      </div>
    </>
  )
}