import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'
import DepthText from '../ui/DepthText'

const MotionLink = motion(Link)

const EASE = [0.16, 1, 0.3, 1] as const
const CAREERS_EMAIL = 'legal@nwlc.in'

const CULTURE = [
  { tag: 'Practice', t: 'Learn Through Practice', d: 'Gain practical exposure to legal research, drafting, case preparation, proceedings and day-to-day legal work.' },
  { tag: 'Ownership', t: 'Take Ownership', d: 'We encourage individuals to take responsibility for their work, develop independent judgment and contribute beyond assigned tasks.' },
  { tag: 'Collaboration', t: 'Work Alongside Experienced Professionals', d: 'Learn through collaboration with lawyers and professionals working across different areas of legal practice.' },
  { tag: 'Growth', t: 'Keep Growing', d: 'Build your legal understanding through continuous exposure to new matters, perspectives and challenges.' },
]

const OPPORTUNITIES = [
  { t: 'Internships', d: 'For law students seeking practical exposure to legal research, drafting, case preparation and ongoing matters.', cta: 'Apply for an Internship' },
  { t: 'Legal Professionals', d: 'For lawyers and legal professionals looking to develop their practice and contribute to a multidisciplinary legal environment.', cta: 'Explore Opportunities' },
  { t: 'Expression of Interest', d: "Don't see a suitable opening? You can still share your profile with us for consideration as relevant opportunities arise.", cta: 'Submit Your CV' },
]

const TRAITS = [
  { n: '01', t: 'Legal Curiosity', d: 'A genuine interest in understanding legal issues deeply, asking thoughtful questions and looking beyond the obvious.' },
  { n: '02', t: 'Integrity', d: 'A strong commitment to professional standards, ethical conduct and maintaining trust in every aspect of legal work.' },
  { n: '03', t: 'Initiative', d: 'The confidence to take ownership of responsibilities, approach challenges independently and contribute beyond expectations.' },
  { n: '04', t: 'Attention to Detail', d: 'A careful and precise approach to research, drafting and analysis, with attention to the details that matter.' },
  { n: '05', t: 'Sound Judgment', d: 'The ability to assess complex legal and practical considerations clearly and approach each matter with sound judgment.' },
  { n: '06', t: 'Commitment to Growth', d: 'A willingness to learn continuously, adapt to new challenges and develop stronger legal and professional capabilities.' },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }
const H2 = 'font-bold leading-[1.15] tracking-[-0.02em] text-[#2A3A42] text-[1.55rem] sm:text-[2rem] lg:text-[clamp(1.9rem,3.4vw,2.9rem)] lg:leading-[1.12]'
const CTA = 'inline-flex h-[50px] items-center rounded-full bg-[#2A3A42] px-7 text-[0.88rem] font-semibold tracking-[0.01em] text-[#F4F7F6] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#3F5866]'

export default function Careers() {
  const reduce = useReducedMotion()
  const rv = { once: true, margin: '-80px' } as const

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body { overflow-x: hidden; max-width: 100%; }
      `}</style>
      <Navbar />

      <main
        className="overflow-x-hidden bg-[#BDD3DE] text-[#2A3A42]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='42' height='42'%3E%3Crect x='19' y='19' width='4' height='4' fill='rgba(42,58,66,0.08)' transform='rotate(45 21 21)'/%3E%3C/svg%3E\")",
          backgroundSize: '42px 42px',
          maxWidth: '100vw',
        }}
      >
        {/* Hero */}
        <section id="careers" className="flex min-h-svh flex-col items-center justify-center overflow-x-hidden px-6 pb-16 pt-28 text-center sm:px-10 sm:pt-32 lg:px-20">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto flex max-w-[1180px] flex-col items-center">
            <motion.div variants={fade} className="flex w-full max-w-full flex-col items-center overflow-hidden">
              <DepthText
                text="Build Your Legal Career"
                layers={9}
                depth={0.7}
                faceColor="#2A3A42"
                depthColor="#0F171B"
                tilt={1.5}
                pointerTracking
                smoothing={0.14}
                perspective={2000}
                autoOrbit
                orbitSpeed={0.08}
                fontSize="clamp(1.8rem, 7vw, 3.9rem)"
                fontWeight={800}
                tracking="0em"
                shadow={false}
              />
              <DepthText
                text="With Purpose."
                layers={9}
                depth={0.7}
                faceColor="#2A3A42"
                depthColor="#0F171B"
                tilt={1.5}
                pointerTracking
                smoothing={0.14}
                perspective={2000}
                autoOrbit
                orbitSpeed={0.08}
                fontSize="clamp(1.8rem, 7vw, 3.9rem)"
                fontWeight={800}
                tracking="0em"
                shadow={false}
                className="mt-1"
              />
            </motion.div>
            <motion.p variants={fade} className="mt-5 max-w-[760px] text-[0.82rem] font-light leading-[1.5] text-[#2A3A42]/90 sm:mt-7 sm:text-[0.88rem] sm:leading-[1.6] lg:text-[1rem] lg:leading-[1.7]">
              At North West Legal Consultants, we value people who bring curiosity, integrity and a willingness to take ownership of their work. Our team works across diverse legal and commercial matters, offering opportunities to learn through practical exposure, contribute to meaningful work and develop a strong foundation for a long-term legal career.
            </motion.p>
            <motion.a variants={fade} href="#opportunities" className={`mt-7 sm:mt-9 ${CTA}`}>View Opportunities</motion.a>
          </motion.div>
        </section>

        {/* Culture — A Place to Learn */}
        <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <motion.h2 variants={fade} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className={`mb-10 text-center sm:mb-20 ${H2}`}>
              A Place to Learn. A Place to Contribute.
            </motion.h2>
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }}>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
                <motion.div
                  variants={fade}
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="min-h-[190px] overflow-hidden rounded-[18px] bg-[#F4F7F6] p-6 shadow-[0_16px_36px_-26px_rgba(42,58,66,0.25)] sm:mt-32 sm:h-[225px] sm:p-7"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866]">{CULTURE[0].tag}</span>
                  <h3 className="mt-2.5 text-[1.05rem] font-semibold leading-snug text-[#2A3A42]">{CULTURE[0].t}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#2A3A42]/65">{CULTURE[0].d}</p>
                </motion.div>

                <motion.div
                  variants={fade}
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="min-h-[190px] overflow-hidden rounded-[18px] bg-[#F4F7F6] p-6 shadow-[0_16px_36px_-26px_rgba(42,58,66,0.25)] sm:-mt-6 sm:h-[225px] sm:p-7"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866]">{CULTURE[1].tag}</span>
                  <h3 className="mt-2.5 text-[1.05rem] font-semibold leading-snug text-[#2A3A42]">{CULTURE[1].t}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#2A3A42]/65">{CULTURE[1].d}</p>
                </motion.div>

                <motion.div
                  variants={fade}
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="min-h-[190px] overflow-hidden rounded-[18px] bg-[#F4F7F6] p-6 shadow-[0_16px_36px_-26px_rgba(42,58,66,0.25)] sm:mt-32 sm:h-[225px] sm:p-7"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866]">{CULTURE[2].tag}</span>
                  <h3 className="mt-2.5 text-[1.05rem] font-semibold leading-snug text-[#2A3A42]">{CULTURE[2].t}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#2A3A42]/65">{CULTURE[2].d}</p>
                </motion.div>
              </div>

              <div className="mt-6 flex justify-center sm:-mt-16">
                <motion.div
                  variants={fade}
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="min-h-[190px] overflow-hidden w-full rounded-[18px] bg-[#F4F7F6] p-6 shadow-[0_16px_36px_-26px_rgba(42,58,66,0.25)] sm:h-[225px] sm:w-[calc(33.333%-8px)] sm:p-7"
                >
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866]">{CULTURE[3].tag}</span>
                  <h3 className="mt-2.5 text-[1.05rem] font-semibold leading-snug text-[#2A3A42]">{CULTURE[3].t}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#2A3A42]/65">{CULTURE[3].d}</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Opportunities */}
        <section id="opportunities" className="px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <motion.h2 variants={fade} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className={`mb-8 sm:mb-14 ${H2}`}>
              Find Your Opportunity
            </motion.h2>
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {OPPORTUNITIES.map((o) => (
                <motion.div key={o.t} variants={fade} className="flex flex-col rounded-[20px] border border-[#2A3A42]/10 bg-white p-7 shadow-[0_20px_45px_-30px_rgba(42,58,66,0.18)]">
                  <h3 className="text-[1.15rem] font-semibold leading-snug text-[#2A3A42]">{o.t}</h3>
                  <p className="mt-3 flex-1 text-[0.9rem] leading-relaxed text-[#2A3A42]/65">{o.d}</p>
                  <Link
                    to="/contact"
                    className="group mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#2A3A42]/25 px-5 py-2 text-[0.82rem] font-medium text-[#2A3A42] transition-colors duration-300 hover:border-[#2A3A42] hover:bg-[#2A3A42] hover:text-white"
                  >
                    {o.cta}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Who We Welcome */}
        <section className="px-6 py-16 sm:px-10 sm:py-20 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mb-8 max-w-[760px] sm:mb-14">
              <motion.h2 variants={fade} className={H2}>Who We Welcome</motion.h2>
              <motion.p variants={fade} className="mt-4 text-[0.82rem] font-light leading-[1.5] text-[#2A3A42]/70 sm:mt-5 sm:text-[0.88rem] sm:leading-[1.6] lg:text-[1rem] lg:leading-[1.7]">
                We value individuals who bring the following to their work:
              </motion.p>
            </motion.div>
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={{ once: true, margin: '-60px' }} className="grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
              {TRAITS.map((t) => (
                <motion.div key={t.t} variants={fade}>
                  <h3 className="text-[1.35rem] font-semibold text-[#2A3A42]">{t.t}</h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#2A3A42]/78">{t.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Closing CTA — dark navy band */}
        <section className="px-4 py-16 sm:px-10 sm:py-24">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="mx-auto max-w-[1020px] rounded-[36px] bg-[#2A3A42] px-8 py-16 text-center sm:rounded-[40px] sm:px-14 sm:py-20">
            <motion.h2 variants={fade} className="mx-auto max-w-[700px] font-bold leading-[1.15] tracking-[-0.02em] text-[#F4F7F6] text-[1.65rem] sm:text-[2.1rem] lg:text-[clamp(2rem,3.4vw,2.75rem)] lg:leading-[1.12]">Begin Your Journey With NWLC</motion.h2>
            <motion.p variants={fade} className="mx-auto mt-5 max-w-[600px] text-[0.85rem] font-light leading-[1.55] text-[#F4F7F6]/72 [text-wrap:balance] sm:text-[0.92rem] sm:leading-[1.6] lg:text-[1rem] lg:leading-[1.7]">
              If you are looking for an opportunity to learn, contribute and grow through meaningful legal work, we would be glad to hear from you.
            </motion.p>
            <MotionLink
              variants={fade}
              to="/contact"
              className="mt-9 inline-flex h-[50px] items-center rounded-full bg-[#BDD3DE] px-7 text-[0.88rem] font-semibold tracking-[0.01em] text-[#2A3A42] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#F4F7F6]"
            >
              Submit Your CV
            </MotionLink>
            <motion.p variants={fade} className="mt-6 text-[0.85rem] text-[#F4F7F6]/60">
              Email:{' '}
              <a href={`mailto:${CAREERS_EMAIL}`} className="font-medium text-[#F4F7F6] underline-offset-2 hover:underline">{CAREERS_EMAIL}</a>
            </motion.p>
          </motion.div>
        </section>
      </main>

      <Footer />
    </>
  )
}