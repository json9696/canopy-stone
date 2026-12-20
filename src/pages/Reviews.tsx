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
    gsap.from('.reviews__fade', {
      y: 50,
      autoAlpha: 0,
      stagger: 0.08,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.reviews-page',
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [])

  return (
    <section className="section section--narrow reviews-page">
      <div className="container">
        <div className="section__head">
          <span className="section__kicker">Client reviews</span>
          <h2 className="section__title">What our clients say</h2>
          <p className="section__desc">
            Real words from real neighbors across Portland and the Willamette Valley. Every review
            below is from a completed project.
          </p>
        </div>

        <div className="reviews-summary reviews__fade">
          <div className="reviews-summary__item">
            <span className="reviews-summary__number">4.9</span>
            <span className="reviews-summary__label">Average Rating</span>
          </div>
          <div className="reviews-summary__item">
            <span className="reviews-summary__number">280+</span>
            <span className="reviews-summary__label">Gardens Completed</span>
          </div>
          <div className="reviews-summary__item">
            <span className="reviews-summary__number">14+</span>
            <span className="reviews-summary__label">Years in Business</span>
          </div>
        </div>

        <div className="reviews__grid">
          {reviews.map((r) => (
            <div key={r.name} className="reviews__card">
              <div className="reviews__stars" aria-label={`${r.stars} out of 5 stars`}>
                {'★'.repeat(r.stars)}
              </div>
              <blockquote className="reviews__quote">“{r.quote}”</blockquote>
              <div className="reviews__meta">
                <span className="reviews__service">{r.service}</span>
                <strong>{r.name}</strong>
                <span className="reviews__place">{r.place}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="cta__wrap reviews__cta">
          <div className="cta__copy">
            <h2 className="section__title">Ready to join them?</h2>
            <p className="section__desc">Schedule a free site visit and see what your yard could become.</p>
          </div>
          <Link to="/contact" className="btn btn--accent btn--lg">Request an Estimate</Link>
        </div>
      </div>
    </section>
  )
}
