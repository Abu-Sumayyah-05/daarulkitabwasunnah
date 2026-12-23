import { useEffect, useState } from 'react'
import content from './content.js'
import Pages from './pages.jsx'
import logo from './logo.png'

const navigation = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Programmes', page: 'programmes' },
  { label: 'Admission', page: 'admission' },
  { label: 'Gallery', page: 'gallery' },
  { label: 'Contact', page: 'contact' },
]

function pageFromHash() {
  const page = window.location.hash.slice(1).toLowerCase()
  return navigation.some(({ page: name }) => name === page) ? page : 'home'
}

function App() {
  const [page, setPage] = useState(pageFromHash)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    function handleHashChange() {
      setPage(pageFromHash())
      setIsMenuOpen(false)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="page-width header-inner">
          <div className="header-topline">
            <a className="brand" href="#home" aria-label={`${content.name} home`}>
              <span className="brand-mark">
                <img src={logo} alt="" />
              </span>
              <span>Ahlul Kitaab Was-Sunnah</span>
            </a>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span className="hamburger-icon" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
          <nav
            className={isMenuOpen ? 'main-nav mobile-nav-open' : 'main-nav'}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map(({ label, page: target }) => (
              <a
                className={page === target ? 'nav-link active' : 'nav-link'}
                href={`#${target}`}
                aria-current={page === target ? 'page' : undefined}
                onClick={() => setIsMenuOpen(false)}
                key={target}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <Pages page={page} />

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <p>© {new Date().getFullYear()} {content.name}</p>
          <p className="footer-arabic" dir="rtl" lang="ar">{content.arabic[0]}</p>
        </div>
      </footer>
    </div>
  )
}

export default App
