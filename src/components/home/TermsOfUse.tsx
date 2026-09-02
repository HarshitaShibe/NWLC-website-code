import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const

type Section = {
  id: string
  title: string
  body: string[]
}

const SECTIONS: Section[] = [
  {
    id: 'indemnification',
    title: 'Indemnification',
    body: [
      "NWLC customers agree to protect, defend, hold harmless and indemnify NWLC, any third-party entity related to NWLC (including, without limitation, third-party vendors), and NWLC's executives, directors, officers, attorneys, managers, employees, consultants, contractors, agents, parent companies, subsidiaries and co-subsidiaries with the same parent company as NWLC, from and against any liabilities, losses, costs, judgments, damages, claims or causes of action, including, without limitation, any legal fees and expenses, arising out of or resulting from the customer's use of NWLC services.",
    ],
  },
  {
    id: 'assignment',
    title: 'Assignment',
    body: [
      'Customers may not assign or delegate their rights or obligations under these Terms of Use or other agreements for NWLC services, either in whole or in part, without the prior written consent of NWLC.',
    ],
  },
  {
    id: 'disclaimer',
    title: 'Disclaimer',
    body: [
      'The NWLC service is provided on an as-is, as-available basis without warranties of any kind, express or implied, including, but not limited to, warranties of merchantability, fitness for a particular purpose or non-infringement. NWLC disclaims any representation or warranty that the NWLC service will be error-free, secure or uninterrupted. No oral advice or written information given by NWLC, its employees, licensors or the like will create a warranty, nor may you rely on any such information or advice. NWLC and its partners and suppliers will not be liable for any cost or damage arising directly or indirectly from any transaction or use of the service.',
    ],
  },
  {
    id: 'complete-agreement',
    title: 'Complete Agreement and Exclusivity',
    body: [
      'These Terms of Use, and any other specific agreement for NWLC services, constitute the entire understanding and agreement between NWLC and its customers. Except when expressly agreed to the contrary in signed writing by an authorised representative of NWLC, these Terms of Use supersede any other written (including digitised or computerised) agreement, oral agreement and agreement by conduct. These Terms of Use and any additional specific agreement for NWLC services are between NWLC and its customers only and will not confer any rights on any third party except as otherwise expressly provided by NWLC.',
    ],
  },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }

export default function TermsOfUse() {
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
          {/* Hero */}
          <section className="relative flex min-h-[46svh] flex-col items-center justify-center overflow-hidden px-6 pb-14 pt-40 text-center sm:px-10 sm:pb-16 sm:pt-48 lg:pt-40 lg:px-20">
            <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="relative z-[1] mx-auto w-full max-w-[900px]">
              <motion.h1 variants={fade} className="font-semibold leading-[1.05] tracking-[-0.02em] text-[#2A3A42] text-[clamp(2.2rem,4.4vw,3.6rem)]">
                Terms of Use
              </motion.h1>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[560px] [text-wrap:balance] text-[clamp(0.85rem,1.6vw,0.98rem)] font-normal leading-[1.7] text-[#2A3A42]/65 lg:max-w-none lg:whitespace-nowrap">
                The terms that govern your use of North West Legal Consultants' services and website.
              </motion.p>
              <motion.span
                variants={fade}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#3F5866]/25 bg-white/70 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866] shadow-[0_8px_20px_-12px_rgba(42,58,66,0.3)]"
              >
                Last Updated: 2025
              </motion.span>
            </motion.div>
          </section>

          {/* Terms content */}
          <section className="px-6 pb-16 sm:px-10 sm:pb-24">
            <div className="mx-auto max-w-[1180px]">
              <motion.div
                variants={fade}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="rounded-[24px] border border-[#2A3A42]/10 bg-white p-7 shadow-[0_20px_45px_-28px_rgba(42,58,66,0.18)] sm:p-12"
              >
                {SECTIONS.map((s, i) => (
                  <div key={s.id} id={s.id} className={`scroll-mt-28 ${i > 0 ? 'mt-9' : ''}`}>
                    <h2 className="text-[1.1rem] font-bold leading-snug text-[#2A3A42]">{s.title}</h2>
                    {s.body.map((p, pi) => (
                      <p
                        key={pi}
                        className="mt-3 text-justify text-[0.92rem] font-medium leading-[1.75] text-[#2A3A42]/70 [hyphens:auto] sm:text-[0.95rem] lg:text-left lg:font-semibold"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </motion.div>

              <motion.p
                variants={fade}
                initial={reduce ? false : 'hidden'}
                whileInView="show"
                viewport={rv}
                className="mx-auto mt-8 text-center text-[0.85rem] text-[#2A3A42]/65"
              >
                Questions about these terms can be directed to{' '}
                <a href="mailto:legal@nwlc.in" className="font-medium text-[#3F5866] underline underline-offset-2">
                  legal@nwlc.in
                </a>
                .
              </motion.p>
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