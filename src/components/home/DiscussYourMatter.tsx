import { useState } from 'react'
import Navbar from '../../shared/navbar'
import Footer from '../../shared/Footer'

const DARK = '#2A3A42'
const DARK_SOFT = 'rgba(42,58,66,0.62)'
const ACCENT = '#3F5866'
const WHITE = '#FFFFFF'
const BTN = '#2A3A42'
const BTN2 = '#3F5866'

const URGENCY_OPTIONS = ['Immediate', 'Within 30 days', 'General']

const MAX_W = '1280px'
const INNER = '0 clamp(20px,5vw,80px)'

/* ── Styles — mirrors Contact.tsx's gb-* system exactly ─────────────────── */
function PageStyles() {
  return (
    <style>{`
      *, *::before, *::after { box-sizing: border-box; }
      html, body { overflow-x: hidden; max-width: 100%; }

      /* hero: copy on top (full width), big horizontal form below */
      .hero-grid {
        display: flex;
        flex-direction: column;
        gap: clamp(28px, 3.6vw, 44px);
      }
      .hero-copy-wrap {
        max-width: 800px;
        margin: 0 auto;
        text-align: center;
      }

      .gb-field { display: flex; flex-direction: column; gap: 7px; }
      .gb-field label {
        font-size: 0.8rem; font-weight: 600;
        color: ${DARK_SOFT};
      }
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
      .gb-textarea { resize: vertical; min-height: 110px; line-height: 1.6; }
      .gb-input::placeholder, .gb-textarea::placeholder { color: rgba(42,58,66,0.32); }
      .gb-input:hover, .gb-select:hover, .gb-textarea:hover { border-color: rgba(42,58,66,0.22); }
      .gb-input:focus, .gb-select:focus, .gb-textarea:focus {
        border-color: rgba(42,58,66,0.55);
        box-shadow: 0 0 0 3px rgba(42,58,66,0.07);
        background: #FCFDFD;
      }
      .gb-input:disabled { opacity: 0.55; cursor: not-allowed; }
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

      .gb-toggle-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-top: 2px; }
      .gb-toggle {
        font-size: 0.85rem; font-weight: 600;
        border-radius: 11px;
        border: 1.5px solid rgba(42,58,66,0.12);
        background: ${WHITE};
        color: rgba(42,58,66,0.65);
        padding: 11px 12px;
        cursor: pointer;
        transition: border-color 0.2s, background 0.2s, color 0.2s;
      }
      .gb-toggle:hover { border-color: rgba(42,58,66,0.35); }
      .gb-toggle.active { border-color: ${DARK}; background: ${DARK}; color: ${WHITE}; }

      .gb-upload {
        border: 1.5px dashed rgba(42,58,66,0.2);
        border-radius: 16px;
        padding: clamp(18px,2vw,24px);
        text-align: center;
        cursor: pointer;
        transition: border-color 0.25s, background 0.25s;
        background: rgba(244,247,246,0.55);
        display: flex; flex-direction: column; align-items: center; gap: 8px;
      }
      .gb-upload:hover { border-color: rgba(42,58,66,0.4); background: ${WHITE}; }
      .gb-upload input { display: none; }
      .gb-upload-icon {
        width: 36px; height: 36px; border-radius: 50%;
        background: rgba(42,58,66,0.06);
        display: flex; align-items: center; justify-content: center;
        color: ${DARK}; flex-shrink: 0;
      }

      .gb-consent {
        display: flex; align-items: flex-start; gap: 16px;
        font-size: 0.81rem; color: ${DARK_SOFT}; line-height: 1.6;
        cursor: pointer;
      }
      .gb-consent input { accent-color: ${DARK}; width: 16px; height: 16px; margin-top: 2px; flex-shrink: 0; cursor: pointer; }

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

      @media (max-width: 980px) {
        .form-card, .success-card { max-width: 620px; }
        .gb-row3 { grid-template-columns: 1fr 1fr; }
      }
      @media (max-width: 600px) {
        .gb-row2, .gb-row3, .gb-toggle-grid { grid-template-columns: 1fr; }
        .form-card { padding: 20px; border-radius: 22px; }
        .gb-input, .gb-select, .gb-textarea { font-size: 16px; padding: 13px 14px; }
        .gb-submit { min-height: 50px; max-width: none; }
        .gb-upload { padding: 18px 14px; }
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
const IconBriefcase = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
)
const IconDoc = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" />
  </svg>
)
const IconMessage = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)
const IconUpload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
)

/* ── Top hero copy — centered full-width block above the form ────────────── */
function HeroCopy() {
  return (
    <div className="hero-copy-wrap" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
      <h1 className="hero-h1" style={{ fontWeight: 700, color: DARK, fontSize: 'clamp(1.9rem,3.8vw,2.8rem)', letterSpacing: '-0.03em', lineHeight: 1.08, margin: 0, maxWidth: '20ch' }}>
        Discuss Your Matter
      </h1>
      <p className="hero-copy-desc" style={{ fontWeight: 400, fontSize: 'clamp(0.95rem,1vw,1rem)', lineHeight: 1.7, color: 'rgba(42,58,66,0.74)', margin: 0, maxWidth: '50ch' }}>
        Share a few details about your legal requirement and our team will get in touch regarding the next{'\u00A0'}step.
      </p>
    </div>
  )
}

/* ── Form ────────────────────────────────────────────────────────────────── */
function MatterForm() {
  const [hasExistingCase, setHasExistingCase] = useState<'yes' | 'no' | ''>('')
  const [fileName, setFileName] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    fd.append('form', 'matter')
    fd.append('hasExistingCase', hasExistingCase)
    setSending(true)
    setError('')
    try {
      // multipart FormData so uploaded documents are included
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
          Thank you — your enquiry has been received.
        </h3>
        <p style={{ fontWeight: 400, fontSize: '0.92rem', lineHeight: 1.8, color: DARK_SOFT, maxWidth: '38ch', margin: '0 auto' }}>
          Our team will review the details you have shared and contact you regarding the appropriate next step.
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
            <p className="form-card-title">Submit a legal enquiry</p>
            <p className="form-card-subtitle">Fill in a few details and our team will get back to you regarding the next step.</p>
          </div>
        </div>

        {/* Section: About You */}
        <p className="gb-section-label"><span className="icon-badge"><IconUserBadge /></span>About You</p>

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
            <label htmlFor="designation">Designation</label>
            <input className="gb-input" id="designation" type="text" name="designation" placeholder="Optional" />
          </div>
        </div>

        <div className="gb-row3">
          <div className="gb-field">
            <label htmlFor="email">Email<span className="req">*</span></label>
            <input className="gb-input" id="email" type="email" name="email" required placeholder="you@example.com" />
          </div>
          <div className="gb-field">
            <label htmlFor="mobile">Mobile / WhatsApp<span className="req">*</span></label>
            <input className="gb-input" id="mobile" type="tel" name="mobile" required placeholder="+__ __________" />
          </div>
          <div className="gb-field">
            <label htmlFor="location">Country & City<span className="req">*</span></label>
            <input className="gb-input" id="location" type="text" name="location" required placeholder="e.g. India, Chandigarh" />
          </div>
        </div>

        {/* Section: About Your Matter */}
        <p className="gb-section-label"><span className="icon-badge"><IconBriefcase /></span>About Your Matter</p>

        <div className="gb-field">
          <label htmlFor="practiceArea">How can we assist you?<span className="req">*</span></label>
          <input className="gb-input" id="practiceArea" type="text" name="practiceArea" required placeholder="e.g. Litigation, Arbitration, Debt Recovery" />
        </div>

        <div className="gb-field">
          <label htmlFor="matter">Tell us about your matter<span className="req">*</span></label>
          <textarea className="gb-textarea" id="matter" name="matter" required placeholder="Share the key facts and what you're looking to resolve" />
        </div>

        <div className="gb-row2">
          <div className="gb-field">
            <label htmlFor="counterparty">Other Party / Counterparty</label>
            <input className="gb-input" id="counterparty" type="text" name="counterparty" placeholder="Optional" />
          </div>
          <div className="gb-field">
            <label htmlFor="jurisdiction">Location / Jurisdiction</label>
            <input className="gb-input" id="jurisdiction" type="text" name="jurisdiction" placeholder="Optional" />
          </div>
        </div>

        <div className="gb-row2">
          <div className="gb-field">
            <label>Existing Case / Proceeding?</label>
            <div className="gb-toggle-grid">
              {(['Yes', 'No'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setHasExistingCase(opt.toLowerCase() as 'yes' | 'no')}
                  className={`gb-toggle ${hasExistingCase === opt.toLowerCase() ? 'active' : ''}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="gb-field">
            <label htmlFor="caseNo">Case No. / Court / Tribunal</label>
            <input className="gb-input" id="caseNo" type="text" name="caseNo" placeholder="If applicable" disabled={hasExistingCase !== 'yes'} />
          </div>
        </div>

        <div className="gb-row2">
          <div className="gb-field">
            <label htmlFor="value">Approximate Value / Exposure</label>
            <input className="gb-input" id="value" type="text" name="value" placeholder="Optional" />
          </div>
          <div className="gb-field">
            <label htmlFor="urgency">Urgency</label>
            <select className="gb-select" id="urgency" name="urgency" defaultValue="">
              <option value="" disabled>Select an option</option>
              {URGENCY_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Section: Supporting Information */}
        <p className="gb-section-label"><span className="icon-badge"><IconDoc /></span>Supporting Information</p>

        <div className="gb-field">
          <label>Upload Relevant Documents</label>
          <label className="gb-upload">
            <input
              type="file"
              name="documents[]"
              multiple
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
            <span className="gb-upload-icon"><IconUpload /></span>
            <p style={{ fontWeight: 600, fontSize: '0.86rem', color: DARK, margin: 0 }}>
              {fileName ?? 'Click to attach documents'}
            </p>
            <p style={{ fontWeight: 400, fontSize: '0.78rem', color: DARK_SOFT, margin: 0 }}>
              PDF, Word, or image files relevant to your matter.
            </p>
          </label>
        </div>

        {/* Declaration */}
        <label className="gb-consent" style={{ marginBottom: 6 }}>
          <input type="checkbox" required />
          I confirm that the information provided is accurate to the best of my knowledge. I understand that submitting this form does not by itself create an advocate-client relationship or constitute legal advice.
        </label>

        <button className="gb-submit" type="submit" style={{ marginTop: 8 }} disabled={sending}>
          {sending ? 'Sending…' : 'Submit Legal Enquiry'}
        </button>
        {error && (
          <p style={{ color: '#C0564A', fontSize: '0.85rem', textAlign: 'center', margin: '4px 0 0' }}>{error}</p>
        )}
      </div>
    </form>
  )
}

/* ── Page ────────────────────────────────────────────────────────────────── */
export default function DiscussYourMatter() {
  return (
    <main style={{ background: '#DCE8ED', minHeight: '100vh', overflowX: 'hidden', maxWidth: '100%' }}>
      <PageStyles />
      <Navbar />

      <section
        aria-label="Discuss your matter form"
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
            <MatterForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}