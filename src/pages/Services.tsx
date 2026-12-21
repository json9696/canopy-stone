import { useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { Link } from 'react-router-dom'
import { services } from '../data/services'

export default function Services() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-item', {
        y: 50,
        scale: 0.96,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-list',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    })

    return () => ctx.revert()
  }, [])

  const list = Object.values(services)

  return (
    <section className="section section--narrow services-page">
      <div className="container">
        <div className="section__head">
          <span className="section__kicker">Our services</span>
          <h2 className="section__title">Everything your landscape needs</h2>
          <p className="section__desc">
            From design and planting to hardscape and year-round care, we handle every part of
            your outdoor space. Each service below includes a detailed look at what’s involved.
          </p>
        </div>

        <div className="services-list">
          {list.map((service) => (
            <article key={service.slug} className="service-item">
              <div className="service-item__media">
                <img src={service.img} alt="" width="700" height="500" loading="lazy" />
              </div>
              <div className="service-item__body">
                <span className="service-item__category">{service.category}</span>
                <h3 className="service-item__title">{service.title}</h3>
                <p className="service-item__desc">{service.summary}</p>
                <Link to={`/services/${service.slug}`} className="btn btn--outline btn--sm service-item__cta">
                  View service details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
