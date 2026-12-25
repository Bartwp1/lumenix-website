import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const navigation = [
  { href: '/supplier-verification-china/', label: 'Verification' },
  { href: '/weekly-replenishment-china/', label: 'Replenishment' },
  { href: '/china-sourcing-for-established-brands/', label: 'For businesses' },
  { href: '/after-commission-savings-calculator/', label: 'Calculator' },
  { href: '/resources/', label: 'Resources' },
  { href: '/about/', label: 'About' },
]

function ScrollManager() {
  const location = useLocation()
  useEffect(() => {
    if (location.hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])
  return null
}

export default function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const location = useLocation()
  const lastScroll = useRef(0)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (!menuOpen && y > 420 && y > lastScroll.current + 5) setHeaderHidden(true)
      if (y < lastScroll.current - 5 || y < 120) setHeaderHidden(false)
      lastScroll.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  const copyWeChat = async () => {
    await navigator.clipboard.writeText('BartekWP')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <ScrollManager />
      <header className={`site-header${headerHidden ? ' is-hidden' : ''}`}>
        <Link to="/" className="brand-link" aria-label="Lumenix home">
          <img src="/images/lumenix-reversed-640.webp" width="640" height="98" alt="Lumenix" />
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.href} to={item.href} className={location.pathname === item.href ? 'is-current' : ''}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link to="/#brief" className="header-cta">Start a brief <ArrowUpRight aria-hidden="true" /></Link>
        <button className="menu-toggle" type="button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
          <Menu aria-hidden="true" />
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-menu__top">
            <span>(navigation)</span>
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} autoFocus>
              <X aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <Link key={item.href} to={item.href}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
            <Link to="/#brief"><span>07</span>Start a brief<ArrowUpRight aria-hidden="true" /></Link>
          </nav>
          <p>Hong Kong registered. Working with suppliers across mainland China.</p>
        </div>
      )}

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="footer-lead">
          <p className="eyebrow">(start a conversation)</p>
          <h2>Tell us what you need to source.</h2>
          <p>Send a specification, reference photos, quantities, destination, and deadline. You will hear directly from Bartek, usually the same day.</p>
          <div className="footer-actions">
            <a className="text-link text-link--light" href="https://wa.me/8615914302034?text=Hello%20Bartek%2C%20I%20would%20like%20to%20discuss%20a%20sourcing%20brief." target="_blank" rel="noreferrer">
              WhatsApp +86 159 1430 2034 <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="text-link text-link--light" href="mailto:bartek@lumenixsourcing.com?subject=Sourcing%20brief">
              bartek@lumenixsourcing.com <ArrowUpRight aria-hidden="true" />
            </a>
            <button type="button" className="text-link text-link--light" onClick={copyWeChat}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? 'WeChat ID copied' : 'WeChat BartekWP'}
            </button>
          </div>
        </div>
        <div className="footer-grid">
          <div>
            <p className="footer-label">Services</p>
            <Link to="/supplier-verification-china/">Supplier verification</Link>
            <Link to="/weekly-replenishment-china/">Weekly replenishment</Link>
            <Link to="/china-sourcing-for-established-brands/">Established businesses</Link>
            <Link to="/after-commission-savings-calculator/">Savings calculator</Link>
            <Link to="/china-sourcing-agent-cost/">Sourcing costs</Link>
          </div>
          <div>
            <p className="footer-label">Evidence & guides</p>
            <Link to="/case-studies/ppe-certificate-check/">PPE certificate check</Link>
            <Link to="/guides/clothing-supplier-comparison/">Clothing supplier comparison</Link>
            <Link to="/guides/multi-sku-reorder-management/">Multi-SKU reorders</Link>
            <Link to="/sourcing-agent-vs-factory-direct/">Factory direct vs agent</Link>
            <Link to="/resources/">Buyer resources</Link>
          </div>
          <div>
            <p className="footer-label">Company</p>
            <Link to="/about/">About Bartek</Link>
            <Link to="/privacy/">Privacy</Link>
            <Link to="/terms/">Terms</Link>
          </div>
          <div className="footer-company">
            <p className="footer-label">Lumenix Global Sourcing Limited</p>
            <p>BR 80645634</p>
            <p>RM03, 24/F, Ho King Comm Ctr<br />2-16 Fayuen St, Mong Kok, Hong Kong</p>
            <p>No VAT applicable (Hong Kong)</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lumenix Global Sourcing Limited</span>
          <span>(Hong Kong / mainland China)</span>
        </div>
      </footer>
    </>
  )
}
