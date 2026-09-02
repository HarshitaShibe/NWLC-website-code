import { useLocation } from 'react-router-dom'

// React 19 hoists <title>/<meta>/<link> to <head>. This sets per-route metadata
// (the biggest SEO win for an SPA) and, for practice pages, emits Service JSON-LD.

const SITE = 'https://www.nwlc.in'
const OG_IMAGE = `${SITE}/og-image.jpg`

type Meta = { title: string; description: string }

const HOME: Meta = {
  title: 'North West Legal Consultants',
  description:
    'NWLC is an India-based legal consultancy offering litigation, arbitration, corporate, banking and cross-border legal support across Patiala, Chandigarh and Mohali.',
}

const ROUTES: Record<string, Meta> = {
  '/': HOME,
  '/about': {
    title: 'About | North West Legal Consultants',
    description:
      'North West Legal Consultants is a multidisciplinary legal team supporting individuals, businesses and cross-border clients across Indian courts, tribunals and transactions.',
  },
  '/international-desk': {
    title: 'International Desk | North West Legal Consultants',
    description:
      "NWLC's International Desk provides India-side legal support and coordination for international businesses, overseas law firms and cross-border stakeholders dealing with India.",
  },
  '/case-experience': {
    title: 'Case Experience | North West Legal Consultants',
    description:
      'Explore the breadth of matters NWLC handles across disputes, recovery, insolvency, arbitration, banking, corporate, regulatory and cross-border areas.',
  },
  '/insights': {
    title: 'Insights | North West Legal Consultants',
    description:
      'Legal articles, updates and perspectives from North West Legal Consultants on developments across litigation, corporate, regulatory and cross-border law.',
  },
  '/careers': {
    title: 'Careers | North West Legal Consultants',
    description:
      'Explore internships and legal roles at North West Legal Consultants. Learn through practice, take ownership and grow across diverse legal and commercial matters.',
  },
  '/discuss-your-matter': {
    title: 'Discuss Your Matter | North West Legal Consultants',
    description:
      'Share your legal matter with NWLC. Our team advises on litigation, arbitration, corporate, banking, regulatory and cross-border requirements across India.',
  },
  '/contact': {
    title: 'Contact | North West Legal Consultants',
    description:
      'Get in touch with North West Legal Consultants. Offices across Patiala, Chandigarh and Mohali. Email legal@nwlc.in or call +91 98558 18181.',
  },
  '/practice/disputes': {
    title: 'Dispute Resolution & Arbitration | North West Legal Consultants',
    description:
      'Legal representation across civil, commercial and criminal disputes, arbitration, litigation and recovery before Indian courts and tribunals.',
  },
  '/practice/corporate-commercial': {
    title: 'Corporate & Commercial | North West Legal Consultants',
    description:
      'Practical counsel on corporate structuring, transactions, contracts, M&A, private equity and commercial documentation for businesses across India.',
  },
  '/practice/banking-finance-capital-markets': {
    title: 'Banking, Finance & Capital Markets | North West Legal Consultants',
    description:
      'Legal support across banking, finance, securities, capital markets and financial recovery matters for institutions and commercial parties.',
  },
  '/practice/nclt-insolvency': {
    title: 'NCLT & Insolvency | North West Legal Consultants',
    description:
      'Focused legal support for corporate insolvency, restructuring and proceedings before the National Company Law Tribunal and related forums.',
  },
  '/practice/regulatory-compliance': {
    title: 'Regulatory & Compliance | North West Legal Consultants',
    description:
      'Guidance on regulatory, competition, employment and governance requirements, including FEMA, RBI, SEBI, FCRA and FDI-related advisory.',
  },
  '/practice/property-infrastructure-industry': {
    title: 'Property, Infrastructure & Industry | North West Legal Consultants',
    description:
      'Legal support across real estate, property, infrastructure, energy and environmental matters, including due diligence, documentation and disputes.',
  },
  '/practice/intellectual-property-international': {
    title: 'Intellectual Property & International | North West Legal Consultants',
    description:
      'Intellectual property protection and enforcement, plus India-side legal support for international and cross-border matters.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | North West Legal Consultants',
    description: 'The privacy policy for the North West Legal Consultants website.',
  },
  '/terms-of-use': {
    title: 'Terms of Use | North West Legal Consultants',
    description: 'The terms of use for the North West Legal Consultants website.',
  },
}

export default function Seo() {
  const { pathname } = useLocation()
  const meta = ROUTES[pathname] ?? HOME
  const canonical = SITE + (pathname === '/' ? '/' : pathname)
  const isPractice = pathname.startsWith('/practice/')
  const serviceName = meta.title.replace(/\s*\|\s*North West Legal Consultants\s*$/, '')

  const serviceSchema = isPractice
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: serviceName,
        name: serviceName,
        description: meta.description,
        url: canonical,
        areaServed: { '@type': 'Country', name: 'India' },
        provider: {
          '@type': 'LegalService',
          name: 'North West Legal Consultants',
          url: SITE + '/',
        },
      })
    : null

  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="North West Legal Consultants" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={OG_IMAGE} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {serviceSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceSchema }} />
      )}
    </>
  )
}