import { useEffect } from 'react'
import { gsap } from '../lib/gsap'

const stats = [
  { number: '14+', label: 'Years in business' },
  { number: '280+', label: 'Gardens installed' },
  { number: '4.9', label: 'Average client rating' },
  { number: '100%', label: 'Workmanship guaranteed' },
]

const team = [
  {
    name: 'Ellis Morgan',
    role: 'Founder & Lead Designer',
    bio: 'Ellis started Canopy & Stone in 2012 after years working in nurseries and landscape crews. She believes a garden should feel like it belongs to the land it sits on.',
  },
  {
    name: 'Jamal Okoro',
    role: 'Head of Installation',
    bio: 'Jamal runs our install teams with a focus on proper base prep, drainage, and craftsmanship that holds up through Oregon winters.',
  },
  {
    name: 'Mira Chen',
    role: 'Plant Specialist',
    bio: 'Mira handles plant selection and sourcing, choosing species that thrive in our climate and look great in every season.',
  },
]

export default function About() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about__fade', {
        y: 60,
        scale: 0.95,
        autoAlpha: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className="section section--narrow about">
      <div className="container">
        <div className="about__intro">
          <div className="about__intro-copy about__fade">
            <span className="section__kicker">About us</span>
            <h2 className="section__title">Gardens built to belong</h2>
            <p className="about__lead">
              Canopy & Stone was founded in 2012 on a simple idea: that good landscape design
              starts with listening — to the land, to the house, and to the people who will live
              in it every day. We’re a small, seasoned crew based in Portland, and we treat
              every yard as if it were our own.
            </p>
            <p className="about__lead">
              From the first site visit to the final walkthrough, we handle design, installation,
              and ongoing care ourselves. No subcontractors, no cookie-cutter plans, just
              thoughtful planting and honest construction suited to the Willamette Valley.
            </p>
          </div>
          <div className="about__intro-image about__fade">
            <img src="/images/about.jpg" alt="" width="700" height="500" loading="lazy" />
          </div>
        </div>

        <div className="about__stats">
          {stats.map((s) => (
            <div key={s.label} className="about__stat about__fade">
              <span className="about__stat-number">{s.number}</span>
              <span className="about__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="about__divider" />

        <div className="about__team">
          <div className="section__head">
            <span className="section__kicker">Meet the team</span>
            <h2 className="section__title">The people behind your garden</h2>
          </div>
          <div className="about__team-grid">
            {team.map((member) => (
              <div key={member.name} className="about__team-card about__fade">
                <div className="about__team-name">{member.name}</div>
                <div className="about__team-role">{member.role}</div>
                <p className="about__team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about__values">
          <div className="section__head">
            <span className="section__kicker">How we work</span>
            <h2 className="section__title">Our commitments</h2>
          </div>
          <div className="about__values-grid">
            <div className="about__value about__fade">
              <h3 className="about__value-title">Design first</h3>
              <p className="about__value-text">Every project starts with a plan, not a shovel. We design before we build so you know exactly what to expect.</p>
            </div>
            <div className="about__value about__fade">
              <h3 className="about__value-title">Right plant, right place</h3>
              <p className="about__value-text">We choose species suited to your soil, light, and microclimate so your garden thrives with less intervention.</p>
            </div>
            <div className="about__value about__fade">
              <h3 className="about__value-title">Honest pricing</h3>
              <p className="about__value-text">We provide clear, itemized estimates and never surprise you with change orders mid-project.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
