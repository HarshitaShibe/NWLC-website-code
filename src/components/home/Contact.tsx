import { useState } from 'react'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const DARK = '#2A3A42'
const DARK_SOFT = 'rgba(42,58,66,0.62)'
const ACCENT = '#3F5866'
const WHITE = '#FFFFFF'
const BTN = '#2A3A42'
const BTN2 = '#3F5866'

const ENQUIRY_TYPES = ['General Enquiry', 'Legal Services', 'Careers', 'Media / Press', 'Other']

const MAX_W = '1280px'
const INNER = '0 clamp(20px,5vw,80px)'

/* ── Styles — same gb-* system used across the site ───────────────────────── */
function PageStyles() {
  return (
    <style>{`
      *, *::before, *::after { box-sizing: border-box; }
      html, body { overflow-x: hidden; max-width: 100%; }

      .hero-grid { display: flex; flex-direction: column; gap: clamp(28px, 3.6vw, 44px); }
      .hero-copy-wrap { max-width: 800px; margin: 0 auto; text-align: center; }

      .gb-field { display: flex; flex-direction: column; gap: 7px; }
      .gb-field label { font-size: 0.8rem; font-weight: 600; color: ${DARK_SOFT}; }
      .gb-field label .req { color: ${ACCENT}; margin-left: 3px; }

      .gb-input, .gb-select, .gb-textarea {
        width: 100%;
        font-size: 0.88rem; font-weight: 500;
        color: ${DARK};
        background: ${WHITE};
        border: 1.5px solid rgba(42,58,66,0.10);
        border-radius: 13px;
        padding: 12px 15px;
        outline: none;
        transition: border-color 0.22s, box-shadow 0.22s, background 0.22s;
        appearance: none;
        box-shadow: 0 1px 2px rgba(42,58,66,0.03);
      }
      .gb-textarea { resize: vertical; min-height: 130px; line-height: 1.6; }
      .gb-input::placeholder, .gb-textarea::placeholder { color: rgba(42,58,66,0.32); }
      .gb-input:hover, .gb-select:hover, .gb-textarea:hover { border-color: rgba(42,58,66,0.22); }
      .gb-input:focus, .gb-select:focus, .gb-textarea:focus {
        border-color: rgba(42,58,66,0.55);
        box-shadow: 0 0 0 3px rgba(42,58,66,0.07);
        background: #FCFDFD;
      }
      .gb-select {
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%232A3A42' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-size: 10px 6px;
        background-position: right 15px center;
        padding-right: 36px;
        cursor: pointer;
      }

      .gb-section-label {
        display: flex; align-items: center; gap: 10px;
        font-weight: 700; font-size: 0.78rem; letter-spacing: 0.02em;
        color: ${DARK};
        padding-bottom: 12px;
        margin-bottom: 4px;
        position: relative;
      }
      .gb-section-label::after {
        content: ""; position: absolute; left: 0; right: 0; bottom: 0;
        height: 1px;
        background: linear-gradient(90deg, rgba(42,58,66,0.16) 0%, rgba(42,58,66,0.04) 55%, transparent 100%);
      }
      .gb-section-label .icon-badge {
        width: 26px; height: 26px; border-radius: 9px; flex-shrink: 0;
        background: rgba(42,58,66,0.06);
        display: flex; align-items: center; justify-content: center;
        color: ${DARK};
      }
      .gb-section-label:not(:first-child) { margin-top: 14px; }

      .gb-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .gb-row3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

      /* International enquiry card */
      .gb-intl {
        display: flex; align-items: flex-start; gap: 12px;
        border: 1.5px solid rgba(42,58,66,0.12);
        border-radius: 14px;
        padding: 20px 22px;
        min-height: 76px;
        cursor: pointer;
        background: rgba(244,247,246,0.55);
        transition: border-color 0.2s, background 0.2s;
      }
      .gb-intl:hover { border-color: rgba(42,58,66,0.3); background: ${WHITE}; }
      .gb-intl input {
        accent-color: ${DARK}; width: 16px; height: 16px; margin-top: 2px; flex-shrink: 0; cursor: pointer;
      }
      .gb-intl span {
        font-size: 0.85rem; font-weight: 400; line-height: 1.6; color: ${DARK_SOFT};
        text-transform: none;
      }
      .gb-intl span b { font-weight: 700; color: ${DARK}; }

      .gb-submit {
        font-weight: 700; font-size: 0.94rem; letter-spacing: -0.01em;
        color: ${WHITE};
        background: linear-gradient(135deg, ${BTN} 0%, ${BTN2} 100%);
        border: none; border-radius: 980px;
        padding: 15px 30px;
        cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        transition: transform 0.3s cubic-bezier(.22,1,.36,1), box-shadow 0.3s, background 0.3s;
        box-shadow: 0 10px 28px rgba(42,58,66,0.24);
        width: 100%;
        max-width: 320px;
        margin: 0 auto;
      }
      .gb-submit:hover { background: linear-gradient(135deg, ${BTN2} 0%, ${BTN} 100%); transform: translateY(-2px); box-shadow: 0 18px 38px rgba(42,58,66,0.3); }
      .gb-submit:active { transform: translateY(0); }

      .form-card {
        position: relative;
        border-radius: 26px;
        padding: clamp(30px,3.2vw,48px);
        background: rgba(255,255,255,0.86);
        backdrop-filter: blur(28px);
        -webkit-backdrop-filter: blur(28px);
        border: 1px solid rgba(42,58,66,0.08);
        box-shadow: 0 1px 3px rgba(42,58,66,0.04), 0 40px 90px rgba(42,58,66,0.14);
        max-width: 980px;
        width: 100%;
        margin: 0 auto;
      }

      .form-card-header { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; }
      .form-card-header-icon {
        width: 46px; height: 46px; border-radius: 14px; flex-shrink: 0;
        background: ${DARK};
        display: flex; align-items: center; justify-content: center;
        color: ${WHITE};
        box-shadow: 0 8px 20px rgba(42,58,66,0.22);
      }
      .form-card-title { font-weight: 700; font-size: clamp(1.2rem,1.6vw,1.5rem); letter-spacing: -0.02em; color: ${DARK}; margin: 0; }
      .form-card-subtitle { font-weight: 400; font-size: 0.85rem; color: ${DARK_SOFT}; margin: 2px 0 0; }

      .success-card {
        border-radius: 26px;
        padding: clamp(36px,5vw,52px);
        text-align: center;
        background: rgba(255,255,255,0.86);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(42,58,66,0.08);
        box-shadow: 0 1px 3px rgba(42,58,66,0.04), 0 30px 70px rgba(42,58,66,0.1);
        max-width: 580px;
        width: 100%;
        margin: 0 auto;
      }

      /* Legal-matter CTA card */
      .cta-card {
        max-width: 980px;
        width: 100%;
        margin: 0 auto;
        border-radius: 22px;
        padding: clamp(34px,4.2vw,50px) clamp(24px,3.5vw,40px);
        min-height: 140px;
        background: rgba(255,255,255,0.6);
        border: 1.5px dashed rgba(42,58,66,0.22);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 18px;
      }
      .cta-text-title { font-weight: 700; font-size: 1rem; color: ${DARK}; margin: 0 0 6px; letter-spacing: -0.01em; }
      .cta-text-body { font-weight: 400; font-size: 0.86rem; line-height: 1.6; color: ${DARK_SOFT}; margin: 0; max-width: 46ch; }
      .cta-link {
        flex-shrink: 0;
        display: inline-flex; align-items: center; gap: 8px;
        font-weight: 700; font-size: 0.86rem;
        color: ${WHITE};
        background: ${DARK};
        border-radius: 980px;
        padding: 12px 22px;
        text-decoration: none;
        white-space: nowrap;
        transition: background 0.25s, transform 0.25s;
      }
      .cta-link:hover { background: ${ACCENT}; transform: translateY(-2px); }

      @media (max-width: 980px) {
        .form-card, .success-card { max-width: 620px; }
        .gb-row3 { grid-template-columns: 1fr 1fr; }
      }
      @media (max-width: 600px) {
        .gb-row2, .gb-row3 { grid-template-columns: 1fr; }
        .form-card { padding: 20px; border-radius: 22px; }
        .gb-input, .gb-select, .gb-textarea { font-size: 16px; padding: 13px 14px; }
        .gb-submit { min-height: 50px; max-width: none; }
        .cta-card { flex-direction: column; align-items: flex-start; }
        .cta-link { width: 100%; justify-content: center; }
        .hero-h1 { font-size: 1.6rem !important; }
        .hero-copy-desc { font-size: 0.82rem !important; line-height: 1.55 !important; }
        .hero-copy-wrap { gap: 10px !important; }
        .hero-section { padding-top: 122px !important; padding-bottom: 44px !important; }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { transition: none !important; animation: none !important; }
      }
    `}</style>
  )
}

/* ── Icons ───────────────────────────────────────────────────────────────── */
const IconUserBadge = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
)
const IconHelp = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /><circle cx="12" cy="12" r="10" />
  </svg>
)
const IconMessage = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

/* ── Top hero copy ──────────────────────────────────────────────────────── */
function HeroCopy() {
  return (
    <div className="hero-copy-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
      <h1 className="hero-h1" style={{ fontWeight: 700, color: DARK, fontSize: 'clamp(1.9rem,3.8vw,2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.08, margin: 0, maxWidth: '20ch' }}>
        Contact Us
      </h1>
      <p className="hero-copy-desc" style={{ fontWeight: 400, fontSize: 'clamp(0.95rem,1vw,1rem)', lineHeight: 1.7, color: 'rgba(42,58,66,0.74)', margin: 0, maxWidth: '50ch' }}>
        Whether you have a general enquiry or would simply like to connect with our team, we welcome you to get in touch with North West Legal{'\u00A0'}Consultants.
      </p>
    </div>
  )
}

/* ── Form ────────────────────────────────────────────────────────────────── */
function ContactForm() {
  const [isInternational, setIsInternational] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    fd.append('form', 'contact')
    setSending(true)
    setError('')
    try {
      // multipart FormData (no manual Content-Type — the browser sets the boundary)
      const res = await fetch('/send.php', { method: 'POST', body: fd })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.success) setSubmitted(true)
      else {
        setError(data.message || 'Something went wrong. Please try again.')
        setSending(false)
      }
    } catch {
      setError('Network error. Please try again.')
      setSending(false)
    }
  }

  if (submitted) {
    return (
      <div className="success-card">
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(42,58,66,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 13l4 4L19 7" stroke={DARK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 style={{ fontWeight: 700, fontSize: '1.3rem', color: DARK, letterSpacing: '-0.02em', margin: '0 0 10px' }}>
          Message sent
        </h3>
        <p style={{ fontWeight: 400, fontSize: '0.92rem', lineHeight: 1.8, color: DARK_SOFT, maxWidth: '38ch', margin: '0 auto' }}>
          Thank you. We've received your message and will get back to you shortly.
        </p>
      </div>
    )
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

        <div className="form-card-header">
          <div className="form-card-header-icon">
            <IconMessage />
          </div>
          <div>
            <p className="form-card-title">Get in touch</p>
            <p className="form-card-subtitle">Fill in a few details and our team will get back to you shortly.</p>
          </div>
        </div>

        {/* Section: Your Details */}
        <p className="gb-section-label"><span className="icon-badge"><IconUserBadge /></span>Your Details</p>

        <div className="gb-row3">
          <div className="gb-field">
            <label htmlFor="fullName">Full Name<span className="req">*</span></label>
            <input className="gb-input" id="fullName" type="text" name="fullName" required placeholder="Your full name" />
          </div>
          <div className="gb-field">
            <label htmlFor="company">Company / Organisation</label>
            <input className="gb-input" id="company" type="text" name="company" placeholder="Optional" />
          </div>
          <div className="gb-field">
            <label htmlFor="email">Email Address<span className="req">*</span></label>
            <input className="gb-input" id="email" type="email" name="email" required placeholder="you@example.com" />
          </div>
        </div>

        <div className="gb-row2">
          <div className="gb-field">
            <label htmlFor="mobile">Mobile / WhatsApp<span className="req">*</span></label>
            <input className="gb-input" id="mobile" type="tel" name="mobile" required placeholder="+__ __________" />
          </div>
          <div className="gb-field">
            <label htmlFor="location">Country & City<span className="req">*</span></label>
            <input className="gb-input" id="location" type="text" name="location" required placeholder="e.g. India, Chandigarh" />
          </div>
        </div>

        {/* Section: How Can We Help? */}
        <p className="gb-section-label"><span className="icon-badge"><IconHelp /></span>How Can We Help?</p>

        <div className="gb-field">
          <label htmlFor="enquiryType">Nature of Enquiry<span className="req">*</span></label>
          <select className="gb-select" id="enquiryType" name="enquiryType" required defaultValue="">
            <option value="" disabled>Select an option</option>
            {ENQUIRY_TYPES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="gb-field">
          <label htmlFor="message">Message<span className="req">*</span></label>
          <textarea className="gb-textarea" id="message" name="message" required placeholder="Tell us a bit about your enquiry" />
        </div>

        <label className="gb-intl" style={{ marginBottom: 10 }}>
          <input
            type="checkbox"
            name="isInternational"
            checked={isInternational}
            onChange={(e) => setIsInternational(e.target.checked)}
          />
          <span>
            This is an <b>international enquiry</b> — I am contacting NWLC from outside India, or on behalf of an overseas business, law firm or institution.
          </span>
        </label>

        <button className="gb-submit" type="submit" style={{ marginTop: 10 }} disabled={sending}>
          {sending ? 'Sending…' : 'Submit Enquiry'}
        </button>
        {error && (
          <p style={{ color: '#C0564A', fontSize: '0.85rem', textAlign: 'center', margin: '4px 0 0' }}>{error}</p>
        )}
      </div>
    </form>
  )
}

/* ── Legal-matter CTA ───────────────────────────────────────────────────── */
function LegalMatterCTA() {
  return (
    <div className="cta-card">
      <div>
        <p className="cta-text-title">Looking to discuss a specific legal matter?</p>
        <p className="cta-text-body">
          For detailed information about your matter, jurisdiction, proceedings and supporting documents, use our dedicated legal enquiry form.
        </p>
      </div>
      <a className="cta-link" href="/discuss-your-matter">
        Discuss Your Matter
      </a>
    </div>
  )
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function Contact() {
  return (
    <main style={{ background: '#DCE8ED', minHeight: '100vh', overflowX: 'hidden', maxWidth: '100%' }}>
      <PageStyles />
      <Navbar />

      <section
        aria-label="Contact form"
        className="hero-section"
        style={{
          position: 'relative',
          background: 'linear-gradient(180deg, #C7D9E0 0%, #DCE8ED 35%, #CFE0E5 100%)',
          overflow: 'hidden',
          paddingTop: 'clamp(128px,12vw,140px)',
          paddingBottom: 'clamp(56px,7vw,90px)',
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(255,255,255,0.5) 0%, transparent 65%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ position: 'relative', maxWidth: MAX_W, margin: '0 auto', padding: INNER }}>
          <div className="hero-grid">
            <HeroCopy />
            <ContactForm />
            <LegalMatterCTA />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}