import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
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

export default function Work() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = galleryRef.current
    const track = trackRef.current
    if (!el || !track) return

    // Pin the gallery section and scroll the track horizontally
    const scrollTween = gsap.to(track, {
      x: () => -(track.scrollWidth - window.innerWidth + 64), // Scroll only exactly to the end of content
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    // Reveal cards as they scroll horizontally into center
    gsap.to('.work-card', {
      scale: 1,
      opacity: 1,
      ease: 'none',
      stagger: 0.05,
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${track.scrollWidth}`,
        scrub: 1,
      },
    })

    return () => {
      scrollTween.kill()
    }
  }, [])

  return (
    <section className="section work-page">
      <div className="container">
        <div className="section__head">
          <span className="section__kicker">Our work</span>
          <h2 className="section__title">Recent projects</h2>
          <p className="section__desc">
            A selection of gardens, patios, and landscapes we’ve designed and installed across
            the Portland area. Each project is unique — browse the work, then get in touch about yours.
          </p>
        </div>

        {/* Horizontal scroll gallery */}
        <div ref={galleryRef} className="work__gallery-wrap">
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

        {/* Project detail cards below */}
        <div className="work__projects">
          {projects.map((p) => (
            <article key={p.id} className="work__project">
              <div className="work__project-media">
                <img src={p.img} alt="" width="700" height="500" loading="lazy" />
              </div>
              <div className="work__project-body">
                <span className="work__project-place">{p.location}</span>
                <h3 className="work__project-title">{p.title}</h3>
                <p className="work__project-desc">{p.desc}</p>
                <Link to="/contact" className="btn btn--outline btn--sm">
                  Discuss this style
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
