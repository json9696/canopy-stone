import { Gallery } from './Gallery.jsx';
import { ReviewRows } from './ReviewRows.jsx';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { featuredServices, testimonials } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function Home() {
  let e = React.useRef(null),
    t = React.useRef(null);
  return (
    React.useEffect(() => {
      let n = e.current,
        r = t.current;
      if (!n) return;
      let i = gsap.context(() => {
        let e = [
          r?.querySelector('.hero-badge'),
          r?.querySelector('.hero-text h1'),
          r?.querySelector('.hero-text p'),
          r?.querySelector('.hero-cta-group'),
          r?.querySelector('.hero-trust'),
          r?.querySelector('.hero-scroll'),
        ].filter((e) => !!e);
        gsap.set(e, {
          autoAlpha: 0,
          y: 40,
        });
        let t = gsap.timeline({
          delay: 0.1,
        });
        (e.forEach((e, n) => {
          t.to(
            e,
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.2,
              ease: 'power3.out',
            },
            n === 0 ? 0 : '-=0.6',
          );
        }),
          gsap.fromTo(
            '.hero-reveal-wrap',
            {
              clipPath: 'circle(10% at 50% 50%)',
              scale: 1.35,
              rotate: 2,
            },
            {
              clipPath: 'circle(100% at 50% 50%)',
              scale: 1,
              rotate: 0,
              duration: 2.2,
              ease: 'power3.out',
            },
          ),
          gsap.utils.toArray('.section').forEach((e) => {
            let t = e.querySelectorAll(
              '.section__head, .service-card, .testimonial__card, .cta__wrap',
            );
            t.length &&
              (gsap.set(t, {
                autoAlpha: 0,
                y: 60,
              }),
              gsap.to(t, {
                y: 0,
                autoAlpha: 1,
                duration: 1,
                ease: 'power3.out',
                stagger: 0.15,
                scrollTrigger: {
                  trigger: e,
                  start: 'top 80%',
                  toggleActions: 'play none none reverse',
                },
              }));
          }),
          gsap.to('.hero-image', {
            yPercent: 22,
            ease: 'none',
            scrollTrigger: {
              trigger: n,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          }));
      });
      return () => i.revert();
    }, []),
    (
      <React.Fragment>
        <section ref={e} id="top" className="hero">
          <div className="hero__image-wrap">
            <div className="hero-reveal-wrap">
              <img
                className="hero-image"
                src="/images/photo-17.jpg"
                alt=""
                width="1600"
                height="1000"
                loading="eager"
                decoding="async"
                aria-hidden="true"
              />
            </div>
            <div className="hero-gradient" aria-hidden="true" />
          </div>
          <div ref={t} className="hero__copy container">
            <div className="hero-badge">{'Established 2012 · Portland, OR'}</div>
            <div className="hero-text">
              <h1 id="hero-heading">{'Landscapes designed to last.'}</h1>
              <p>
                {
                  'Thoughtful design, honest craftsmanship, and planting that thrives through every Oregon season. From first sketch to finished garden, we build outdoor spaces that feel like they’ve always belonged.'
                }
              </p>
            </div>
            <div className="hero-cta-group">
              <Link to="/contact" className="btn btn--accent btn--lg">
                {'Request an Estimate'}
              </Link>
              <Link to="/work" className="btn btn--ghost btn--lg">
                {'View Our Work'}
              </Link>
            </div>
            <div className="hero-trust">
              <div className="hero-trust-item">
                <span className="hero-trust-number">{'14+'}</span>
                <span className="hero-trust-label">{'Years in Business'}</span>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-number">{'280+'}</span>
                <span className="hero-trust-label">{'Gardens Completed'}</span>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-number">{'4.9'}</span>
                <span className="hero-trust-label">{'Average Client Rating'}</span>
              </div>
            </div>
            <a href="#services" className="hero-scroll">
              <span className="hero-scroll__label">{'Explore our services'}</span>
              <svg
                width="20"
                height="24"
                viewBox="0 0 20 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 18l4-4m-4 4-4-4m4 4V6" />
              </svg>
            </a>
          </div>
        </section>
        <div className="services-marquee-wrap">
          <div className="services-marquee">
            {[...featuredServices, ...featuredServices, ...featuredServices].map((e, t) => (
              <Link key={t} to={`/services/${e.slug}`} className="services-marquee__item">
                {'• '}
                {e.title}
              </Link>
            ))}
          </div>
        </div>
        <section
          id="services"
          className="section"
          style={{
            background: '#EEEFEC',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            className="container"
            style={{
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div
              className="section__head"
              style={{
                maxWidth: 700,
                margin: '0 auto',
                textAlign: 'center',
              }}
            >
              <span className="section__kicker">{'Featured services'}</span>
              <h2
                className="section__title"
                style={{
                  textAlign: 'center',
                }}
              >
                {'Everything your garden needs'}
              </h2>
            </div>
            <div className="services-grid">
              {featuredServices.map((e) => (
                <Link
                  key={e.slug}
                  to={`/services/${e.slug}`}
                  className="service-card"
                  style={{
                    transition: 'transform 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out)',
                  }}
                >
                  <div className="service-card__thumb">
                    <img src={e.img} alt="" width="700" height="500" loading="lazy" />
                    <div className="service-card__overlay" />
                  </div>
                  <div className="service-card__body">
                    <h3 className="service-card__title">{e.title}</h3>
                    <p className="service-card__desc">{e.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
<div className="all-services"><Link to="/services" className="btn btn--accent btn--lg">View all services</Link></div>
          </div>
        </section>
<Gallery />
        <section className="section testimonials">
          <div className="container">
            <div className="section__head">
              <span className="section__kicker">{'Client words'}</span>
              <h2 className="section__title">{'What our clients say'}</h2>
            </div>
            <ReviewRows reviews={testimonials} />
            <div
              style={{
                textAlign: 'center',
                marginTop: 40,
              }}
            >
              <Link to="/reviews" className="btn btn--outline btn--sm">
                {'See all client reviews'}
              </Link>
            </div>
          </div>
        </section>
        <section className="section section--narrow cta">
          <div className="cta__wrap">
            <div className="cta__copy">
              <h2 className="section__title">{'Ready to transform your yard?'}</h2>
              <p className="section__desc">
                {'Schedule a free site visit and we’ll walk your property with you, no obligation.'}
              </p>
            </div>
            <Link to="/contact" className="btn btn--accent btn--lg">
              {'Request an Estimate'}
            </Link>
          </div>
        </section>
      </React.Fragment>
    )
  );
}
