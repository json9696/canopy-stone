import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { Link, useParams } from 'react-router-dom';
import { gsap } from 'gsap';
import { services } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function ServiceDetail() {
  let { slug: e } = useParams(),
    t = services[e ?? ''],
    n = React.useRef(null);
  return (
    React.useEffect(() => {
      let e = n.current;
      if (!e || !t) return;
      let r = gsap.context(() => {
        (gsap.from('.detail__fade', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: e,
            start: 'top 85%',
            once: !0,
          },
        }),
          gsap.to('.detail__hero-image', {
            yPercent: 15,
            ease: 'none',
            scrollTrigger: {
              trigger: e,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          }));
      });
      return () => r.revert();
    }, [t]),
    t ? (
      <section ref={n} className="section section--narrow service-detail">
        <div className="container">
          <nav className="detail__breadcrumbs" aria-label="Breadcrumb">
            <Link to="/services">{'Services'}</Link> <span aria-hidden="true">{'/'}</span> {t.title}
          </nav>
          <span className="section__kicker detail__kicker">{t.category}</span>
          <h2 className="section__title detail__title">{t.title}</h2>
          <p className="detail__lead">{t.summary}</p>
          <div className="detail__hero">
            <div className="detail__hero-media">
              <div className="detail__hero-wrap">
                <img
                  className="detail__hero-image"
                  src={t.img}
                  alt=""
                  width="1100"
                  height="733"
                  loading="eager"
                />
              </div>
            </div>
            <div className="detail__hero-copy">
              <h3 className="detail__hero-heading">{'A landscape built around how you live.'}</h3>
              <p className="detail__hero-text">{t.intro}</p>
            </div>
          </div>
          <div className="detail__sections">
            {t.sections.map((e, n) => (
              <div
                key={e.heading}
                className={
                  n % 2 == 0
                    ? 'detail__section detail__section--text'
                    : 'detail__section detail__section--image'
                }
              >
                <div className="detail__section-body">
                  <h3 className="detail__section-heading">{e.heading}</h3>
                  <p className="detail__section-body-text">{e.body}</p>
                </div>
                {n % 2 == 1 ? (
                  <div className="detail__section-media">
                    <img src={t.img} alt="" width="700" height="500" loading="lazy" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
          <div className="detail__benefits">
            <h3 className="detail__section-heading">{'What’s included'}</h3>
            <ul className="detail__benefit-list">
              {t.benefits.map((e, t) => (
                <li key={e} className="detail__benefit-item" data-index={t}>
                  <span className="detail__benefit-dot" aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="detail__process">
            <h3 className="detail__section-heading">{'Our process for this service'}</h3>
            <div className="detail__process-list">
              {t.process.map((e) => (
                <div key={e.step} className="detail__process-item">
                  
                  <div className="detail__process-body">
                    <h4 className="detail__process-title">{e.title}</h4>
                    <p className="detail__process-text">{e.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="detail__cta">
            <h3 className="detail__section-heading">{'Ready to get started?'}</h3>
            <p>
              {
                'Request a free estimate and we’ll schedule a site visit to walk your property with you.'
              }
            </p>
            <Link to="/contact" className="btn btn--accent btn--lg">
              {'Request an Estimate'}
            </Link>
          </div>
        </div>
      </section>
    ) : (
      <section className="section section--narrow">
        <div className="container">
          <h2>{'Service not found'}</h2>
          <p>
            {'We couldn’t find that service. '}
            <Link to="/services">{'Browse all services'}</Link>
            {'.'}
          </p>
        </div>
      </section>
    )
  );
}
