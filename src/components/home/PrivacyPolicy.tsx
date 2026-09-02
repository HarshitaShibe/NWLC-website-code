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
    id: 'information-gathered',
    title: 'Information Gathered by Email and Other Customer Communication',
    body: [
      'NWLC may collect and retain information received from customers and prospective customers via emails and other means of communication with NWLC. NWLC may also collect and maintain information provided to NWLC by customers during customer service and/or technical support incidents.',
    ],
  },
  {
    id: 'information-distribution',
    title: 'Information Distribution',
    body: [
      "Any customer information collected by NWLC will not be divulged to any unrelated third party. NWLC may share a customer's or prospective customer's information with NWLC's partners and vendors in connection with NWLC's normal course of business. It is NWLC's policy to protect a customer's financial information by using reasonable, commercially available methods. However, NWLC may share customer information as described below.",
    ],
  },
  {
    id: 'email-policy',
    title: 'Our Email Policy',
    body: [
      'You can always opt out of receiving further email correspondence from us or our affiliates. We will not sell, rent or trade your email address to any unaffiliated third party without your permission. You understand that email is not considered a secure form of communication. Generally, any information you disclose in an email may be viewed by third parties while such information is en route to us. As such, please take care in what you disclose in any email you send to us.',
    ],
  },
  {
    id: 'payment-sources',
    title: 'Payment Sources',
    body: [
      'You may be required to provide a credit card, bank details or other sources to purchase our services or related products. We use third-party payment gateway services and have no control over these services. We use commercially reasonable efforts to ensure that your payment source information is kept strictly confidential by using only third-party payment gateway services that use industry-standard encryption technology to protect your payment source information from unauthorised use. However, you understand and agree that we are in no way responsible for any misuse of your payment source information.',
    ],
  },
  {
    id: 'whois',
    title: 'WHOIS Information',
    body: [
      'We are required by the Internet Corporation for Assigned Names and Numbers ("ICANN") to collect information about you during the domain name registration process. This information includes your full name, mailing address, phone number, email address and, where provided, your facsimile number. ICANN requires all registrars to make this information — together with the creation and expiration dates of your domain name registration and the name server information associated with your domain name — available to the public via an interactive web page and a "port 43" WHOIS service. For the purposes of this notice, we refer to this information as your "WHOIS Information." Please note that we may not be able to control how members of the public use the WHOIS Information.',
    ],
  },
  {
    id: 'advertisers',
    title: 'Advertisers',
    body: [
      'We will share aggregated demographic information with our partners and advertisers. This is not linked to any personal information that can identify any individual person.',
    ],
  },
  {
    id: 'agents',
    title: 'Agents',
    body: [
      'We engage other companies and individuals to perform functions on our behalf. Examples include processing payments, providing marketing assistance, providing customer services, sending postal mail and email to you, removing repetitive information from customer lists and analysing data. These parties have access to personal information needed to perform their functions. These companies do not retain, share, store or use personally identifiable information that you provide to NWLC for any secondary purposes.',
    ],
  },
  {
    id: 'business-transfer',
    title: 'Business Transfer',
    body: [
      'As we continue to develop our business, we might sell or buy businesses or their assets. In such transactions, customer information is generally one of the transferred business assets. Similarly, if NWLC, or substantially all of its assets, were ever to be acquired, customer information would be one of the transferred assets.',
    ],
  },
  {
    id: 'compliance',
    title: 'Compliance',
    body: [
      'We release account and other personal information when we believe release is appropriate to comply with law, to enforce or apply our services agreement and other agreements, or to protect the rights, property or safety of NWLC, our users or others. This includes exchanging information with other companies and organisations for fraud protection and credit-risk reduction.',
    ],
  },
  {
    id: 'partners',
    title: 'Partners',
    body: [
      'We partner with other parties to provide specific services. When a user signs up for these services, we will share names or other contact information that is necessary for the third party to provide those services.',
    ],
  },
  {
    id: 'service-providers',
    title: 'Service Providers',
    body: [
      'We engage other companies and individuals to perform enhanced services on our behalf — for example, providers of electronic mail services, or providers we engage on your behalf to contact directories and search engines in connection with certain of our services. Many of our service providers have access to personal information needed to perform their services. These parties are not permitted to use personally identifiable information except for the purpose of providing those services.',
    ],
  },
  {
    id: 'modification',
    title: 'Modification of This Policy',
    body: [
      'NWLC may modify this Privacy Policy at any time by placing a revised copy of the Privacy Policy on its website.',
    ],
  },
]

const fade: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } }

export default function PrivacyPolicy() {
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
                Privacy Policy
              </motion.h1>
              <motion.p variants={fade} className="mx-auto mt-5 max-w-[560px] [text-wrap:balance] text-[clamp(0.85rem,1.6vw,0.98rem)] font-normal leading-[1.7] text-[#2A3A42]/65 lg:max-w-none lg:whitespace-nowrap">
                How North West Legal Consultants collects, uses and protects the information shared with us.
              </motion.p>
              <motion.span
                variants={fade}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#3F5866]/25 bg-white/70 px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#3F5866] shadow-[0_8px_20px_-12px_rgba(42,58,66,0.3)]"
              >
                Last Updated: 2025
              </motion.span>
            </motion.div>
          </section>

          {/* Policy content */}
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
                Questions about this policy can be directed to{' '}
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