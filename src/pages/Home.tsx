import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, ScrollTrigger } from '../lib/gsap'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    const copy = copyRef.current
    if (!el) return

    const badge = copy?.querySelector('.hero-badge')
    const title = copy?.querySelector('.hero-text h1')
    const lead = copy?.querySelector('.hero-text p')
    const cta = copy?.querySelector('.hero-cta-group')
    const trust = copy?.querySelector('.hero-trust')
    const scroll = copy?.querySelector('.hero-scroll')
    const targets = [badge, title, lead, cta, trust, scroll].filter((t): t is Element => !!t)

    gsap.set(targets, { autoAlpha: 0, y: 40 })

    const tl = gsap.timeline({ delay: 0.1 })
    targets.forEach((t, i) => {
      tl.to(t, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out' }, i === 0 ? 0 : '-=0.6')
    })

    // Cinematic scale & rotation
    const reveal = gsap.fromTo(
      '.hero-reveal-wrap',
      { clipPath: 'circle(10% at 50% 50%)', scale: 1.35, rotate: 2 },
      { clipPath: 'circle(100% at 50% 50%)', scale: 1, rotate: 0, duration: 2.2, ease: 'power3.out' }
    )

    // Scroll reveals
    gsap.utils.toArray<HTMLElement>('.section').forEach((section) => {
      const items = section.querySelectorAll('.section__head, .service-card, .testimonial__card, .cta__wrap')
      if (items.length) {
        gsap.set(items, { autoAlpha: 0, y: 60 })
        gsap.to(items, {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
      }
    })

    // Parallax on hero background image
    const parallax = gsap.to('.hero-image', {
      yPercent: 22,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    })

    return () => {
      parallax?.kill()
      tl.kill()
      reveal.kill()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <>
      <section ref={heroRef} id="top" className="hero">
        <div className="hero__image-wrap">
          <div className="hero-reveal-wrap">
            <img
              className="hero-image"
              src="/images/hero-hero.jpg"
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
        <div ref={copyRef} className="hero__copy container">
          <div className="hero-badge">Established 2012 · Portland, OR</div>
          <div className="hero-text">
            <h1 id="hero-heading">Landscapes designed to last.</h1>
            <p>
              Thoughtful design, honest craftsmanship, and planting that thrives through every
              Oregon season. From first sketch to finished garden, we build outdoor spaces that
              feel like they’ve always belonged.
            </p>
          </div>
          <div className="hero-cta-group">
            <Link to="/contact" className="btn btn--accent btn--lg">
              Request an Estimate
            </Link>
            <Link to="/work" className="btn btn--ghost btn--lg">
              View Our Work
            </Link>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-item">
              <span className="hero-trust-number">14+</span>
              <span className="hero-trust-label">Years in Business</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-number">280+</span>
              <span className="hero-trust-label">Gardens Completed</span>
            </div>
            <div className="hero-trust-item">
              <span className="hero-trust-number">4.9</span>
              <span className="hero-trust-label">Average Client Rating</span>
            </div>
          </div>
          <a href="#services" className="hero-scroll">
            <span className="hero-scroll__label">Explore our services</span>
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 18l4-4m-4 4-4-4m4 4V6" />
            </svg>
          </a>
        </div>
      </section>

      <div className="services-marquee-wrap">
        <div className="services-marquee">
          {[...featuredServices, ...featuredServices, ...featuredServices].map((s, i) => (
            <span key={i} className="services-marquee__item">• {s.title}</span>
          ))}
        </div>
      </div>

      <section id="services" className="section" style={{ background: '#EEEFEC', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="section__head" style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
            <span className="section__kicker">Featured services</span>
            <h2 className="section__title" style={{ textAlign: 'center' }}>Everything your garden needs</h2>
          </div>
          <div className="services-grid">
            {featuredServices.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="service-card"
                style={{ transition: 'transform 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out)' }}
              >
                <div className="service-card__thumb">
                  <img src={s.img} alt="" width="700" height="500" loading="lazy" />
                  <div className="service-card__overlay" />
                </div>
                <div className="service-card__body">
                  <h3 className="service-card__title">{s.title}</h3>
                  <p className="service-card__desc">{s.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section__head">
            <span className="section__kicker">Client words</span>
            <h2 className="section__title">What our clients say</h2>
          </div>
          <div className="testimonial__grid">
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial__card">
                <div className="testimonial__quote">“{t.quote}”</div>
                <div className="testimonial__meta">
                  <strong>{t.name}</strong>
                  <span className="testimonial__place">{t.place}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/reviews" className="btn btn--outline btn--sm">
              See all client reviews
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--narrow cta">
        <div className="cta__wrap">
          <div className="cta__copy">
            <h2 className="section__title">Ready to transform your yard?</h2>
            <p className="section__desc">Schedule a free site visit and we’ll walk your property with you, no obligation.</p>
          </div>
          <Link to="/contact" className="btn btn--accent btn--lg">Request an Estimate</Link>
        </div>
      </section>
    </>
  )
}

const featuredServices = [
  {
    slug: 'landscape-design',
    title: 'Landscape Design',
    desc: 'Custom planting plans and site design tailored to your property.',
    img: '/images/services-design.jpg',
  },
  {
    slug: 'lawn-maintenance',
    title: 'Lawn Maintenance',
    desc: 'Weekly mowing, edging, fertilization, and seasonal lawn care.',
    img: '/images/services-lawn.jpg',
  },
  {
    slug: 'hardscaping',
    title: 'Hardscaping & Patios',
    desc: 'Stone patios, retaining walls, walkways, and outdoor structures.',
    img: '/images/services-hardscape.jpg',
  },
]

const testimonials = [
  {
    name: 'Margaret Ellis',
    place: 'Portland, NW',
    quote: 'Canopy & Stone turned a forgotten backyard into a garden we use every single day. The planting plan was perfect for our shady lot.',
  },
  {
    name: 'David Chen',
    place: 'Lake Oswego',
    quote: 'Professional, punctual, and genuinely knowledgeable about plants. Our new patio and paths look like they’ve been there for decades.',
  },
  {
    name: 'Sarah & Tom Riley',
    place: 'Sellwood',
    quote: 'They listened to what we wanted — low maintenance, lots of color, and space for the kids — and delivered exactly that.',
  },
]
