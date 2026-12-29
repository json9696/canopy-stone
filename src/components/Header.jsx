import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { services, navLinks } from '../data.js';
import { Logo } from './Logo.jsx';

export function Header() {
  let [e, t] = React.useState(!1),
    [n, r] = React.useState(!1),
    [i, a] = React.useState(!1),
    o = useLocation(),
    s = o.pathname === '/';
  React.useEffect(() => {
    let e = () => r(window.scrollY > 50);
    return (
      window.addEventListener('scroll', e, {
        passive: !0,
      }),
      () => window.removeEventListener('scroll', e)
    );
  }, []);
  let c = (e) => o.pathname === e,
    l = Object.values(services);
  return (
    <nav
      className={`nav ${n || !s ? 'nav--scrolled' : ''} ${e ? 'nav--open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="nav__inner container">
        <div className="nav__brand">
          <Logo className="nav__logo" />
          <button
            className="nav__toggle"
            onClick={() => t(!e)}
            aria-expanded={e}
            aria-controls="nav-menu"
            aria-label="Toggle menu"
          >
            <span className="nav__bar" aria-hidden="true" />
            <span className="nav__bar" aria-hidden="true" />
            <span className="nav__bar" aria-hidden="true" />
          </button>
        </div>
        <div className="nav__menu" id="nav-menu">
          <ul className="nav__list">
            {navLinks.map((e) => (
              <li
                key={e.to}
                className={`nav__item ${e.hasDropdown ? 'nav__item--dropdown' : ''}`}
                onMouseEnter={() => e.hasDropdown && a(!0)}
                onMouseLeave={() => e.hasDropdown && a(!1)}
              >
                <Link
                  to={e.to}
                  className={`nav__link ${c(e.to) ? 'nav__link--active' : ''}`}
                  onClick={() => t(!1)}
                >
                  {e.label}
                  {e.hasDropdown && <span className="nav__dropdown-caret">{'▾'}</span>}
                </Link>
                {e.hasDropdown && (
                  <div className={`nav__dropdown ${i ? 'nav__dropdown--open' : ''}`}>
                    {l.map((e) => (
                      <Link
                        key={e.slug}
                        to={`/services/${e.slug}`}
                        className="nav__dropdown-item"
                        onClick={() => {
                          (t(!1), a(!1));
                        }}
                      >
                        <span className="nav__dropdown-title">{e.title}</span>
                        <span className="nav__dropdown-cat">{e.category}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
            <li className="nav__item nav__item--cta">
              <a href="tel:+15035550148" className="btn btn--accent btn--sm nav__cta">(503) 555-0148</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
