import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from '../lib/gsap'
import { useParams, Navigate, Link } from 'react-router-dom'
import { projects as allProjects } from './Work'

export default function WorkDetail() {
  const { id } = useParams()
  const project = allProjects.find((p) => p.id === id)
  const sliderRef = useRef<HTMLDivElement>(null)
  const [handleX, setHandleX] = useState(50)
  const [dragging, setDragging] = useState(false)

  const onMove = useCallback(
    (x: number) => {
      const el = sliderRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const pct = Math.min(100, Math.max(0, ((x - rect.left) / rect.width) * 100))
      setHandleX(pct)
      const after = el.querySelector('.beforeafter__after') as HTMLElement | null
      if (after) after.style.clipPath = `polygon(${pct}% 0, 100% 0, 100% 100%, ${pct}% 100%)`
      const handle = el.querySelector('.beforeafter__handle') as HTMLElement | null
      if (handle) handle.style.left = `${pct}%`
    },
    []
  )

  useEffect(() => {
    if (!dragging) return
    const onDragMove = (e: MouseEvent) => onMove(e.clientX)
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault()
      onMove(e.touches[0].clientX)
    }
    const onEnd = () => setDragging(false)

    window.addEventListener('mousemove', onDragMove)
    window.addEventListener('mouseup', onEnd)
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onEnd)
    return () => {
      window.removeEventListener('mousemove', onDragMove)
      window.removeEventListener('mouseup', onEnd)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onEnd)
    }
  }, [dragging, onMove])

  useEffect(() => {
    gsap.from('.detail__fade', {
      y: 30,
      autoAlpha: 0,
      stagger: 0.1,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: { once: true, start: 'top 85%' },
    })
  }, [])

  if (!project) {
    return <Navigate to="/work" replace />
  }

  const related = allProjects.filter((p) => p.id !== id).slice(0, 3)

  return (
    <section className="section section--narrow work-detail">
      <div className="container">
        <nav className="detail__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/work">Our Work</Link> <span aria-hidden="true">/</span> {project.title}
        </nav>
        <div className="work-detail__hero">
          <div className="work-detail__media">
            <img
              src={project.img}
              alt=""
              width="1200"
              height="800"
              loading="eager"
              className="work-detail__image"
            />
          </div>
          <div className="work-detail__copy">
            <span className="section__kicker">{project.location}</span>
            <h2 className="section__title">{project.title}</h2>
            <p className="work-detail__desc">{project.desc}</p>
          </div>
        </div>

        {/* Before/After slider */}
        <div className="work-detail__beforeafter">
          <h3 className="section__title">Before &amp; After</h3>
          <div ref={sliderRef} className="beforeafter">
            <div className="beforeafter__before">
              <img src={project.img} alt="" width="900" height="700" loading="lazy" />
            </div>
            <div className="beforeafter__after" style={{ clipPath: `polygon(${handleX}% 0, 100% 0, 100% 100%, ${handleX}% 100%)` }}>
              <img src={project.img} alt="" width="900" height="700" loading="lazy" />
            </div>
            <button
              className="beforeafter__handle"
              style={{ left: `${handleX}%` }}
              aria-label="Drag to reveal before and after"
              onMouseDown={() => setDragging(true)}
              onTouchStart={() => setDragging(true)}
            >
              <svg width="20" height="28" viewBox="0 0 20 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 4L4 10m6 0 6 6m-6-6L4 16m6 0 6-6m-11 4v16m0-16V4m16 12v-8m-16 8V20m16 0v8" />
              </svg>
            </button>
          </div>
          <p className="beforeafter__note">
            Drag the handle to see the transformation. Same image shown on both sides for now.
          </p>
        </div>

        <div className="work-detail__related">
          <h3 className="section__title">More projects</h3>
          <div className="work-detail__related-grid">
            {related.map((p) => (
              <article key={p.id} className="work-detail__related-card">
                <div className="work-detail__related-thumb">
                  <img src={p.img} alt="" width="500" height="400" loading="lazy" />
                </div>
                <div className="work-detail__related-body">
                  <span className="work-detail__related-place">{p.location}</span>
                  <h4 className="work-detail__related-title">{p.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="work-detail__cta">
          <p>Love this style? Let’s talk about your project.</p>
          <Link to="/contact" className="btn btn--accent btn--lg">
            Request an Estimate
          </Link>
        </div>
      </div>
    </section>
  )
}
