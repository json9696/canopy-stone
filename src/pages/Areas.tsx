import { useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { Link } from 'react-router-dom'

const areas = [
  { name: 'Portland', neighborhoods: 'NW, NE, SE, SW, Downtown, Pearl, Alberta' },
  { name: 'Lake Oswego', neighborhoods: '' },
  { name: 'Sellwood', neighborhoods: '' },
  { name: 'West Hills', neighborhoods: '' },
  { name: 'Beaverton', neighborhoods: '' },
  { name: 'Tigard', neighborhoods: '' },
  { name: 'Happy Valley', neighborhoods: '' },
  { name: 'Milwaukie', neighborhoods: '' },
]

export default function Areas() {
  useEffect(() => {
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
        toggleActions: 'play none none reverse'
      },
    })
  }, [])

  return (
    <section className="section section--narrow areas">
      <div className="container">
        <div className="section__head">
          <span className="section__kicker">Service areas</span>
          <h2 className="section__title">Where we work</h2>
          <p className="section__desc">
            We serve Portland and the surrounding metro area. If your neighborhood isn’t listed,
            get in touch — we’re happy to let you know if we’re working near you.
          </p>
        </div>

        <div className="areas__grid">
          {areas.map((a) => (
            <article key={a.name} className="area__card area__fade">
              <span className="area__name">{a.name}</span>
              {a.neighborhoods && (
                <span className="area__neighborhoods">{a.neighborhoods}</span>
              )}
            </article>
          ))}
        </div>

        <div className="areas__map">
          <div className="areas__map-copy">
            <h3 className="areas__map-title">Portland & the Willamette Valley</h3>
            <p className="areas__map-desc">
              Our crews work across Multnomah, Clackamas, and Washington counties, from inner
              Portland out to Happy Valley and Milwaukie. We know the local soil, the rain, and
              the plants that do well here.
            </p>
            <Link to="/contact" className="btn btn--outline btn--sm">
              Ask if we serve your area
            </Link>
          </div>
          <div className="areas__map-image">
            <img src="/images/about.jpg" alt="" width="700" height="500" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}
