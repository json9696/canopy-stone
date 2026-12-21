import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { ScrollTrigger } from '../lib/gsap'
import { Link } from 'react-router-dom'

export interface Project {
  id: string
  title: string
  location: string
  img: string
  desc: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Shady Backyard Garden',
    location: 'Portland, NW',
    img: '/images/gallery-1.jpg',
    desc: 'A full shade planting with hostas, ferns, and Japanese forest grass around a new flagstone path.',
  },
  {
    id: '2',
    title: 'Front Yard Redesign',
    location: 'Sellwood',
    img: '/images/services-design.jpg',
    desc: 'Drought-tolerant front yard with ornamental grasses, lavender, and a new concrete walkway.',
  },
  {
    id: '3',
    title: 'Stone Patio & Fire Pit',
    location: 'Lake Oswego',
    img: '/images/services-hardscape.jpg',
    desc: 'Bluestone patio with a built-in fire pit and seating wall for evening gatherings.',
  },
  {
    id: '4',
    title: 'Native Pollinator Garden',
    location: 'Alberta Arts',
    img: '/images/about.jpg',
    desc: 'Native Pacific Northwest plants chosen to attract bees, butterflies, and hummingbirds.',
  },
  {
    id: '5',
    title: 'Sloped Yard Terrace',
    location: 'West Hills',
    img: '/images/services-lawn.jpg',
    desc: 'Retaining walls and tiered planting beds that turn a steep slope into usable garden space.',
  },
  {
    id: '6',
    title: 'Modern Courtyard',
    location: 'Pearl District',
    img: '/images/gallery-1.jpg',
    desc: 'A compact courtyard with porcelain pavers, a water feature, and architectural planting.',
  },
]

const extraPhotos = [
  '/images/gallery-1.jpg',
  '/images/services-design.jpg',
  '/images/services-hardscape.jpg',
  '/images/about.jpg',
  '/images/services-lawn.jpg',
  '/images/gallery-1.jpg',
]

export default function Work() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Force immediate scroll to top on mount
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    ScrollTrigger.refresh()

    const ctx = gsap.context(() => {
      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 64),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top 120px', // give enough headroom below header/nav
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
      return () => {
        scrollTween.kill()
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="section work-page" style={{ padding: '120px 0 60px 0' }}>
      <div className="container" style={{ marginBottom: 40 }}>
        <span className="section__kicker">Our work</span>
        <h2 className="section__title">Recent projects</h2>
        <p className="section__desc">
          A selection of gardens, patios, and landscapes we’ve designed and installed across
          the Portland area. Each project is unique — browse the work, then get in touch about yours.
        </p>
      </div>

      {/* Pinned horizontal gallery container */}
      <div ref={containerRef} style={{ width: '100%', overflow: 'hidden' }}>
        <div className="work__gallery-wrap" style={{ height: '380px', margin: 0 }}>
          <div className="work__gallery" ref={trackRef}>
            {projects.map((p) => (
              <Link
                key={p.id}
                to={`/work/${p.id}`}
                className="work-card"
              >
                <div className="work-card__thumb">
                  <img src={p.img} alt="" width="900" height="700" loading="lazy" />
                  <div className="work-card__overlay" />
                </div>
                <div className="work-card__body">
                  <h3 className="work-card__title">{p.title}</h3>
                  <span className="work-card__place">{p.location}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Extra photo grid directly after the gallery */}
      <div className="container work__more">
        <div className="work__more-grid">
          {extraPhotos.map((img, i) => (
            <div key={i} className="work__more-item">
              <img src={img} alt="" width="700" height="500" loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Green CTA section */}
      <div className="container" style={{ marginTop: '80px' }}>
        <div className="work-detail__cta">
          <h3 className="section__title" style={{ color: 'var(--color-paper)' }}>Ready to transform your yard?</h3>
          <p>Tell us about your project and we’ll schedule a free site visit.</p>
          <Link to="/contact" className="btn btn--accent">Start Your Estimate</Link>
        </div>
      </div>
    </section>
  )
}
