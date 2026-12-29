import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
gsap.registerPlugin(ScrollTrigger);

export function Areas() {
  return (
    React.useEffect(() => {
      let e = gsap.context(() => {
        gsap.from('.area__fade', {
          y: 50,
          scale: 0.96,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.areas',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      });
      return () => e.revert();
    }, []),
    (
      <section className="section section--narrow areas">
        <div className="container">
          <div className="section__head">
            <span className="section__kicker">{'Service areas'}</span>
            <h2 className="section__title">{'Where we work'}</h2>
            <p className="section__desc">
              {
                'We serve Portland and the surrounding metro area. If your neighborhood isn’t listed, get in touch — we’re happy to let you know if we’re working near you.'
              }
            </p>
          </div>
          <div className="areas__map-container area__fade">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d186192.51939103604!2d-122.80931267500002!3d45.5424563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54950b0b7da97427%3A0x1c36b9e6f3d5859e!2sPortland%2C%20OR!5e0!3m2!1sen!2sus!4v1734629472659!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{
                border: 0,
                borderRadius: 'var(--radius-card)',
              }}
              allowFullScreen={!0}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="areas__map">
            <div className="areas__map-copy">
              <h3 className="areas__map-title">{'Portland & the Willamette Valley'}</h3>
              <p className="areas__map-desc">
                {
                  'Our crews work across Multnomah, Clackamas, and Washington counties, from inner Portland out to Happy Valley and Milwaukie. We know the local soil, the rain, and the plants that do well here.'
                }
              </p>
              <Link to="/contact" className="btn btn--outline btn--sm">
                {'Ask if we serve your area'}
              </Link>
            </div>
            <div className="areas__map-image">
              <img src="/images/photo-6.jpg" alt="" width="700" height="500" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    )
  );
}
