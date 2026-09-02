import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion'

/**
 * NWLC — Greenbit-style floating navbar.
 *   big logo left · centered frosted pill (8 tabs, each with a dropdown) · CTA right
 * Practice Areas = wide mega-menu; other tabs = compact dropdowns; Media/Careers = plain.
 * Glass morphs dark→light on scroll. Self-contained; uses /logo_nwlc.png.
 */

const PJS = '"Plus Jakarta Sans", system-ui, sans-serif'
const EASE = [0.16, 1, 0.3, 1] as const
const SCROLL_FLIP_VH = 0.85

const LINKEDIN_URL = 'https://www.linkedin.com/in/nisha-rishi-6259a8407?utm_source=share_via&utm_content=profile&utm_medium=member_android'
const YOUTUBE_URL = 'https://www.youtube.com/@ashishrishi-u2v'
const INSTAGRAM_URL = 'https://www.instagram.com/northwestlegalconsultant?igsh=MTBvNzFtYXp6ZTIxdQ==&igsi=MTBvNzFtYXp6ZTIxdQ=='

const sIc = 'h-5 w-5'
const LinkedInIcon = () => (<svg className={sIc} viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9s-2.04 1.38-2.04 2.8V21H9z" /></svg>)
const YouTubeIcon = () => (<svg className={sIc} viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.77-1.77C19.3 5.1 12 5.1 12 5.1s-7.3 0-9.03.42A2.5 2.5 0 0 0 1.2 7.3C.8 8.8.8 12 .8 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.77 1.77c1.73.43 9.03.43 9.03.43s7.3 0 9.03-.42a2.5 2.5 0 0 0 1.77-1.77C23 15.2 23 12 23 12ZM9.75 15.02V8.98L15 12z" /></svg>)
const InstagramIcon = () => (<svg className={sIc} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>)

const MOBILE_SOCIALS = [
  { label: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedInIcon },
  { label: 'YouTube', href: YOUTUBE_URL, Icon: YouTubeIcon },
  { label: 'Instagram', href: INSTAGRAM_URL, Icon: InstagramIcon },
]

type Tab = {
  label: string
  id: string
  mega?: boolean
  menu?: string[]
  to?: string
}

const NAV: Tab[] = [
  { label: 'About', id: 'about', to: '/about', menu: ['About NWLC', 'Our Story', 'Philosophy', 'Leadership', 'Team'] },
  { label: 'Practice Areas', id: 'practice', mega: true },
  { label: 'International Desk', id: 'international', to: '/international-desk', menu: ['International Businesses', 'International Law Firms', 'India Local Counsel', 'Cross-Border Recovery', 'Regulatory / FEMA', 'Indian Disputes'] },
  { label: 'Case Experience', id: 'cases', to: '/case-experience', menu: ['Matter Categories', 'Representative Case Studies'] },
  { label: 'Insights', id: 'insights', to: '/insights', menu: ['Legal Articles', 'Legal Updates'] },
  { label: 'Media', id: 'media' },
  { label: 'Careers', id: 'careers', to: '/careers' },
  { label: 'Contact', id: 'contact', to: '/contact', menu: ['Client Legal Enquiry', 'Locations', 'Direct Contact'] },
]

type PracticeItem = { label: string; href?: string }
type PracticeCol = { head: string; items: PracticeItem[] }

const PRACTICE: PracticeCol[] = [
  {
    head: 'Disputes',
    items: [
      { label: 'Dispute Resolution', href: '/practice/disputes#dispute-resolution-arbitration' },
      { label: 'Civil & Commercial', href: '/practice/disputes#civil-commercial-litigation' },
      { label: 'Criminal Litigation', href: '/practice/disputes#criminal-litigation' },
      { label: 'Debt Recovery', href: '/practice/disputes#debt-recovery-financial-disputes' },
    ],
  },
  {
    head: 'Corporate & Transactions',
    items: [
      { label: 'Corporate & Commercial', href: '/practice/corporate-commercial#corporate-commercial' },
      { label: 'Contracts', href: '/practice/corporate-commercial#contracts-commercial-documentation' },
    ],
  },
  {
    head: 'Finance',
    items: [
      { label: 'Banking & Finance', href: '/practice/banking-finance-capital-markets#banking-finance' },
      { label: 'Capital Markets', href: '/practice/banking-finance-capital-markets#capital-markets-securities' },
    ],
  },
  { head: 'NCLT & Insolvency', items: [{ label: 'NCLT & Insolvency', href: '/practice/nclt-insolvency#corporate-restructuring-insolvency-nclt' }] },
  { head: 'Regulatory', items: [{ label: 'Antitrust & Competition', href: '/practice/regulatory-compliance#antitrust-competition' }, { label: 'Employment & Labour', href: '/practice/regulatory-compliance#employment-labour' }, { label: 'Governance / Compliance', href: '/practice/regulatory-compliance#governance-risk-compliance' }, { label: 'FEMA / RBI / SEBI / FCRA / FDI', href: '/practice/regulatory-compliance#fema-rbi-sebi-fcra-fdi' }] },
  { head: 'Property & Industry', items: [{ label: 'Real Estate', href: '/practice/property-infrastructure-industry#real-estate-property' }, { label: 'Infrastructure & Energy', href: '/practice/property-infrastructure-industry#infrastructure-energy' }, { label: 'Environment', href: '/practice/property-infrastructure-industry#environment' }] },
  { head: 'Intellectual Property', items: [{ label: 'Intellectual Property', href: '/practice/intellectual-property-international#intellectual-property-rights' }] },
  { head: 'International', items: [{ label: 'Cross-Border Legal Support', href: '/practice/intellectual-property-international#international-cross-border-legal-support' }] },
]

// Practice-menu items without a real page yet fall back to the '/#practice'
// anchor on the homepage (works from any page); items with an href go to
// their actual page/section.
function PracticeMenuLink({ href, className, onClick, children }: { href?: string; className?: string; onClick?: () => void; children: React.ReactNode }) {
  return (
    <Link to={href ?? '/#practice'} className={className} onClick={onClick}>
      {children}
    </Link>
  )
}

export default function Navbar() {
  const reduce = useReducedMotion()
  const { pathname } = useLocation()
  // Pages that use the always-dark (International-Desk-style) navbar theme,
  // regardless of scroll position.
  const DARK_NAV_PAGES = [
    '/international-desk',
    '/case-experience',
    '/careers',
    '/contact',
    '/discuss-your-matter',
    '/privacy-policy',
    '/terms-of-use',
  ]
  const isIntlDesk = DARK_NAV_PAGES.includes(pathname)
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [logoOpacity, setLogoOpacity] = useState(1)
  const lastY = useRef(0)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropPos, setDropPos] = useState<{ left: number; top: number } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  // Measure the open tab's position against the same container the mega-menu
  // anchors to, so every compact dropdown opens at the exact same height.
  useLayoutEffect(() => {
    if (!open || open === 'practice') return
    const el = tabRefs.current[open]
    const container = containerRef.current
    if (!el || !container) return
    const elRect = el.getBoundingClientRect()
    const cRect = container.getBoundingClientRect()
    setDropPos({
      left: elRect.left - cRect.left + elRect.width / 2,
      top: cRect.height + 2,
    })
  }, [open])

  // Scroll rules: (1) fade the logo out across the hero; (2) once past the hero,
  // hide the bar when scrolling down and reveal it when scrolling up.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const vh = window.innerHeight || 1
    setScrolled(y > vh * SCROLL_FLIP_VH)
    setLogoOpacity(Math.max(0, Math.min(1, 1 - y / (vh * 0.5))))
    const prev = lastY.current
    lastY.current = y
    if (y < vh * 0.85) { setHidden(false); return }
    if (y > prev + 6) setHidden(true)
    else if (y < prev - 6) setHidden(false)
  })

  useEffect(() => {
    const els = NAV.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!els.length) return
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          setActive(e.target.id)
          // Keep the address bar in sync with whichever section is centered,
          // mirroring the exit-case clear below — replaceState only, so this
          // never grows browser history (no back-button spam from scrolling).
          // Homepage-only: other pages don't have these sections in the DOM.
          if (pathname === '/' && window.location.hash !== `#${e.target.id}`) {
            window.history.replaceState(null, '', `/#${e.target.id}`)
          }
        } else {
          // Only clear if this section was the one lighting the tab — avoids
          // wiping out a highlight that another, still-visible section set.
          setActive((prev) => (prev === e.target.id ? '' : prev))
          // Also drop the hash from the URL once the user has scrolled past
          // the section it points to, so the address bar goes back to plain
          // "/" instead of staying stuck on "/#media" or "/#practice".
          if (window.location.hash === `#${e.target.id}`) {
            window.history.replaceState(null, '', window.location.pathname)
          }
        }
      }),
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const vars: React.CSSProperties = {
    fontFamily: PJS,
    ['--fg' as string]: isIntlDesk ? '#F4F7F6' : scrolled ? '#2A3A42' : '#F4F7F6',
    ['--fg-muted' as string]: isIntlDesk ? 'rgba(244,247,246,0.82)' : scrolled ? 'rgba(42,58,66,0.82)' : 'rgba(244,247,246,0.82)',
    ['--accent' as string]: isIntlDesk ? '#BDD3DE' : scrolled ? '#3F5866' : '#BDD3DE',
    ['--cap-bg' as string]: isIntlDesk ? '#2A3A42' : scrolled ? 'rgba(244,247,246,0.88)' : 'rgba(42,58,66,0.55)',
    ['--cap-bd' as string]: scrolled || isIntlDesk ? 'rgba(42,58,66,0.14)' : 'rgba(189,211,222,0.35)',
    ['--divider' as string]: scrolled || isIntlDesk ? 'rgba(42,58,66,0.14)' : 'rgba(244,247,246,0.22)',
    ['--pill-bg' as string]: isIntlDesk ? '#BDD3DE' : scrolled ? '#3F5866' : '#BDD3DE',
    ['--pill-fg' as string]: isIntlDesk ? '#2A3A42' : scrolled ? '#F4F7F6' : '#2A3A42',
    ['--cta-bg' as string]: scrolled || isIntlDesk ? '#2A3A42' : 'rgba(42,58,66,0.55)',
    ['--cta-bd' as string]: scrolled || isIntlDesk ? '#2A3A42' : '#BDD3DE',
    ['--cta-fg' as string]: '#F4F7F6',
    ['--cta-hover-bg' as string]: scrolled || isIntlDesk ? '#1F2C33' : 'rgba(42,58,66,0.9)',
    ['--cta-hover-fg' as string]: '#F4F7F6',
  }

  const glass =
    'rounded-full border backdrop-blur-[18px] transition-[background-color,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
  const shadow = isIntlDesk
    ? ''
    : scrolled
      ? 'shadow-[0_16px_46px_-16px_rgba(0,0,0,0.28)]'
      : 'shadow-[0_12px_40px_-16px_rgba(0,0,0,0.5)]'
  const linkBase =
    'relative whitespace-nowrap rounded-full px-3 py-[7px] text-[0.72rem] font-normal tracking-[0.01em] transition-colors duration-300'
  const panel =
    'rounded-xl border border-[#BDD3DE]/18 bg-[rgba(42,58,66,0.9)] shadow-[0_36px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-[24px]'

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body { overflow-x: hidden; max-width: 100%; }
        html, body, #root {
          scrollbar-width: none !important;
          -ms-overflow-style: none !important;
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar,
        #root::-webkit-scrollbar {
          width: 0 !important;
          height: 0 !important;
          display: none !important;
        }
      `}</style>
      <motion.header
        initial={reduce ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: hidden ? -170 : 0 }}
        transition={{ duration: 0.45, ease: EASE }}
        style={{ ...vars, maxWidth: '100vw' }}
        className="fixed inset-x-0 top-0 z-50 overflow-x-hidden"
      >
        {/* ===== MOBILE (< xl): one continuous frosted white strip — logo left, ☰ right.
            Tall enough to hold the full logo; white so the mark reads clearly. ===== */}
        <div
          className="fixed left-2 right-2 top-2 z-[65] flex h-[66px] items-center justify-between rounded-t-[22px] rounded-b-[19px] border px-5 backdrop-blur-[18px] transition-[background-color,border-color,box-shadow] duration-500 sm:left-3 sm:right-3 sm:top-3 sm:h-[70px] sm:rounded-t-[28px] sm:px-6 xl:hidden"
          style={{
            backgroundColor: scrolled ? 'rgba(245,247,246,0.92)' : 'rgba(245,247,246,0.78)',
            borderColor: scrolled ? 'rgba(42,58,66,0.10)' : 'rgba(255,255,255,0.45)',
            boxShadow: '0 10px 28px -18px rgba(42,58,66,0.32)',
          }}
        >
          <Link
            to="/#top"
            aria-label="North West Legal Consultants — home"
            className="flex items-center"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault()
                document.getElementById('top')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
                window.history.replaceState(null, '', '/#top')
              }
            }}
          >
            <motion.img
              src="/logo_nwlc.png"
              alt="North West Legal Consultants"
              animate={{ opacity: logoOpacity }}
              transition={{ duration: 0.1 }}
              className="h-[56px] w-auto sm:h-[60px]"
            />
          </Link>
        </div>

        {/* ===== Mobile menu trigger — dark circle, 3 white lines. Only shown when
            closed; the open panel has its own light-themed close button. ===== */}
        {!menuOpen && (
          <motion.button
            type="button"
            onClick={() => setMenuOpen(true)}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15, ease: EASE }}
            className="fixed right-4 top-4 z-[70] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#2A3A42] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.45)] sm:right-6 sm:top-5 xl:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col items-center gap-[4.5px]">
              {[0, 1, 2].map((k) => (
                <span key={k} className="block h-[1.5px] w-[16px] rounded-full bg-white" />
              ))}
            </span>
          </motion.button>
        )}

        {/* ===== DESKTOP (xl+): logo left · centered pill · CTA right — unchanged ===== */}
        <div ref={containerRef} className="relative mx-auto hidden h-[86px] max-w-[1760px] px-8 xl:block">
          {/* Logo, independently left (no pill, no shadow) */}
          <a href="/" aria-label="North West Legal Consultants — home" className="absolute left-8 top-[64%] -translate-y-1/2">
            <motion.img
              src="/logo_nwlc.png"
              alt="North West Legal Consultants"
              className="h-[88px] w-auto"
              animate={{ opacity: logoOpacity }}
              transition={{ duration: 0.2, ease: 'linear' }}
            />
          </a>

          {/* Centered tab pill */}
          <nav
            className={['absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center p-[5px] xl:flex', glass, shadow].join(' ')}
            style={{ backgroundColor: 'var(--cap-bg)', borderColor: 'var(--cap-bd)' }}
          >
            {NAV.map((t, i) => {
              const highlight =
                active === t.id ||
                (t.id === 'practice' && pathname.startsWith('/practice')) ||
                (!!t.to && (pathname === t.to || pathname.startsWith(`${t.to}/`)))
              return (
                <span
                  key={t.id}
                  className="relative flex items-center"
                >
                  {i > 0 && <span className="mx-1 h-[13px] w-px" style={{ backgroundColor: 'var(--divider)' }} />}
                  <Link
                    ref={(el) => { tabRefs.current[t.id] = el }}
                    to={t.to ?? `/#${t.id}`}
                    onClick={(e) => {
                      setActive(t.id)
                      // Hash-only tabs (Practice Areas, Media): if we're
                      // already on the homepage, the URL hash may be
                      // unchanged from a previous click, so React Router's
                      // location won't update and the effect-based scroll
                      // in App.tsx never fires. Scroll directly in that case.
                      if (!t.to && pathname === '/') {
                        e.preventDefault()
                        document.getElementById(t.id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
                        window.history.replaceState(null, '', `/#${t.id}`)
                      }
                    }}
                    className={`${linkBase} ${highlight ? '' : 'text-[color:var(--fg-muted)] hover:text-[color:var(--accent)]'}`}
                    style={highlight ? { backgroundColor: 'var(--pill-bg)', color: 'var(--pill-fg)' } : undefined}
                  >
                    {t.label}
                  </Link>
                </span>
              )
            })}
          </nav>

          {/* CTA */}
          <a
            href="/discuss-your-matter"
            className={['group absolute right-4 top-1/2 hidden -translate-y-1/2 items-center px-[22px] py-[11px] text-[0.72rem] font-medium tracking-[0.01em] sm:right-6 xl:inline-flex lg:right-8', glass, shadow].join(' ')}
            style={
              pathname === '/discuss-your-matter'
                ? { backgroundColor: 'var(--pill-bg)', borderColor: 'var(--pill-fg)', color: 'var(--pill-fg)' }
                : { backgroundColor: 'var(--cta-bg)', borderColor: 'var(--cta-bd)', color: 'var(--cta-fg)' }
            }
            onMouseEnter={(e) => {
              if (pathname === '/discuss-your-matter') return
              e.currentTarget.style.backgroundColor = 'var(--cta-hover-bg)'
              e.currentTarget.style.borderColor = 'var(--accent)'
              e.currentTarget.style.color = 'var(--cta-hover-fg)'
            }}
            onMouseLeave={(e) => {
              if (pathname === '/discuss-your-matter') return
              e.currentTarget.style.backgroundColor = 'var(--cta-bg)'
              e.currentTarget.style.borderColor = 'var(--cta-bd)'
              e.currentTarget.style.color = 'var(--cta-fg)'
            }}
          >
            Discuss Your Matter
          </a>

          {/* Compact dropdown for standard tabs — single shared panel, positioned
              relative to the same container the mega-menu uses, so it always
              opens at the same height as Practice Areas regardless of which
              tab triggered it. */}
          <AnimatePresence>
            {open && open !== 'practice' && dropPos && (() => {
              const tab = NAV.find((t) => t.id === open)
              if (!tab?.menu) return null
              return (
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.28, ease: EASE }}
                  style={{ left: dropPos.left, top: dropPos.top }}
                  className="absolute z-50 hidden -translate-x-1/2 xl:block"
                >
                  <div className={`${panel} min-w-[220px] px-[18px] py-[14px]`}>
                    <div className="mb-3 flex items-center gap-4">
                      <span className="text-[0.63rem] font-semibold tracking-[0.02em] text-[#BDD3DE]">{tab.label}</span>
                      <span className="h-px flex-1 bg-[#BDD3DE]/15" />
                    </div>
                    <ul className="space-y-1.5">
                      {tab.menu.map((it) => (
                        <li key={it}>
                          <Link to={tab.to ?? `/#${tab.id}`} className="block text-[0.72rem] leading-snug text-[#F4F7F6]/70 transition-colors duration-200 hover:text-[#F4F7F6]">
                            {it}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })()}
          </AnimatePresence>

          {/* Practice Areas mega-menu — centered under the pill */}
          <AnimatePresence>
            {open === 'practice' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="absolute left-1/2 top-full z-50 hidden w-[min(1000px,calc(100vw-3rem))] -translate-x-1/2 pt-0.5 xl:block"
              >
                <div className={`${panel} px-[25px] py-[18px]`}>
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-[0.63rem] font-semibold tracking-[0.02em] text-[#BDD3DE]">Practice Areas</span>
                    <span className="h-px flex-1 bg-[#BDD3DE]/15" />
                  </div>
                  <div className="grid grid-cols-2 gap-x-7 gap-y-4 md:grid-cols-4">
                    {PRACTICE.map((col) => (
                      <div key={col.head}>
                        <h4 className="mb-1.5 text-[0.65rem] font-semibold tracking-[0.01em] text-[#BDD3DE]">{col.head}</h4>
                        <ul className="space-y-1">
                          {col.items.map((it) => (
                            <li key={it.label}>
                              <PracticeMenuLink href={it.href} className="text-[0.72rem] leading-snug text-[#F4F7F6]/70 transition-colors duration-200 hover:text-[#F4F7F6]">{it.label}</PracticeMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end border-t border-[#BDD3DE]/12 pt-3.5">
                    <Link to="/#practice" className="group inline-flex items-center gap-2 text-[0.65rem] font-medium tracking-[0.01em] text-[#F4F7F6] transition-colors duration-200 hover:text-[#BDD3DE]">
                      View all practice areas
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* ===== Back-to-hero button — appears on every page once the user has
          scrolled past the hero (same threshold that flips the navbar glass),
          and smooth-scrolls back to the top. ===== */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.3, ease: EASE }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to hero"
            className="fixed bottom-5 right-4 z-[55] flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#2A3A42] text-[#F4F7F6] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:bg-[#1F2C33] sm:bottom-7 sm:right-6 sm:h-[48px] sm:w-[48px]"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 13V3M8 3L3 8M8 3L13 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fullscreen mobile menu — dark navy panel, same Infosys-style structure:
          white circular close top-left, submenu items grouped in soft-tinted cards. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ fontFamily: PJS }}
            className="fixed inset-2 z-[60] flex flex-col overflow-hidden rounded-[22px] bg-[#2A3A42] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:inset-3 sm:rounded-[28px] xl:hidden"
          >
            {/* Close + logo — logo mirrors the desktop/mobile-collapsed bar so the
                brand mark stays visible even with the menu open. */}
            <div className="flex items-center justify-between px-6 pt-6 sm:px-8 sm:pt-8">
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.4)]"
                aria-label="Close menu"
              >
                <span className="relative block h-[11px] w-[11px]">
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rotate-45 rounded-full bg-[#2A3A42]" />
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 -rotate-45 rounded-full bg-[#2A3A42]" />
                </span>
              </button>
              <Link
                to="/#top"
                aria-label="North West Legal Consultants — home"
                onClick={(e) => {
                  setMenuOpen(false)
                  if (pathname === '/') {
                    e.preventDefault()
                    document.getElementById('top')?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
                    window.history.replaceState(null, '', '/#top')
                  }
                }}
              >
                <img src="/logo_nwlc.png" alt="North West Legal Consultants" className="h-[54px] w-auto brightness-0 invert sm:h-[60px]" />
              </Link>
            </div>

            <nav className="flex flex-1 flex-col overflow-y-auto px-6 pb-9 pt-6 sm:px-8">
              <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.22, ease: EASE }} className="flex flex-1 flex-col">
                {NAV.map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE, delay: 0.04 + i * 0.03 }}
                  >
                    <Link
                      to={t.to ?? `/#${t.id}`}
                      onClick={(e) => {
                        setActive(t.id)
                        setMenuOpen(false)
                        if (!t.to && pathname === '/') {
                          e.preventDefault()
                          document.getElementById(t.id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
                          window.history.replaceState(null, '', `/#${t.id}`)
                        }
                      }}
                      className="block rounded-2xl px-4 py-[13px] text-[1rem] font-normal leading-[1.3] text-[#F4F7F6] transition-colors duration-150 hover:bg-white/[0.06] active:bg-[#BDD3DE]/20"
                    >
                      {t.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.04 + NAV.length * 0.03 }}
                >
                  <Link
                    to="/discuss-your-matter"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-[13px] text-[1rem] font-normal leading-[1.3] text-[#F4F7F6] transition-colors duration-150 hover:bg-white/[0.06] active:bg-[#BDD3DE]/20"
                  >
                    Discuss Your Matter
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.06 + NAV.length * 0.03 }}
                  className="mt-auto flex items-center gap-2.5 px-4 pt-8"
                >
                  {MOBILE_SOCIALS.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] text-[#BDD3DE] transition-opacity duration-300 hover:opacity-80"
                    >
                      <Icon />
                    </a>
                  ))}
                </motion.div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}