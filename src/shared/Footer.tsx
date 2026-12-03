import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

// Pages that use the dark (International-Desk-style) footer theme —
// same list as the navbar's always-dark pages.
const DARK_FOOTER_PAGES = [
  '/international-desk',
  '/case-experience',
  '/careers',
  '/contact',
  '/discuss-your-matter',
  '/privacy-policy',
  '/terms-of-use',
]

const EASE = [0.16, 1, 0.3, 1] as const
const YOUTUBE_URL = 'https://www.youtube.com/@ashishrishi-u2v'
const LINKEDIN_URL = 'https://www.linkedin.com/in/nisha-rishi-6259a8407?utm_source=share_via&utm_content=profile&utm_medium=member_android'
const INSTAGRAM_URL = 'https://www.instagram.com/northwestlegalconsultant?igsh=MTBvNzFtYXp6ZTIxdQ==&igsi=MTBvNzFtYXp6ZTIxdQ=='
const HARSHITA_LINKEDIN_URL = 'https://www.linkedin.com/in/harshita-shibe-a53488327/'
const GREENBIT_URL = 'https://greenbitsolutions.in/'

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Contact',
    links: [
      { label: 'Patiala · Chandigarh · Mohali', href: '/contact' },
      { label: 'legal@nwlc.in', href: 'mailto:legal@nwlc.in' },
      { label: '+91 98558 18181', href: 'tel:+919855818181' },
      { label: 'Discuss Your Matter', href: '/discuss-your-matter' },
    ],
  },
  {
    heading: 'Firm',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    heading: 'Practice',
    links: [
      { label: 'Dispute Resolution & Arbitration', href: '/practice/disputes' },
      { label: 'Corporate & Commercial', href: '/practice/corporate-commercial' },
      { label: 'Property, Infrastructure & Industry', href: '/practice/property-infrastructure-industry' },
      { label: 'Banking, Finance & Capital Markets', href: '/practice/banking-finance-capital-markets' },
      { label: 'NCLT & Insolvency', href: '/practice/nclt-insolvency' },
      { label: 'Regulatory & Compliance', href: '/practice/regulatory-compliance' },
      { label: 'Intellectual Property & International', href: '/practice/intellectual-property-international' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'International Desk', href: '/international-desk' },
      { label: 'Case Experience', href: '/case-experience' },
      { label: 'Insights', href: '/insights' },
      { label: 'Media', href: '/#media' },
    ],
  },
]

const sIc = 'h-4 w-4'
const LinkedIn = () => (<svg className={sIc} viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9s-2.04 1.38-2.04 2.8V21H9z" /></svg>)
const YouTube = () => (<svg className={sIc} viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.77-1.77C19.3 5.1 12 5.1 12 5.1s-7.3 0-9.03.42A2.5 2.5 0 0 0 1.2 7.3C.8 8.8.8 12 .8 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.77 1.77c1.73.43 9.03.43 9.03.43s7.3 0 9.03-.42a2.5 2.5 0 0 0 1.77-1.77C23 15.2 23 12 23 12ZM9.75 15.02V8.98L15 12z" /></svg>)
const Instagram = () => (<svg className={sIc} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>)

const SOCIALS = [
  { label: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedIn },
  { label: 'YouTube', href: YOUTUBE_URL, Icon: YouTube },
  { label: 'Instagram', href: INSTAGRAM_URL, Icon: Instagram },
]

export default function Footer() {
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  const isDark = DARK_FOOTER_PAGES.includes(pathname)
  const wrap: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
  const item: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }

  // If the link's target page is the page we're already on, React Router
  // won't trigger a fresh navigation (location doesn't change), so any
  // hash-based scroll effect never fires. Handle that case ourselves —
  // scroll to the target section (or the top of the page if there's no
  // hash) — and let normal <Link> navigation happen for every other case.
  const handleSameLocationScroll = (e: React.MouseEvent, href: string) => {
    const [path, hash] = href.split('#')
    const targetPath = path || '/'
    if (targetPath !== pathname) return
    e.preventDefault()
    if (hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `${targetPath}#${hash}`)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.history.replaceState(null, '', targetPath)
    }
  }

  const vars: React.CSSProperties = {
    ['--f-bg' as string]: isDark ? '#2A3A42' : '#BDD3DE',
    ['--f-fg' as string]: isDark ? '#F4F7F6' : '#2A3A42',
    ['--f-fg-muted' as string]: isDark ? 'rgba(244,247,246,0.6)' : 'rgba(42,58,66,0.6)',
    ['--f-icon-bg' as string]: isDark ? 'rgba(189,211,222,0.16)' : 'rgba(42,58,66,0.1)',
    ['--f-icon-border' as string]: isDark ? 'rgba(244,247,246,0.22)' : 'rgba(42,58,66,0.18)',
    ['--f-icon-fg' as string]: isDark ? '#F4F7F6' : '#2A3A42',
    ['--f-water' as string]: isDark ? 'rgba(244,247,246,0.08)' : 'rgba(42,58,66,0.15)',
    ['--f-strip-bg' as string]: isDark ? '#E1EBF0' : '#2A3A42',
    ['--f-strip-fg' as string]: isDark ? '#2A3A42' : '#F4F7F6',
  }

  return (
    <footer style={{ ...vars, backgroundColor: 'var(--f-bg)' }} className="nwlc-footer overflow-hidden px-10 pt-10 sm:px-10 sm:pt-12">
      <style>{`
        .nwlc-footer, .nwlc-footer * { -webkit-tap-highlight-color: transparent; }
        .nwlc-footer { max-width: 100%; }
        .nwlc-footer a, .nwlc-footer button {
          -webkit-tap-highlight-color: transparent;
        }
        .nwlc-footer a:focus-visible, .nwlc-footer button:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: 3px;
          border-radius: 4px;
        }
        .nwlc-footer .footer-social-icon {
          -webkit-backdrop-filter: blur(12px);
        }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .nwlc-footer .footer-social-icon { background-color: var(--f-icon-bg); }
        }
        .nwlc-footer .footer-strip {
          padding-bottom: max(0.875rem, env(safe-area-inset-bottom)) !important;
        }
        @media (max-width: 380px) {
          .nwlc-footer { padding-left: 24px; padding-right: 24px; }
        }
      `}</style>
      <div className="mx-auto max-w-[1600px]">
        <motion.div
          variants={wrap}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_1.1fr_0.85fr_1.4fr_0.95fr]"
        >
          {/* Logo + socials */}
          <motion.div variants={item}>
            <Link
              to="/#top"
              aria-label="North West Legal Consultants — home"
              className="inline-flex"
              onClick={(e) => handleSameLocationScroll(e, '/#top')}
            >
              <img src="/logo_nwlc.png" alt="North West Legal Consultants" className="h-24 w-auto sm:h-28" loading="lazy" decoding="async" fetchPriority="low" />
            </Link>
            <div className="mt-4 flex items-center gap-2.5">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="footer-social-icon flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-opacity duration-300 hover:opacity-80"
                  style={{ backgroundColor: 'var(--f-icon-bg)', color: 'var(--f-icon-fg)', border: '1px solid var(--f-icon-border)' }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </motion.div>

          {COLUMNS.map((col) => (
            <motion.div key={col.heading} variants={item}>
              <p className="text-[0.85rem] font-bold tracking-[-0.005em]" style={{ color: 'var(--f-fg)' }}>{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => {
                  const isExternal = l.href.startsWith('mailto:') || l.href.startsWith('tel:')
                  return (
                    <li key={l.label}>
                      {isExternal ? (
                        <a href={l.href} className="block text-[0.8rem] leading-snug transition-opacity duration-300 hover:opacity-70 [overflow-wrap:anywhere]" style={{ color: 'var(--f-fg)' }}>
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          to={l.href}
                          onClick={(e) => handleSameLocationScroll(e, l.href)}
                          className="block text-[0.8rem] leading-snug transition-opacity duration-300 hover:opacity-70 [overflow-wrap:anywhere]"
                          style={{ color: 'var(--f-fg)' }}
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Site credit — split row: Website by + logo left, Designed & Developed right */}
        <div className="mb-5 mt-2 flex flex-col items-center justify-between gap-3 pb-2 sm:mt-3 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:justify-start">
            <span className="text-[0.9rem] font-medium" style={{ color: 'var(--f-fg)' }}>Website by</span>
            <a href={GREENBIT_URL} target="_blank" rel="noreferrer" aria-label="Greenbit Solutions" className="inline-flex transition-opacity duration-300 hover:opacity-80">
              <img src={isDark ? '/logo_lighter.png' : '/logo.png'} alt="Greenbit Solutions" className="h-32 w-auto max-w-[60vw] object-contain sm:h-36 md:h-44" loading="lazy" decoding="async" fetchPriority="low" />
            </a>
          </div>
          <span className="text-[0.9rem] font-medium" style={{ color: 'var(--f-fg)' }}>
            Designed &amp; Developed by{' '}
            <a href={HARSHITA_LINKEDIN_URL} target="_blank" rel="noreferrer" className="font-semibold underline-offset-2 hover:underline">
              Harshita
            </a>
          </span>
        </div>
      </div>

      {/* Copyright strip — full-bleed band, own background, Greenbit-style */}
      <div className="mt-0.5 -mx-10" style={{ backgroundColor: 'var(--f-strip-bg)' }}>
        <p className="footer-strip px-6 py-3.5 text-center text-[0.8rem] sm:px-10" style={{ color: 'var(--f-strip-fg)' }}>
          <span className="block sm:inline">{new Date().getFullYear()} &copy; North West Legal Consultants.</span>
          <span className="mt-1 block sm:mt-0 sm:inline">
            {' '}All rights reserved. <Link to="/privacy-policy" className="underline-offset-2 hover:underline">Privacy Policy</Link> | <Link to="/terms-of-use" className="underline-offset-2 hover:underline">Terms</Link>
          </span>
        </p>
      </div>
    </footer>
  )
}