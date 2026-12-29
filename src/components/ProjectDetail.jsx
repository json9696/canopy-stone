import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { projects } from '../data.js';
gsap.registerPlugin(ScrollTrigger);

export function ProjectDetail() {
  let { id: e } = useParams(),
    t = projects.find((t) => t.id === e),
    n = React.useRef(null),
    [r, i] = React.useState(50),
    [a, o] = React.useState(!1),
    s = React.useCallback((e) => {
      let t = n.current;
      if (!t) return;
      let r = t.getBoundingClientRect(),
        a = Math.min(100, Math.max(0, ((e - r.left) / r.width) * 100));
      i(a);
      let o = t.querySelector('.beforeafter__after');
      o && (o.style.clipPath = `polygon(${a}% 0, 100% 0, 100% 100%, ${a}% 100%)`);
      let s = t.querySelector('.beforeafter__handle');
      s && (s.style.left = `${a}%`);
    }, []);
  if (
    (React.useEffect(() => {
      if (!a) return;
      let e = (e) => s(e.clientX),
        t = (e) => {
          (e.preventDefault(), s(e.touches[0].clientX));
        },
        n = () => o(!1);
      return (
        window.addEventListener('mousemove', e),
        window.addEventListener('mouseup', n),
        window.addEventListener('touchmove', t, {
          passive: !1,
        }),
        window.addEventListener('touchend', n),
        () => {
          (window.removeEventListener('mousemove', e),
            window.removeEventListener('mouseup', n),
            window.removeEventListener('touchmove', t),
            window.removeEventListener('touchend', n));
        }
      );
    }, [a, s]),
    React.useEffect(() => {
      gsap.from('.detail__fade', {
        y: 30,
        autoAlpha: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          once: !0,
          start: 'top 85%',
        },
      });
    }, []),
    !t)
  )
    return <Navigate to="/work" replace={!0} />;
  let c = projects.filter((t) => t.id !== e).slice(0, 3);
  return (
    <section className="section section--narrow work-detail">
      <div className="container">
        <nav className="detail__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/work">{'Our Work'}</Link> <span aria-hidden="true">{'/'}</span> {t.title}
        </nav>
        <div className="work-detail__hero">
          <div className="work-detail__media">
            <img
              src={t.img}
              alt=""
              width="1200"
              height="800"
              loading="eager"
              className="work-detail__image"
            />
          </div>
          <div className="work-detail__copy">
            <span className="section__kicker">{t.location}</span>
            <h2 className="section__title">{t.title}</h2>
            <p className="work-detail__desc">{t.desc}</p>
          </div>
        </div>
        <div className="work-detail__beforeafter">
          <h3 className="section__title">{'Before & After'}</h3>
          <div ref={n} className="beforeafter">
            <div className="beforeafter__before">
              <img src={t.img} alt="" width="900" height="700" loading="lazy" />
            </div>
            <div
              className="beforeafter__after"
              style={{
                clipPath: `polygon(${r}% 0, 100% 0, 100% 100%, ${r}% 100%)`,
              }}
            >
              <img src={t.img} alt="" width="900" height="700" loading="lazy" />
            </div>
            <button
              className="beforeafter__handle"
              style={{
                left: `${r}%`,
              }}
              aria-label="Drag to reveal before and after"
              onMouseDown={() => o(!0)}
              onTouchStart={() => o(!0)}
            >
              <svg
                width="20"
                height="28"
                viewBox="0 0 20 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 4L4 10m6 0 6 6m-6-6L4 16m6 0 6-6m-11 4v16m0-16V4m16 12v-8m-16 8V20m16 0v8" />
              </svg>
            </button>
          </div>
          <p className="beforeafter__note">
            {'Drag the handle to see the transformation. Same image shown on both sides for now.'}
          </p>
        </div>
        <div className="work-detail__related">
          <h3 className="section__title">{'More projects'}</h3>
          <div className="work-detail__related-grid">
            {c.map((e) => (
              <article key={e.id} className="work-detail__related-card">
                <div className="work-detail__related-thumb">
                  <img src={e.img} alt="" width="500" height="400" loading="lazy" />
                </div>
                <div className="work-detail__related-body">
                  <span className="work-detail__related-place">{e.location}</span>
                  <h4 className="work-detail__related-title">{e.title}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="work-detail__cta">
          <p>{'Love this style? Let’s talk about your project.'}</p>
          <Link to="/contact" className="btn btn--accent btn--lg">
            {'Request an Estimate'}
          </Link>
        </div>
      </div>
    </section>
  );
}
