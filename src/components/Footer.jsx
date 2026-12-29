import { Link } from 'react-router-dom';
import { Si, Ci } from '../data.js';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
              <path
                d="M18 6c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12z"
                stroke="#273028"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 18l2 2 4-4"
                stroke="#6E8B5F"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M14 22c0-1.1 0.9-2 2-2s2 0.9 2 2-0.9 2-2 2-2-0.9-2-2z"
                stroke="#273028"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span
              style={{
                fontFamily: 'Georgia, serif',
                fontWeight: '600',
                fontSize: '1.15rem',
                letterSpacing: '-0.01em',
              }}
            >
              {'Canopy & Stone'}
            </span>
          </div>
          <p className="footer__tagline">
            {
              'Thoughtful landscape design and craftsmanship in Portland and the Willamette Valley. Established 2012.'
            }
          </p>
        </div>
        <nav className="footer__nav" aria-label="Footer navigation">
          {Si.map((e) => (
            <Link key={e.to} to={e.to} className="footer__link">
              {e.label}
            </Link>
          ))}
        </nav>
        <div className="footer__services">
          <h3 className="footer__heading">{'Our Services'}</h3>
          <ul className="footer__list">
            {Ci.map((e) => (
              <li key={e.to} className="footer__item">
                <Link to={e.to} className="footer__link">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__contact">
          <h3 className="footer__heading">{'Get in Touch'}</h3>
          <p className="footer__contact-item">
            <a href="tel:5035550148" className="footer__tel">
              {'(503) 555-0148'}
            </a>
          </p>
          <p className="footer__contact-item">
            <a href="mailto:hello@canopyandstone.com" className="footer__email">
              {'hello@canopyandstone.com'}
            </a>
          </p>
          <p className="footer__contact-item">
            {'1240 NW Everett Street, Suite 3, Portland, OR 97209'}
          </p>
          <div className="footer__hours">
            <strong>{'Mon–Fri:'}</strong>
            {' 7:00am–4:00pm'}
            <br />
            <strong>{'Sat:'}</strong>
            {' 8:00am–12:00pm'}
            <br />
            <strong>{'Sun:'}</strong>
            {' Closed'}
          </div>
        </div>
        <div className="footer__estimate">
          <h3 className="footer__heading">{'Request an Estimate'}</h3>
          <p className="footer__desc">
            {'Tell us about your project and we’ll schedule a free site visit.'}
          </p>
          <Link to="/contact" className="btn btn--accent footer__cta">
            {'Start Your Estimate'}
          </Link>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            {'© 2026 Canopy & Stone Landscape Design. All rights reserved.'}
          </p>
          <div className="footer__social" aria-label="Follow us">
            <a href="#" aria-label="Instagram" className="footer__social-link">
              {'Instagram'}
            </a>
            <a href="#" aria-label="Houzz" className="footer__social-link">
              {'Houzz'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
