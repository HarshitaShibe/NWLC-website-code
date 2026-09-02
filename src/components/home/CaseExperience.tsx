import { motion, useReducedMotion, type Variants } from 'framer-motion'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const EASE = [0.16, 1, 0.3, 1] as const

const MATTERS = [
  { t: 'Commercial Disputes', d: 'Legal representation and strategic assistance in commercial and business disputes involving contractual, financial and other commercial issues.' },
  { t: 'Debt Recovery & Financial Disputes', d: 'Assistance in recovery matters and financial disputes, including proceedings involving outstanding claims, commercial obligations and creditor interests.' },
  { t: 'NCLT / Insolvency', d: 'Legal support in matters involving corporate insolvency, restructuring and proceedings before the National Company Law Tribunal and related forums.' },
  { t: 'Arbitration', d: 'Representation and assistance in arbitration matters arising from commercial and contractual disputes.' },
  { t: 'Banking & Finance', d: 'Legal assistance concerning banking, lending, financial obligations and disputes involving financial institutions and commercial parties.' },
  { t: 'Corporate / Commercial', d: 'Advisory and legal support on corporate and commercial matters, transactions, documentation and business relationships.' },
  { t: 'Regulatory / FEMA', d: 'Assistance with regulatory matters involving applicable Indian frameworks, including foreign-exchange and related compliance considerations.' },
  { t: 'Real Estate', d: 'Legal assistance concerning property and real-estate matters, including due diligence, documentation, disputes and related proceedings.' },
  { t: 'Employment', d: 'Legal support in employment and workplace-related matters involving employers, employees and organisational requirements.' },
  { t: 'Intellectual Property', d: 'Assistance with intellectual property matters, including protection, filing, enforcement and disputes concerning intellectual property rights.' },
  { t: 'Criminal Litigation', d: 'Representation and legal assistance in criminal proceedings and related litigation before appropriate Indian forums.' },
  { t: 'International / Cross-Border', d: 'India-side legal assistance for international businesses, overseas counsel and stakeholders dealing with Indian parties, assets, proceedings or jurisdictions.' },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }

export default function CaseExperience() {
  const reduce = useReducedMotion()
  const rv = { once: true, margin: '-80px' } as const

  return (
    <>
      <Navbar />

      <main
        className="relative text-[#2A3A42]"
        style={{
          backgroundColor: '#C8DCE3',
          backgroundImage: 'radial-gradient(rgba(42,58,66,.16) 1px, transparent 1.5px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(200,220,227,0) 10%, rgba(174,200,212,.5) 70%, rgba(174,200,212,.9) 100%)',
          }}
        />

        <div className="relative z-[1]">
        {/* Hero — plain ice-blue background, no waves/gradient */}
        <section id="cases" className="relative flex flex-col justify-center px-5 pb-10 pt-44 sm:px-10 sm:pb-16 sm:pt-44 lg:px-20">
          <motion.div variants={group} initial={reduce ? false : 'hidden'} whileInView="show" viewport={rv} className="relative mx-auto w-full max-w-[1180px]">
            <motion.h1 variants={fade} className="font-bold leading-[1.08] tracking-[-0.02em] text-[#2A3A42] text-[clamp(1.9rem,8vw,3.8rem)]">
              Breadth of Matters.
            </motion.h1>
            <motion.p variants={fade} className="[text-wrap:balance] mt-5 max-w-[320px] text-[0.92rem] font-normal leading-[1.65] text-[#2A3A42]/70 sm:mt-7 sm:max-w-[720px] sm:text-[1rem] sm:leading-[1.7]">
              NWLC's work spans commercial disputes, transactions, regulatory matters and proceedings — for individuals, businesses, financial institutions and cross-border stakeholders, subject to applicable confidentiality and professional obligations.
            </motion.p>
          </motion.div>
        </section>

        {/* Matters — editorial numbered index, 3 × 4 */}
        <section className="px-5 pb-16 sm:px-10 sm:pb-32 lg:px-20">
          <div className="mx-auto max-w-[1180px]">
            <motion.div
              variants={group}
              initial={reduce ? false : 'hidden'}
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-11 lg:grid-cols-3"
            >
              {MATTERS.map((m, i) => (
                <motion.div key={m.t} variants={fade} className="group rounded-2xl border border-[#2A3A42]/10 bg-white/70 p-5 transition-colors duration-300 hover:border-[#3F5866]/40 hover:bg-white/90 sm:rounded-2xl sm:p-6">
                  <span className="text-[0.75rem] font-semibold tabular-nums tracking-[0.05em] text-[#3F5866]/60 transition-colors duration-300 group-hover:text-[#3F5866] sm:text-[0.78rem]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-[1rem] font-bold leading-snug text-[#2A3A42] sm:mt-3.5 sm:text-[1.05rem]">{m.t}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-[#2A3A42]/60 sm:mt-2.5 sm:text-[0.875rem]">{m.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        </div>
      </main>

      <Footer />
    </>
  )
}