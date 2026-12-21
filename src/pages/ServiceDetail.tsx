import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useParams, Link } from 'react-router-dom'
import { services } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services[slug ?? '']
  const mainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mainRef.current
    if (!el || !service) return

    const ctx = gsap.context(() => {
      gsap.from('.detail__fade', {
        y: 30,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })

      gsap.to('.detail__hero-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    })

    return () => ctx.revert()
  }, [service])

  if (!service) {
    return (
      <section className="section section--narrow">
        <div className="container">
          <h2>Service not found</h2>
          <p>We couldn’t find that service. <Link to="/services">Browse all services</Link>.</p>
        </div>
      </section>
    )
  }

  return (
    <section ref={mainRef} className="section section--narrow service-detail">
      <div className="container">
        <nav className="detail__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/services">Services</Link> <span aria-hidden="true">/</span> {service.title}
        </nav>
        <span className="section__kicker detail__kicker">{service.category}</span>
        <h2 className="section__title detail__title">{service.title}</h2>
        <p className="detail__lead">{service.summary}</p>

        {/* Hero image + intro */}
        <div className="detail__hero">
          <div className="detail__hero-media">
            <div className="detail__hero-wrap">
              <img
                className="detail__hero-image"
                src={service.img}
                alt=""
                width="1100"
                height="733"
                loading="eager"
              />
            </div>
          </div>
          <div className="detail__hero-copy">
            <h3 className="detail__hero-heading">A landscape built around how you live.</h3>
            <p className="detail__hero-text">{service.intro}</p>
          </div>
        </div>

        {/* Detail sections */}
        <div className="detail__sections">
          {service.sections.map((s, i) => (
            <div key={s.heading} className={i % 2 === 0 ? 'detail__section detail__section--text' : 'detail__section detail__section--image'}>
              <div className="detail__section-body">
                <h3 className="detail__section-heading">{s.heading}</h3>
                <p className="detail__section-body-text">{s.body}</p>
              </div>
              {i % 2 === 1 ? (
                <div className="detail__section-media">
                  <img src={service.img} alt="" width="700" height="500" loading="lazy" />
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="detail__benefits">
          <h3 className="detail__section-heading">What’s included</h3>
          <ul className="detail__benefit-list">
            {service.benefits.map((b, i) => (
              <li key={b} className="detail__benefit-item" data-index={i}>
                <span className="detail__benefit-dot" aria-hidden="true"></span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Process */}
        <div className="detail__process">
          <h3 className="detail__section-heading">Our process for this service</h3>
          <div className="detail__process-list">
            {service.process.map((p) => (
              <div key={p.step} className="detail__process-item">
                <div className="detail__process-step">{p.step}</div>
                <div className="detail__process-body">
                  <h4 className="detail__process-title">{p.title}</h4>
                  <p className="detail__process-text">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="detail__cta">
          <h3 className="detail__section-heading">Ready to get started?</h3>
          <p>Request a free estimate and we’ll schedule a site visit to walk your property with you.</p>
          <Link to="/contact" className="btn btn--accent btn--lg">
            Request an Estimate
          </Link>
        </div>
      </div>
    </section>
  )
}
