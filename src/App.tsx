import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Hero from './components/home/hero_home'
import WhyChooseUs from './components/home/WhyChooseUs'
import PracticeAreas from './components/home/Practice_home'
import Leadership from './components/home/Leadership_home'
import BreadthOfMatters from './components/home/Breadth_of_matters'
import Media from './components/home/Media_home'
import Footer from './shared/Footer'
import About from './components/home/About'
import InternationalDesk from './components/home/International'
import CaseExperience from './components/home/CaseExperience'
import Insights from './components/home/Insights'
import Careers from './components/home/Careers'
import DiscussYourMatter from './components/home/DiscussYourMatter'
import Contact from './components/home/Contact'
import Disputes from './components/practice/Disputes'
import CorporateCommercial from './components/practice/CorporateCommercial'
import BankingFinanceCapitalMarkets from './components/practice/BankingFinanceCapitalMarkets.tsx'
import NCLTInsolvency from './components/practice/NCLTInsolvency.tsx'
import RegulatoryCompliance from './components/practice/RegulatoryCompliance.tsx'
import PropertyInfrastructureIndustry from './components/practice/PropertyInfrastructureIndustry.tsx'
import IntellectualPropertyInternational from './components/practice/IntellectualPropertyInternational.tsx'
import PrivacyPolicy from './components/home/PrivacyPolicy'
import TermsOfUse from './components/home/TermsOfUse'
import DisclaimerModal from './shared/DiscalimerModal'
import Seo from './shared/Seo'

function Home() {
  return (
    <main className="min-h-screen bg-[#2A3A42] text-[#F5F7F7]">
      <Hero />
      <WhyChooseUs />
      <PracticeAreas />
      <Leadership />
      <BreadthOfMatters />
      <Media />
      <Footer />
    </main>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // Target section may not be in the DOM yet on the very first paint
      // after a route change (e.g. navigating from another page to
      // "/#media"), so retry across a couple of frames before giving up.
      const id = hash.slice(1)
      let attempts = 0
      const tryScroll = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
          return
        }
        attempts += 1
        if (attempts < 10) requestAnimationFrame(tryScroll)
      }
      requestAnimationFrame(tryScroll)
      return
    }
    // 'instant' overrides any global `scroll-behavior: smooth` CSS, which is
    // what was causing the visible bottom-to-top scroll animation on navigation.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])
  return null
}

function App() {
  return (
    <>
      <Seo />
      <DisclaimerModal />
      <ScrollToTop />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/international-desk" element={<InternationalDesk />} />
      <Route path="/case-experience" element={<CaseExperience />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/discuss-your-matter" element={<DiscussYourMatter />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/practice/disputes" element={<Disputes />} />
      <Route path="/practice/corporate-commercial" element={<CorporateCommercial />} />
      <Route path="/practice/banking-finance-capital-markets" element={<BankingFinanceCapitalMarkets />} />
      <Route path="/practice/nclt-insolvency" element={<NCLTInsolvency />} />
      <Route path="/practice/regulatory-compliance" element={<RegulatoryCompliance />} />
      <Route path="/practice/property-infrastructure-industry" element={<PropertyInfrastructureIndustry />} />
      <Route path="/practice/intellectual-property-international" element={<IntellectualPropertyInternational />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-use" element={<TermsOfUse />} />
      </Routes>
    </>
  )
}

export default App