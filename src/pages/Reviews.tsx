import { useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { Link } from 'react-router-dom'

const reviews = [
  {
    name: 'Margaret Ellis',
    place: 'Portland, NW',
    service: 'Landscape Design',
    quote: 'Canopy & Stone turned a forgotten backyard into a garden we use every single day. The planting plan was perfect for our shady lot.',
    stars: 5,
  },
  {
    name: 'David Chen',
    place: 'Lake Oswego',
    service: 'Hardscaping & Patios',
    quote: 'Professional, punctual, and genuinely knowledgeable about plants. Our new patio and paths look like they’ve been there for decades.',
    stars: 5,
  },
  {
    name: 'Sarah & Tom Riley',
    place: 'Sellwood',
    service: 'Full Garden Renovation',
    quote: 'They listened to what we wanted — low maintenance, lots of color, and space for the kids — and delivered exactly that.',
    stars: 5,
  },
  {
    name: 'Priya Natarajan',
    place: 'Beaverton',
    service: 'Lawn Maintenance',
    quote: 'Our lawn has never looked better. The crew is reliable, tidy, and they actually show up when they say they will.',
    stars: 5,
  },
  {
    name: 'James Whitfield',
    place: 'Milwaukie',
    service: 'Retaining Walls',
    quote: 'We had a sloped, unusable yard. They built a terraced garden with stone walls that completely changed how we live outside.',
    stars: 5,
  },
  {
    name: 'Elena Rodriguez',
    place: 'Portland, SE',
    service: 'Landscape Design',
    quote: 'From the first sketch to the final planting, everything was thoughtful and well communicated. Worth every penny.',
    stars: 5,
  },
  {
    name: 'Mark Johnson',
    place: 'Happy Valley',
    service: 'Hardscaping & Patios',
    quote: 'The new stone walkway and fire pit area became the centerpiece of our summers. Craftsmanship you can see and feel.',
    stars: 5,
  },
  {
    name: 'Grace Liu',
    place: 'West Linn',
    service: 'Full Garden Renovation',
    quote: 'They transformed our overgrown lot into a peaceful, colorful garden. The team was respectful of our home and schedule.',
    stars: 5,
  },
  {
    name: 'Robert & Anne Keller',
    place: 'Portland, SW',
    service: 'Lawn Maintenance',
    quote: 'Ten years with Canopy & Stone and our property has never looked better. They’re simply part of the routine now.',
    stars: 5,
  },
]

export default function Reviews() {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    gsap.from('.reviews-fade', {
      y: 40,
      autoAlpha: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out',
    })
  }, [])

  return (
    <section className="section section--narrow reviews-page" style={{ paddingTop: '140px' }}>
      <div className="container">
        <div className="section__head reviews-fade">
          <span className="section__kicker">Client reviews</span>
          <h2 className="section__title">What our clients say</h2>
          <p className="section__desc">
            Real words from real neighbors across Portland and the Willamette Valley. Every review
            below is from a completed project.
          </p>
        </div>

        <div className="hero-trust reviews-fade" style={{ borderTop: '1px solid var(--color-rule)', borderBottom: '1px solid var(--color-rule)', padding: '36px 0', marginBottom: '64px', justifyContent: 'flex-start', gap: '64px' }}>
          <div className="hero-trust-item" style={{ alignItems: 'flex-start' }}>
            <span className="hero-trust-number" style={{ color: 'var(--color-accent)' }}>4.9</span>
            <span className="hero-trust-label">Average Rating</span>
          </div>
          <div className="hero-trust-item" style={{ alignItems: 'flex-start' }}>
            <span className="hero-trust-number" style={{ color: 'var(--color-accent)' }}>280+</span>
            <span className="hero-trust-label">Gardens Completed</span>
          </div>
          <div className="hero-trust-item" style={{ alignItems: 'flex-start' }}>
            <span className="hero-trust-number" style={{ color: 'var(--color-accent)' }}>14+</span>
            <span className="hero-trust-label">Years in Business</span>
          </div>
        </div>

        <div className="testimonial__grid reviews-fade">
          {reviews.map((r) => (
            <div key={r.name} className="testimonial__card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ color: 'var(--color-accent)', letterSpacing: '2px', fontSize: '0.85rem' }} aria-label={`${r.stars} out of 5 stars`}>
                  {'★'.repeat(r.stars)}
                </div>
                <div className="testimonial__quote">“{r.quote}”</div>
              </div>
              <div className="testimonial__meta" style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-rule)' }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: '4px', display: 'block' }}>{r.service}</span>
                <strong>{r.name}</strong>
                <span className="testimonial__place">{r.place}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="cta__wrap reviews-fade" style={{ marginTop: '80px' }}>
          <div className="cta__copy">
            <h2 className="section__title" style={{ color: 'var(--color-paper)' }}>Ready to join them?</h2>
            <p className="section__desc">Schedule a free site visit and see what your yard could become.</p>
          </div>
          <Link to="/contact" className="btn btn--accent btn--lg">Request an Estimate</Link>
        </div>
      </div>
    </section>
  )
}
