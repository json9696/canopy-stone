import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Our Work' },
  { to: '/about', label: 'About Us' },
  { to: '/areas', label: 'Service Areas' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const active = (to: string) => location.pathname === to

  return (
    <nav className={`nav ${scrolled || !isHome ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`} aria-label="Main navigation">
      <div className="nav__inner container">
        <div className="nav__brand">
          <Logo className="nav__logo" />
          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav-menu" aria-label="Toggle menu">
            <span className="nav__bar" aria-hidden="true"></span>
            <span className="nav__bar" aria-hidden="true"></span>
            <span className="nav__bar" aria-hidden="true"></span>
          </button>
        </div>
        <div className="nav__menu" id="nav-menu">
          <ul className="nav__list">
            {links.map((link) => (
              <li key={link.to} className="nav__item">
                <Link to={link.to} className={`nav__link ${active(link.to) ? 'nav__link--active' : ''}`} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="nav__item nav__item--cta">
              <Link to="/contact" className="btn btn--accent btn--sm nav__cta">Request an Estimate</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
